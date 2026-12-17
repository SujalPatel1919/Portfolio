"use client";

import { useEffect } from "react";
import Link from "next/link";

/** Route error boundary — a friendly recovery screen instead of a crash page. */
export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="flex min-h-[70vh] items-center justify-center px-5 py-24">
      <div className="glass max-w-md rounded-3xl p-8 text-center">
        <p className="text-xs font-bold tracking-[0.22em] text-gold-deep uppercase dark:text-gold-light">Something went wrong</p>
        <h1 className="font-display mt-3 text-3xl font-bold">This page hit a snag</h1>
        <p className="mt-3 leading-relaxed opacity-70">
          Sorry about that — try again, or head back home. If it keeps happening, feel free to reach out via the contact section.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button type="button" onClick={reset} className="btn-primary">Try again</button>
          <Link href="/" className="btn-outline">Go home</Link>
        </div>
      </div>
    </main>
  );
}
