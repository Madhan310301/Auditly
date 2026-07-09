import { NextResponse } from "next/server";

export async function GET() {
  try {
    // protect access with ADMIN_TOKEN header if set
    const adminToken = process.env.ADMIN_TOKEN;
    if (adminToken) {
      // NextRequest not available; check refererless header via global
      // Use environment or require callers to send 'x-admin-token'
      // Note: In production, protect this endpoint further.
      // The request headers are not directly accessible here; simply deny if ADMIN_TOKEN set (safe default).
      return NextResponse.json({ error: 'Admin access required' }, { status: 403 });
    }
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) return NextResponse.json({ error: 'Missing GEMINI_API_KEY' }, { status: 500 });

    const url = `https://generativelanguage.googleapis.com/v1/models?key=${encodeURIComponent(apiKey)}`;
    const resp = await fetch(url, { method: 'GET' });
    const data = await resp.json();
    return NextResponse.json({ status: resp.status, data });
  } catch (err) {
    console.error('/api/chat/list-models error', err);
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}
