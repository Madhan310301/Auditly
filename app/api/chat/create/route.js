import { NextResponse } from "next/server";
import { ConversationManager } from "../manager";

export async function POST(request) {
  try {
    const body = await request.json();
    const messages = Array.isArray(body?.messages) ? body.messages : [];
    if (messages.length === 0) return NextResponse.json({ error: 'At least one message required' }, { status: 400 });

    const id = await ConversationManager.createConversation(messages);
    return NextResponse.json({ id });
  } catch (err) {
    console.error('/api/chat/create error', err);
    return NextResponse.json({ error: 'Could not create conversation' }, { status: 500 });
  }
}
