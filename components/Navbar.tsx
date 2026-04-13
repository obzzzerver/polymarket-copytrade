import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="border-b border-zinc-800 bg-zinc-950">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2 text-lg font-bold">
          <span className="text-2xl">🎯</span>
          <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
            CopyTrader
          </span>
        </Link>
        <div className="flex gap-6 text-sm text-zinc-400">
          <Link href="/" className="transition hover:text-white">
            Dashboard
          </Link>
          <Link href="/markets" className="transition hover:text-white">
            Markets
          </Link>
        </div>
      </div>
    </nav>
  );
}
