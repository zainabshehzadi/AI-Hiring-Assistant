import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="border-b border-slate-800 bg-slate-950">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <Link href="/" className="text-xl font-bold text-cyan-400">
          AI Hiring Assistant
        </Link>

        <Link
          href="/chat"
          className="rounded-lg bg-cyan-500 px-5 py-2 font-medium text-black hover:bg-cyan-400"
        >
          Start Chat
        </Link>
      </div>
    </nav>
  );
}