import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => ({}));
    const { name, email, source } = body ?? {};
    if (!name || !email) {
      return NextResponse.json({ ok: false, error: "Missing fields" }, { status: 400 });
    }
    console.log("[lead]", { name, email, source, at: new Date().toISOString() });
    // Here you could forward to your CRM/email provider
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
