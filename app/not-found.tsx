import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-md py-20 text-center">
      <p className="text-sm font-semibold text-indigo-600">404</p>
      <h1 className="mt-2 text-2xl font-bold text-zinc-900 dark:text-zinc-50">
        Seite nicht gefunden
      </h1>
      <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-400">
        Die angeforderte Adresse existiert im TV-Explorer leider nicht.
      </p>
      <Link
        href="/shows"
        className="mt-6 inline-block rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-700"
      >
        Zurück zur Serien-Liste
      </Link>
    </div>
  );
}
