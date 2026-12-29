"use client";

import Link from "next/link";

export default function ShowError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="mx-auto max-w-lg rounded-xl border border-red-200 bg-red-50 p-6 text-center dark:border-red-900/50 dark:bg-red-950/30">
      <h2 className="text-lg font-bold text-red-700 dark:text-red-300">
        Serie konnte nicht geladen werden
      </h2>
      <p className="mt-2 text-sm text-red-600 dark:text-red-400">
        {error.message || "Beim Laden der Serie ist ein Fehler aufgetreten."}
      </p>
      <div className="mt-5 flex justify-center gap-3">
        <button
          type="button"
          onClick={() => reset()}
          className="cursor-pointer rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-700"
        >
          Erneut versuchen
        </button>
        <Link
          href="/shows"
          className="rounded-lg border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-white dark:border-zinc-700 dark:text-zinc-300"
        >
          Zurück zur Liste
        </Link>
      </div>
    </div>
  );
}
