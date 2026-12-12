import { NextResponse } from "next/server";
import { createOrder } from "@/lib/api";
import { sendOrderNotificationEmail, type OrderEmailResult } from "@/lib/email";

const EMAIL_TIMEOUT_MS = 12000;
const ORDER_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_ORDERS_PER_WINDOW = 10;
const orderRateLimiter = new Map<string, { count: number; resetAt: number }>();

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return request.headers.get("x-real-ip") || "unknown";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = orderRateLimiter.get(ip);
  if (!entry || now >= entry.resetAt) {
    orderRateLimiter.set(ip, { count: 1, resetAt: now + ORDER_WINDOW_MS });
    return false;
  }
  if (entry.count >= MAX_ORDERS_PER_WINDOW) {
    return true;
  }
  entry.count += 1;
  return false;
}

async function notifyWithTimeout(order: Awaited<ReturnType<typeof createOrder>>): Promise<OrderEmailResult> {
  let timeoutId: ReturnType<typeof setTimeout> | undefined;
  try {
    const timeoutPromise = new Promise<OrderEmailResult>((resolve) => {
      timeoutId = setTimeout(() => {
        console.warn(`[JungleGold Email] Notification timed out after ${EMAIL_TIMEOUT_MS}ms for order #${order.order_number}`);
        resolve({ sent: false, provider: "none", reason: "Notification timed out" });
      }, EMAIL_TIMEOUT_MS);
    });
    return await Promise.race([sendOrderNotificationEmail(order), timeoutPromise]);
  } finally {
    if (timeoutId) clearTimeout(timeoutId);
  }
}

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request);
    if (isRateLimited(ip)) {
      return NextResponse.json(
        { success: false, error: "Too many order requests. Please wait a few minutes and try again." },
        { status: 429 }
      );
    }

    const body = await request.json();
    const order = await createOrder(body);
    const emailResult = await notifyWithTimeout(order);

    return NextResponse.json(
      {
        success: true,
        order,
        emailNotified: emailResult.sent,
        emailProvider: emailResult.provider,
        emailReason: emailResult.sent ? undefined : emailResult.reason,
      },
      { status: 201 }
    );
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Failed to process order";
    return NextResponse.json({ success: false, error: message }, { status: 400 });
  }
}
