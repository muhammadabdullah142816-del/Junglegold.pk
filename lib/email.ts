import nodemailer from "nodemailer";
import { Resend } from "resend";
import type { Order } from "@/types/database";

const DEFAULT_ADMIN_EMAIL = "junglegoldofficials@gmail.com";

export interface OrderEmailResult {
  sent: boolean;
  provider: "resend" | "smtp" | "none";
  id?: string;
  reason?: string;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function toWhatsAppDigits(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (digits.startsWith("03")) return `92${digits.slice(1)}`;
  if (digits.startsWith("92")) return digits;
  return digits;
}

function isConfiguredSecret(val?: string): val is string {
  if (!val) return false;
  const trimmed = val.trim();
  if (!trimmed) return false;
  const lower = trimmed.toLowerCase();
  return !lower.includes("your_") && !lower.includes("placeholder") && !lower.includes("change-me");
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function getRecipientEmails(): string[] {
  const raw = (process.env.ADMIN_NOTIFICATION_EMAIL || DEFAULT_ADMIN_EMAIL).replace(/^["']|["']$/g, "");
  const parsed = raw
    .split(",")
    .map((e) => e.replace(/^["'\s]+|["'\s]+$/g, ""))
    .filter((e) => EMAIL_REGEX.test(e));
  return parsed.length > 0 ? parsed : [DEFAULT_ADMIN_EMAIL];
}

function formatPakistanTime(isoString: string): string {
  try {
    return new Intl.DateTimeFormat("en-PK", {
      timeZone: "Asia/Karachi",
      dateStyle: "medium",
      timeStyle: "short",
    }).format(new Date(isoString));
  } catch {
    return isoString;
  }
}

export function buildOrderNotificationEmail(order: Order): {
  subject: string;
  text: string;
  html: string;
} {
  const totalFormatted = `Rs. ${Number(order.total_amount || 0).toLocaleString("en-PK")}`;
  const orderTime = formatPakistanTime(order.created_at || new Date().toISOString());
  const waDigits = toWhatsAppDigits(order.phone);
  const waGreeting = encodeURIComponent(
    `Assalam-o-Alaikum ${order.customer_name}! Your Jungle Gold order #${order.order_number} (${totalFormatted}) has been received. We are preparing your parcel for ${order.city}.`
  );
  const waUrl = `https://wa.me/${waDigits}?text=${waGreeting}`;

  const subject = `🍯 New Jungle Gold Order #${order.order_number} — ${totalFormatted} (${order.customer_name}, ${order.city})`;

  const itemLinesText = order.items
    .map(
      (item) =>
        `• ${item.title} (${item.size}) x${item.quantity} = Rs. ${(
          item.price * item.quantity
        ).toLocaleString("en-PK")}`
    )
    .join("\n");

  const text = [
    `NEW ORDER RECEIVED — JUNGLE GOLD`,
    `Order #${order.order_number} | Status: ${order.status}`,
    `Time (PKT): ${orderTime}`,
    ``,
    `CUSTOMER DETAILS`,
    `Name: ${order.customer_name}`,
    `Phone / WhatsApp: ${order.phone}`,
    `City: ${order.city}`,
    `Address: ${order.address}`,
    ``,
    `ITEMS ORDERED`,
    itemLinesText,
    ``,
    `GRAND TOTAL: ${totalFormatted}`,
    ``,
    `Message on WhatsApp: ${waUrl}`,
  ].join("\n");

  const itemsRowsHtml = order.items
    .map((item) => {
      const lineTotal = (item.price * item.quantity).toLocaleString("en-PK");
      return `
        <tr>
          <td style="padding:10px 12px;border-bottom:1px solid #263d30;color:#f5efe0;font-size:14px;">
            <strong style="color:#f5efe0;">${escapeHtml(item.title)}</strong><br />
            <span style="color:#b8b09c;font-size:12px;">Jar Size: ${escapeHtml(item.size)}</span>
          </td>
          <td align="center" style="padding:10px 12px;border-bottom:1px solid #263d30;color:#e5dcc8;font-size:14px;">
            ${item.quantity}
          </td>
          <td align="right" style="padding:10px 12px;border-bottom:1px solid #263d30;color:#f3c64f;font-weight:700;font-size:14px;white-space:nowrap;">
            Rs. ${lineTotal}
          </td>
        </tr>`;
    })
    .join("");

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(subject)}</title>
</head>
<body style="margin:0;padding:0;background-color:#07110c;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#f5efe0;">
  <!-- Hidden email notification preview text -->
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;">
    New order #${order.order_number} from ${escapeHtml(order.customer_name)} (${escapeHtml(order.phone)}) in ${escapeHtml(order.city)} — ${escapeHtml(totalFormatted)}
  </div>
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#07110c;padding:24px 12px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;background-color:#0d1f16;border:1px solid #3c3217;border-radius:16px;overflow:hidden;">
          <!-- Header -->
          <tr>
            <td style="background:linear-gradient(135deg,#132b1f 0%,#0b1a12 100%);padding:24px;border-bottom:1px solid #3c3217;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                <tr>
                  <td>
                    <span style="display:inline-block;background-color:#f3c64f;color:#141108;font-size:11px;font-weight:800;letter-spacing:0.08em;text-transform:uppercase;padding:4px 10px;border-radius:999px;">
                      New Order Alert
                    </span>
                    <h1 style="margin:10px 0 4px;font-size:22px;line-height:1.25;color:#f5efe0;">
                      Jungle Gold Order #${order.order_number}
                    </h1>
                    <p style="margin:0;color:#b8b09c;font-size:13px;">
                      Received ${escapeHtml(orderTime)} (PKT) &bull; Status: <strong style="color:#f3c64f;">${escapeHtml(order.status)}</strong>
                    </p>
                  </td>
                  <td align="right" valign="middle" style="white-space:nowrap;">
                    <div style="font-size:11px;color:#b8b09c;text-transform:uppercase;letter-spacing:0.06em;">Total Payable</div>
                    <div style="font-size:24px;font-weight:900;color:#f3c64f;">${escapeHtml(totalFormatted)}</div>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Customer Details -->
          <tr>
            <td style="padding:20px 24px 8px;">
              <h2 style="margin:0 0 12px;font-size:13px;letter-spacing:0.08em;text-transform:uppercase;color:#f3c64f;">
                Customer &amp; Delivery Info
              </h2>
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#09150f;border:1px solid #1e3528;border-radius:12px;">
                <tr>
                  <td style="padding:12px 14px;border-bottom:1px solid #172b20;width:34%;color:#9ca89e;font-size:13px;">Customer</td>
                  <td style="padding:12px 14px;border-bottom:1px solid #172b20;color:#f5efe0;font-size:14px;font-weight:600;">${escapeHtml(order.customer_name)}</td>
                </tr>
                <tr>
                  <td style="padding:12px 14px;border-bottom:1px solid #172b20;color:#9ca89e;font-size:13px;">Phone / WhatsApp</td>
                  <td style="padding:12px 14px;border-bottom:1px solid #172b20;color:#f3c64f;font-size:14px;font-weight:700;">
                    <a href="tel:${escapeHtml(order.phone)}" style="color:#f3c64f;text-decoration:none;">${escapeHtml(order.phone)}</a>
                  </td>
                </tr>
                <tr>
                  <td style="padding:12px 14px;border-bottom:1px solid #172b20;color:#9ca89e;font-size:13px;">City</td>
                  <td style="padding:12px 14px;border-bottom:1px solid #172b20;color:#f5efe0;font-size:14px;font-weight:600;">${escapeHtml(order.city)}</td>
                </tr>
                <tr>
                  <td style="padding:12px 14px;color:#9ca89e;font-size:13px;vertical-align:top;">Delivery Address</td>
                  <td style="padding:12px 14px;color:#e5dcc8;font-size:13px;line-height:1.5;">${escapeHtml(order.address)}</td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Order Items -->
          <tr>
            <td style="padding:16px 24px;">
              <h2 style="margin:0 0 12px;font-size:13px;letter-spacing:0.08em;text-transform:uppercase;color:#f3c64f;">
                Ordered Items
              </h2>
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#09150f;border:1px solid #1e3528;border-radius:12px;border-collapse:collapse;">
                <thead>
                  <tr style="background-color:#11261b;">
                    <th align="left" style="padding:10px 12px;color:#b8b09c;font-size:12px;text-transform:uppercase;">Product</th>
                    <th align="center" style="padding:10px 12px;color:#b8b09c;font-size:12px;text-transform:uppercase;">Qty</th>
                    <th align="right" style="padding:10px 12px;color:#b8b09c;font-size:12px;text-transform:uppercase;">Amount</th>
                  </tr>
                </thead>
                <tbody>
                  ${itemsRowsHtml}
                  <tr>
                    <td colspan="2" align="right" style="padding:14px 12px;color:#f5efe0;font-size:14px;font-weight:700;">
                      Grand Total (incl. Delivery / COD)
                    </td>
                    <td align="right" style="padding:14px 12px;color:#f3c64f;font-size:18px;font-weight:900;white-space:nowrap;">
                      ${escapeHtml(totalFormatted)}
                    </td>
                  </tr>
                </tbody>
              </table>
            </td>
          </tr>

          <!-- Action Buttons -->
          <tr>
            <td align="center" style="padding:8px 24px 24px;">
              <table role="presentation" cellspacing="0" cellpadding="0">
                <tr>
                  <td style="padding-right:8px;">
                    <a href="${escapeHtml(waUrl)}" target="_blank" rel="noopener noreferrer" style="display:inline-block;background-color:#22c55e;color:#052e16;font-size:14px;font-weight:800;text-decoration:none;padding:12px 20px;border-radius:10px;">
                      Message on WhatsApp
                    </a>
                  </td>
                  <td style="padding-left:8px;">
                    <a href="tel:${escapeHtml(order.phone)}" style="display:inline-block;background-color:#f3c64f;color:#141108;font-size:14px;font-weight:800;text-decoration:none;padding:12px 20px;border-radius:10px;">
                      Call Customer
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="padding:14px 24px;background-color:#08120d;border-top:1px solid #1e3528;text-align:center;color:#7c8a7e;font-size:11px;">
              Jungle Gold Pure Raw Honey &bull; Automated Order Notification
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

  return { subject, text, html };
}

/**
 * Send an instant order notification email to the store admin.
 * Supports either Resend (`RESEND_API_KEY`) or Nodemailer SMTP (`SMTP_EMAIL` + `SMTP_APP_PASSWORD`).
 * Never throws so an email misconfiguration or outage never blocks customer checkout.
 */
export async function sendOrderNotificationEmail(order: Order): Promise<OrderEmailResult> {
  const recipients = getRecipientEmails();
  const { subject, text, html } = buildOrderNotificationEmail(order);

  const resendApiKey = process.env.RESEND_API_KEY;
  if (isConfiguredSecret(resendApiKey)) {
    try {
      const resend = new Resend(resendApiKey.trim());
      const from =
        process.env.RESEND_FROM_EMAIL?.trim() || "Jungle Gold Orders <onboarding@resend.dev>";

      const { data, error } = await resend.emails.send({
        from,
        to: recipients,
        subject,
        html,
        text,
      });

      if (error) {
        console.error("[JungleGold Email] Resend send failed:", error.message);
        return { sent: false, provider: "resend", reason: error.message };
      }

      return { sent: true, provider: "resend", id: data?.id };
    } catch (err: unknown) {
      const reason = err instanceof Error ? err.message : "Unknown Resend error";
      console.error("[JungleGold Email] Resend exception:", reason);
      return { sent: false, provider: "resend", reason };
    }
  }

  const smtpEmail = (process.env.SMTP_EMAIL || process.env.GMAIL_USER || "").replace(/^["']|["']$/g, "").trim();
  const smtpPass = (process.env.SMTP_APP_PASSWORD || process.env.GMAIL_APP_PASSWORD || "")
    .replace(/^["']|["']$/g, "")
    .replace(/\s+/g, "");

  if (isConfiguredSecret(smtpEmail) && isConfiguredSecret(smtpPass)) {
    try {
      const transporter = nodemailer.createTransport(
        process.env.SMTP_HOST
          ? {
              host: process.env.SMTP_HOST.trim(),
              port: Number(process.env.SMTP_PORT || 465),
              secure: process.env.SMTP_SECURE !== "false",
              connectionTimeout: 10000,
              greetingTimeout: 10000,
              socketTimeout: 10000,
              auth: {
                user: smtpEmail,
                pass: smtpPass,
              },
            }
          : {
              host: "smtp.gmail.com",
              port: 465,
              secure: true,
              connectionTimeout: 10000,
              greetingTimeout: 10000,
              socketTimeout: 10000,
              auth: {
                user: smtpEmail,
                pass: smtpPass,
              },
            }
      );

      const info = await transporter.sendMail({
        from: `"Jungle Gold Orders" <${smtpEmail}>`,
        to: recipients.join(", "),
        subject,
        text,
        html,
      });

      return { sent: true, provider: "smtp", id: info.messageId };
    } catch (err: unknown) {
      const reason = err instanceof Error ? err.message : "Unknown SMTP error";
      console.error("[JungleGold Email] SMTP send failed:", reason);
      return { sent: false, provider: "smtp", reason };
    }
  }

  console.info(
    `[JungleGold Email] Skipped notification for order #${order.order_number}: configure RESEND_API_KEY or SMTP_EMAIL + SMTP_APP_PASSWORD in .env.local (target: ${recipients.join(", ")}).`
  );
  return {
    sent: false,
    provider: "none",
    reason: "No email provider credentials configured",
  };
}
