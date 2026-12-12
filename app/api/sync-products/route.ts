import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { verifySessionToken } from "@/lib/session";

export async function GET() {
  return NextResponse.json(
    { error: "Method Not Allowed. Use authenticated POST." },
    { status: 405 }
  );
}

// Protected admin-only endpoint to reset products catalog in Supabase.
export async function POST() {
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get("admin_session");
  if (!sessionCookie || !verifySessionToken(sessionCookie.value)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !serviceKey) {
    return NextResponse.json({ error: "Missing Supabase credentials" }, { status: 500 });
  }

  const admin = createClient(url, serviceKey, { auth: { persistSession: false } });

  const { error: deleteErr } = await admin.from("products").delete().neq("id", "___never___");
  if (deleteErr) {
    return NextResponse.json({ error: "Failed to reset products" }, { status: 500 });
  }

  const { error } = await admin.from("products").insert([
    {
      id: "prod-multi-02",
      title: "Wild Forest Multi-Flower Honey",
      description:
        "Harvested from untouched high-altitude forest blossoms in Margalla Hills & Skardu. Rich in live bee pollen and natural active enzymes.",
      images: ["/products.jpg", "/hero-jar.jpg", "/harvest.jpg", "/crystallization.jpg"],
      variants: [
        { id: "var-m125", size: "125g", price: 350, in_stock: true },
        { id: "var-m200", size: "250g", price: 700, in_stock: true },
        { id: "var-m500", size: "500g", price: 1400, in_stock: true },
        { id: "var-m1kg", size: "1kg", price: 2800, in_stock: true },
      ],
      created_at: "2026-01-02T00:00:00.000Z",
    },
  ]);

  if (error) {
    return NextResponse.json({ error: "Failed to sync products" }, { status: 500 });
  }

  return NextResponse.json({
    success: true,
    message: "Products synced cleanly.",
  });
}
