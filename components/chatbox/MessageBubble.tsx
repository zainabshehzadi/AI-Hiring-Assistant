"use client";

import { Bot, User } from "lucide-react";
import ReactMarkdown from "react-markdown";

type Props = {
  role: "user" | "assistant";
  message: string;
};

export default function MessageBubble({
  role,
  message,
}: Props) {
  const isUser = role === "user";

  return (
    <div
      className={`flex items-start gap-3 ${
        isUser ? "justify-end" : "justify-start"
      }`}
    >
      {!isUser && (
        <div className="rounded-full bg-cyan-500 p-2">
          <Bot size={18} />
        </div>
      )}

      <div
        className={`max-w-3xl rounded-2xl px-5 py-4 shadow-md ${
          isUser
            ? "bg-cyan-500 text-black"
            : "border border-slate-700 bg-slate-900 text-slate-100"
        }`}
      >
        <div className="prose prose-invert max-w-none text-sm">
          <ReactMarkdown>{message}</ReactMarkdown>
        </div>
      </div>

      {isUser && (
        <div className="rounded-full bg-slate-700 p-2">
          <User size={18} />
        </div>
      )}
    </div>
  );
}