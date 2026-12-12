"use server";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { timingSafeEqual } from "crypto";
import { generateSessionToken } from "@/lib/session";

const LOGIN_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const MAX_FAILED_ATTEMPTS = 5;
const failedLoginAttempts = new Map<string, { count: number; resetAt: number }>();

async function getClientKey(): Promise<string> {
  try {
    const hdrs = await headers();
    const forwarded = hdrs.get("x-forwarded-for");
    if (forwarded) return forwarded.split(",")[0].trim();
    return hdrs.get("x-real-ip") || "unknown";
  } catch {
    return "unknown";
  }
}

export async function login(formData: FormData) {
  const clientKey = await getClientKey();
  const now = Date.now();
  const record = failedLoginAttempts.get(clientKey);
  if (record && now < record.resetAt && record.count >= MAX_FAILED_ATTEMPTS) {
    return { error: "Too many failed login attempts. Please wait 15 minutes and try again." };
  }
  if (record && now >= record.resetAt) {
    failedLoginAttempts.delete(clientKey);
  }

  const password = formData.get("password") as string;
  const adminPass = process.env.ADMIN_PASSWORD;

  if (!adminPass) {
    return { error: "Server misconfiguration: ADMIN_PASSWORD environment variable is not set." };
  }

  if (!password) {
    return { error: "Password is required." };
  }

  // Timing-safe password comparison to prevent timing attacks
  const passBuffer = Buffer.from(password, "utf-8");
  const adminBuffer = Buffer.from(adminPass, "utf-8");

  const isValid =
    passBuffer.length === adminBuffer.length &&
    timingSafeEqual(passBuffer, adminBuffer);

  if (isValid) {
    failedLoginAttempts.delete(clientKey);
    const token = generateSessionToken();

    const cookieStore = await cookies();
    cookieStore.set("admin_session", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
      maxAge: 60 * 60 * 24 * 7, // 1 week
    });
    redirect("/admin");
  } else {
    const current = failedLoginAttempts.get(clientKey);
    if (!current || now >= current.resetAt) {
      failedLoginAttempts.set(clientKey, { count: 1, resetAt: now + LOGIN_WINDOW_MS });
    } else {
      current.count += 1;
    }
    // Artificial 600ms delay to thwart brute-force scripts
    await new Promise((resolve) => setTimeout(resolve, 600));
    return { error: "Invalid password." };
  }
}

export async function logout() {
  const cookieStore = await cookies();
  cookieStore.delete("admin_session");
  redirect("/admin/login");
}
