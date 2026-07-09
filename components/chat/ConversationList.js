import React, { useEffect, useRef } from "react";
import MessageBubble from "./MessageBubble";

export default function ConversationList({ messages, isSending }) {
  const listRef = useRef(null);

  useEffect(() => {
    // smooth auto-scroll to bottom when messages change
    const el = listRef.current;
    if (el) {
      el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
    }
  }, [messages, isSending]);

  return (
    <div ref={listRef} className="mx-auto flex w-full max-w-4xl flex-col gap-4 overflow-auto px-2 py-1">
      {messages.map((m) => (
        <MessageBubble key={m.id} message={m} />
      ))}
    </div>
  );
}
