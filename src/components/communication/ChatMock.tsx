"use client";

import { useState } from "react";
import { Send, MessageSquare } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ChatMessage } from "@/lib/types";

export function ChatMock({ initial }: { initial: ChatMessage[] }) {
  const [messages, setMessages] = useState<ChatMessage[]>(initial);
  const [text, setText] = useState("");

  function send(e: React.FormEvent) {
    e.preventDefault();
    const value = text.trim();
    if (!value) return;
    const now = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    setMessages((m) => [
      ...m,
      { id: `m-${Date.now()}`, from: "me", author: "You", text: value, time: now },
    ]);
    setText("");

    // Mock auto-reply to simulate instantaneous in-platform messaging
    setTimeout(() => {
      setMessages((m) => [
        ...m,
        {
          id: `r-${Date.now()}`,
          from: "them",
          author: "Supplier",
          text: "Thanks for your message! We'll get back to you shortly.",
          time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        },
      ]);
    }, 1000);
  }

  return (
    <div className="card flex h-[420px] flex-col">
      <div className="flex items-center gap-2 border-b border-gray-100 p-4">
        <MessageSquare className="h-5 w-5 text-accent" />
        <h3 className="font-semibold text-primary">Messages</h3>
        <span className="ml-auto flex items-center gap-1 text-xs text-green-600">
          <span className="h-2 w-2 rounded-full bg-green-500" /> Online
        </span>
      </div>

      <div className="flex-1 space-y-3 overflow-y-auto p-4 scrollbar-thin">
        {messages.map((m) => (
          <div
            key={m.id}
            className={cn("flex", m.from === "me" ? "justify-end" : "justify-start")}
          >
            <div
              className={cn(
                "max-w-[75%] rounded-2xl px-4 py-2 text-sm",
                m.from === "me"
                  ? "rounded-br-sm bg-accent text-white"
                  : "rounded-bl-sm bg-gray-100 text-primary",
              )}
            >
              <p>{m.text}</p>
              <span
                className={cn(
                  "mt-1 block text-[10px]",
                  m.from === "me" ? "text-white/70" : "text-gray-400",
                )}
              >
                {m.time}
              </span>
            </div>
          </div>
        ))}
      </div>

      <form onSubmit={send} className="flex gap-2 border-t border-gray-100 p-3">
        <input
          className="input"
          placeholder="Type a message..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button type="submit" className="btn-primary px-4">
          <Send className="h-4 w-4" />
        </button>
      </form>
    </div>
  );
}
