import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { connection } from "next/server";
import { auth } from "@/lib/auth/server";
import { getWatchlist, removeFromWatchlist } from "../watchlist-store";

async function removeShowAction(name: string) {
  "use server";
  const { data: session } = await auth.getSession();
  if (!session?.user) {
    redirect("/auth/sign-in");
  }
  await removeFromWatchlist(session.user.id, name);
  revalidatePath("/shows/watchlist");
}

async function WatchlistContent() {
  await connection();
  const { data: session } = await auth.getSession();
  if (!session?.user) {
    redirect("/auth/sign-in");
  }

  const items = await getWatchlist(session.user.id);
  const displayName = session.user.name || session.user.email;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">
          Watchlist von {displayName}
        </h1>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
          {items.length} {items.length === 1 ? "Serie" : "Serien"} gespeichert
        </p>
      </div>

      {items.length === 0 ? (
        <div className="rounded-xl border border-dashed border-zinc-300 p-8 text-center dark:border-zinc-700">
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Deine Watchlist ist noch leer.
          </p>
          <Link
            href="/shows"
            className="mt-4 inline-block rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
          >
            Serien entdecken
          </Link>
        </div>
      ) : (
        <ul className="divide-y divide-zinc-200 rounded-xl border border-zinc-200 bg-white dark:divide-zinc-800 dark:border-zinc-800 dark:bg-zinc-900">
          {items.map((item) => (
            <li
              key={item.id}
              className="flex items-center justify-between gap-4 px-5 py-3.5"
            >
              {item.showId ? (
                <Link
                  href={`/shows/${item.showId}`}
                  className="font-medium text-zinc-900 hover:text-indigo-600 dark:text-zinc-100 dark:hover:text-indigo-400"
                >
                  {item.name}
                </Link>
              ) : (
                <span className="font-medium text-zinc-900 dark:text-zinc-100">
                  {item.name}
                </span>
              )}

              <form action={removeShowAction.bind(null, item.name)}>
                <button
                  type="submit"
                  className="cursor-pointer rounded-md border border-red-200 px-3 py-1 text-xs font-medium text-red-600 transition hover:bg-red-50 dark:border-red-900/50 dark:text-red-400 dark:hover:bg-red-950/40"
                >
                  Entfernen
                </button>
              </form>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function WatchlistPage() {
  return (
    <Suspense
      fallback={
        <p className="text-sm text-zinc-500">Lade Watchlist…</p>
      }
    >
      <WatchlistContent />
    </Suspense>
  );
}
