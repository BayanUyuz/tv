import Link from "next/link";

export default function ShowNotFound() {
  return (
    <div className="mx-auto max-w-md rounded-xl border border-zinc-200 bg-white p-8 text-center dark:border-zinc-800 dark:bg-zinc-900">
      <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-50">
        Diese Serie gibt es nicht
      </h2>
      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
        Unter dieser ID wurde bei TVMaze keine Serie gefunden.
      </p>
      <Link
        href="/shows"
        className="mt-5 inline-block rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-700"
      >
        Zurück zur Serien-Liste
      </Link>
    </div>
  );
}
