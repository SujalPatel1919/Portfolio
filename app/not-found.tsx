import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-[70vh] items-center justify-center px-5 py-24">
      <div className="glass max-w-md rounded-3xl p-8 text-center">
        <p className="font-display text-6xl font-bold text-gold-deep dark:text-gold-light">404</p>
        <h1 className="font-display mt-3 text-2xl font-bold">Page not found</h1>
        <p className="mt-3 leading-relaxed opacity-70">
          The page you are looking for does not exist or may have moved.
        </p>
        <Link href="/" className="btn-primary mt-6">Back to portfolio</Link>
      </div>
    </main>
  );
}
