"use client";

import Link from "next/link";
import { useT } from "@/lib/useLang";

export default function NotFound() {
  const t = useT();

  return (
    <main className="flex min-h-svh flex-col items-center justify-center px-6 text-center">
      <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent">
        {t.notFound.kicker}
      </p>
      <h1 className="mt-4 text-5xl font-bold tracking-tight sm:text-7xl">
        {t.notFound.title}
      </h1>
      <p className="mt-6 max-w-md text-white/70">{t.notFound.text}</p>
      <Link
        href="/"
        className="mt-10 rounded-full bg-accent px-6 py-3 font-medium text-black transition-transform hover:-translate-y-0.5"
      >
        {t.notFound.back}
      </Link>
    </main>
  );
}
