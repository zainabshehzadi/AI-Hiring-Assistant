export default function ChatHeader() {
  return (
    <header className="border-b border-slate-800 bg-slate-900">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <div>
          <h1 className="text-xl font-bold text-white">
            AI Hiring Assistant
          </h1>

          <p className="text-sm text-slate-400">
            Recruit Smarter
          </p>
        </div>

        <div className="rounded-full bg-green-500 px-3 py-1 text-xs font-semibold text-black">
          Online
        </div>
      </div>
    </header>
  );
}