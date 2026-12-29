import Link from "next/link";

export default function HomePage() {
  return (
    <section className="mx-auto max-w-2xl py-12">
      <h1 className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
        My TV Explorer 👋
      </h1>
      <p className="mt-4 text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
        Entdecke Serien über die TVMaze-API, suche direkt nach Titeln, sieh dir
        Details im Modal oder als eigene Seite an und speichere Favoriten in
        deiner persönlichen Watchlist.
      </p>

      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/shows"
          className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
        >
          Alle Serien ansehen
        </Link>
        <Link
          href="/shows/watchlist"
          className="rounded-lg border border-zinc-300 px-5 py-2.5 text-sm font-semibold text-zinc-800 transition hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800"
        >
          Meine Watchlist
        </Link>
      </div>
    </section>
  );
}
