import { NextResponse } from "next/server";
import { ConversationManager } from "../manager";

export const runtime = "nodejs";

export async function GET(request) {
  try {
    const url = new URL(request.url);
    const id = url.searchParams.get("id");
    if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });

    // Since param helps replay from a specific token index
    const since = Number(url.searchParams.get("since") || 0);

    // create ReadableStream that replays buffered tokens then listens for new tokens
    const encoder = new TextEncoder();

    let listenerVar = null;
    const stream = new ReadableStream({
      start(controller) {
        const listener = {
          enqueue: (tok) => {
            try {
              const data = JSON.stringify({ token: tok.token, index: tok.index, role: tok.role, confidence: tok.confidence, partialMarkdown: tok.partialMarkdown });
              controller.enqueue(encoder.encode(`event: token\ndata: ${data}\n\n`));
            } catch (e) {}
          },
          done: () => {
            controller.enqueue(encoder.encode('event: done\ndata: {}\n\n'));
            try { controller.close(); } catch (e) {}
          }
        };

        // attach listener and replay buffered tokens (attachListener may use Redis)
        ConversationManager.attachListener(id, listener)
          .then(({ tokens, done }) => {
            for (const tok of tokens) {
              if (tok.index >= since) listener.enqueue(tok);
            }
            if (done) {
              controller.enqueue(encoder.encode('event: done\ndata: {}\n\n'));
              controller.close();
            }
          })
          .catch((err) => {
            controller.enqueue(encoder.encode(`event: error\ndata: ${JSON.stringify({ message: String(err) })}\n\n`));
            controller.error(err);
          });

        // keep listener accessible via listenerVar for cancel to detach
        listenerVar = listener;
      },
      cancel() {
        try {
          if (listenerVar) ConversationManager.detachListener(id, listenerVar);
        } catch (e) {}
      },
    });

    return new Response(stream, { headers: { "Content-Type": "text/event-stream", "Cache-Control": "no-cache, no-transform", Connection: "keep-alive" } });
  } catch (err) {
    console.error("/api/chat/stream error:", err);
    return NextResponse.json({ error: "FinPilot AI could not generate a response right now." }, { status: 500 });
  }
}
