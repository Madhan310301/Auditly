import { NextResponse } from "next/server";
import { ConversationManager } from "../manager";

export async function GET() {
  try {
    const adminToken = process.env.ADMIN_TOKEN;
    if (adminToken) {
      return NextResponse.json({ error: 'Admin access required' }, { status: 403 });
    }
    // Return lightweight summary of conversations (for local debugging only)
    const store = globalThis.__finpilot_conversations || new Map();
    const items = [];
    for (const [id, convo] of store.entries()) {
      items.push({ id, tokens: convo.tokens.length, done: convo.done, updatedAt: convo.updatedAt, lastError: convo.lastError || null });
    }
    return NextResponse.json({ count: items.length, items });
  } catch (err) {
    console.error('/api/chat/debug error', err);
    return NextResponse.json({ error: 'debug failed' }, { status: 500 });
  }
}
