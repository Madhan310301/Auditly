import { NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

export const runtime = "nodejs";

const SYSTEM_PROMPT =
  "You are FinPilot AI, an advanced AI financial coach. Help users with budgeting, saving, debt, and investments. Be clear, practical, risk-aware, and professional. Give actionable advice and avoid unsafe claims.";

function normalizeHistory(messages) {
  return messages
    .filter(
      (message) =>
        message &&
        typeof message === "object" &&
        (message.role === "user" || message.role === "assistant") &&
        typeof message.content === "string" &&
        message.content.trim().length > 0
    )
    .slice(-20)
    .map((message) => ({
      role: message.role === "assistant" ? "model" : "user",
      parts: [{ text: message.content }],
    }));
}

export async function POST(request) {
  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ error: "Missing GEMINI_API_KEY in server environment." }, { status: 500 });
    }

    const body = await request.json();
    const messages = Array.isArray(body?.messages) ? body.messages : [];

    if (messages.length === 0) {
      return NextResponse.json({ error: "At least one message is required." }, { status: 400 });
    }

    const latestMessage = messages[messages.length - 1];
    if (!latestMessage || latestMessage.role !== "user") {
      return NextResponse.json({ error: "The latest message must be from the user." }, { status: 400 });
    }

    const genAI = new GoogleGenerativeAI(apiKey);
    // Use a known-working text model for generate calls
    const MODEL_NAME = 'models/gemini-3.5-flash';
    const model = genAI.getGenerativeModel({ model: MODEL_NAME, systemInstruction: SYSTEM_PROMPT });

    const chat = model.startChat({
      history: normalizeHistory(messages.slice(0, -1)),
      generationConfig: {
        temperature: 0.15,
        topP: 0.9,
        maxOutputTokens: 600,
      },
    });

    const result = await chat.sendMessage(latestMessage.content);
    const response = await result.response;

    // If the SDK provides a readable stream, convert its chunks to NDJSON token events
    const sdkReader = response?.body?.getReader?.();
    if (sdkReader) {
      const encoder = new TextEncoder();
      const stream = new ReadableStream({
        async pull(controller) {
          try {
            const { value, done } = await sdkReader.read();
            if (done) {
              // send a final 'done' event
              controller.enqueue(encoder.encode(JSON.stringify({ event: "done" }) + "\n"));
              controller.close();
              return;
            }

            const chunk = typeof value === "string" ? value : new TextDecoder().decode(value);
            // Emit each chunk as a token event (NDJSON)
            const line = JSON.stringify({ token: chunk });
            controller.enqueue(encoder.encode(line + "\n"));
          } catch (e) {
            controller.error(e);
          }
        },
      });

      return new Response(stream, {
        headers: {
          "Content-Type": "application/x-ndjson; charset=utf-8",
          "Cache-Control": "no-store",
        },
      });
    }

    // Fallback: read full text and return as JSON
    const reply = (await response.text())?.trim();
    if (!reply) {
      return NextResponse.json({ error: "Assistant returned an empty response." }, { status: 502 });
    }

    return NextResponse.json({ reply });
  } catch (err) {
    console.error("/api/chat error:", err);
    return NextResponse.json({ error: "FinPilot AI could not generate a response right now. Please try again." }, { status: 500 });
  }
}