"use client";

import { useState } from "react";
import { SendHorizontal } from "lucide-react";

type Props = {
  onSend: (message: string) => void;
};

export default function ChatInput({ onSend }: Props) {
  const [input, setInput] = useState("");

  function handleSend() {
    if (!input.trim()) return;

    onSend(input);

    setInput("");
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") {
      handleSend();
    }
  }

  return (
    <div className="border-t border-slate-800 bg-slate-950">
      <div className="mx-auto flex max-w-5xl gap-3 p-4">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          className="flex-1 rounded-xl border border-slate-700 bg-slate-900 px-5 py-4 outline-none focus:border-cyan-500"
          placeholder="Ask AI to find candidates..."
        />

        <button
          onClick={handleSend}
          className="rounded-xl bg-cyan-500 p-4 text-black transition hover:bg-cyan-400"
        >
          <SendHorizontal size={20} />
        </button>
      </div>
    </div>
  );
}