"use client";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="mx-auto max-w-md rounded-xl border border-red-200 bg-red-50 p-6 text-center dark:border-red-900/50 dark:bg-red-950/30">
      <h2 className="text-lg font-bold text-red-700 dark:text-red-300">
        Etwas ist schiefgelaufen
      </h2>
      <p className="mt-2 text-sm text-red-600 dark:text-red-400">
        {error.message || "Unerwarteter Fehler beim Laden der Seite."}
      </p>
      <button
        type="button"
        onClick={() => reset()}
        className="mt-4 cursor-pointer rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-700"
      >
        Erneut versuchen
      </button>
    </div>
  );
}
