import { Suspense } from "react";
import Link from "next/link";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import Search from "./Search";
import LikeButton from "./LikeButton";
import ShowsLoading from "./loading";
import { addToWatchlist } from "./watchlist-store";
import { auth } from "@/lib/auth/server";
import type { Show } from "@/lib/tvmaze";

async function addShowAction(showId: number, name: string) {
  "use server";
  const { data: session } = await auth.getSession();
  if (!session?.user) {
    redirect("/auth/sign-in");
  }
  await addToWatchlist(session.user.id, name, showId);
  revalidatePath("/shows/watchlist");
}

async function ShowsList({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;

  let shows: Show[] = [];
  if (q && q.trim()) {
    const res = await fetch(
      `https://api.tvmaze.com/search/shows?q=${encodeURIComponent(q.trim())}`
    );
    if (!res.ok) {
      throw new Error("Suche bei TVMaze fehlgeschlagen.");
    }
    const data: { show: Show }[] = await res.json();
    shows = data.map((entry) => entry.show);
  } else {
    const res = await fetch("https://api.tvmaze.com/shows?page=0");
    if (!res.ok) {
      throw new Error("Serien konnten nicht geladen werden.");
    }
    const data: Show[] = await res.json();
    shows = data.slice(0, 24);
  }

  if (shows.length === 0) {
    return (
      <p className="rounded-lg border border-dashed border-zinc-300 p-8 text-center text-sm text-zinc-500 dark:border-zinc-700">
        Keine Serien für „{q}“ gefunden.
      </p>
    );
  }

  return (
    <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
      {shows.map((show) => (
        <li
          key={show.id}
          className="flex flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-xs transition hover:border-indigo-400 dark:border-zinc-800 dark:bg-zinc-900"
        >
          <Link href={`/shows/${show.id}`} className="block flex-1">
            {show.image?.medium ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={show.image.medium}
                alt={show.name}
                className="h-56 w-full object-cover"
              />
            ) : (
              <div className="flex h-56 w-full items-center justify-center bg-zinc-100 text-xs text-zinc-400 dark:bg-zinc-800">
                Kein Bild
              </div>
            )}
            <div className="p-4 pb-2">
              <h2 className="line-clamp-1 text-base font-semibold text-zinc-900 dark:text-zinc-50">
                {show.name}
              </h2>
              <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                {show.genres?.slice(0, 2).join(", ") || "Serie"} · ⭐{" "}
                {show.rating?.average ?? "—"}
              </p>
            </div>
          </Link>

          <div className="flex items-center justify-between border-t border-zinc-100 px-4 py-3 dark:border-zinc-800">
            <LikeButton />
            <form action={addShowAction.bind(null, show.id, show.name)}>
              <button
                type="submit"
                className="cursor-pointer rounded-md bg-indigo-600 px-2.5 py-1 text-xs font-medium text-white transition hover:bg-indigo-700"
              >
                ＋ Watchlist
              </button>
            </form>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default function ShowsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">
          Serien entdecken
        </h1>
        <Suspense
          fallback={
            <div className="h-10 w-full max-w-md rounded-lg bg-zinc-200 dark:bg-zinc-800" />
          }
        >
          <Search />
        </Suspense>
      </div>

      <Suspense fallback={<ShowsLoading />}>
        <ShowsList searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
