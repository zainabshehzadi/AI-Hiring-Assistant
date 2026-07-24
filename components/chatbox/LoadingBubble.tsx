import { Bot } from "lucide-react";

export default function LoadingBubble() {
  return (
    <div className="flex items-center gap-3">

      <Bot className="h-8 w-8 rounded-full bg-cyan-500 p-2" />

      <div className="rounded-xl border border-slate-700 bg-slate-900 px-5 py-4">

        <div className="flex gap-2">

          <div className="h-2 w-2 animate-bounce rounded-full bg-cyan-400" />

          <div className="h-2 w-2 animate-bounce rounded-full bg-cyan-400 [animation-delay:150ms]" />

          <div className="h-2 w-2 animate-bounce rounded-full bg-cyan-400 [animation-delay:300ms]" />

        </div>

      </div>

    </div>
  );
}