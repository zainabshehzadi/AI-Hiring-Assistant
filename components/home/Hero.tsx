import Link from "next/link";

export default function Hero() {
  return (
    <section className="mx-auto flex max-w-7xl flex-col items-center px-6 py-24 text-center">
      <span className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-1 text-sm text-cyan-400">
        AI Recruitment Platform
      </span>

      <h1 className="mt-8 text-5xl font-bold md:text-7xl">
        Hire Smarter with{" "}
        <span className="text-cyan-400">AI</span>
      </h1>

      <p className="mt-6 max-w-2xl text-lg text-slate-400">
        Search candidates, compare skills and generate interview
        questions instantly.
      </p>

      <Link
        href="/chat"
        className="mt-10 rounded-xl bg-cyan-500 px-8 py-4 font-semibold text-black hover:bg-cyan-400"
      >
        Try Demo
      </Link>
    </section>
  );
}