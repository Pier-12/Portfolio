import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center px-6 text-center">
      <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent">
        Erreur 404
      </p>
      <h1 className="mt-4 text-5xl font-bold tracking-tight sm:text-7xl">
        Mission perdue dans l&apos;espace
      </h1>
      <p className="mt-6 max-w-md text-white/70">
        Cette page n&apos;existe pas, ou elle a dérivé hors de notre orbite.
      </p>
      <Link
        href="/"
        className="mt-10 rounded-full bg-accent px-6 py-3 font-medium text-black transition-transform hover:-translate-y-0.5"
      >
        Retour à la base
      </Link>
    </main>
  );
}
