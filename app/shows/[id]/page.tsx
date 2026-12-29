import { Suspense } from "react";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { stripHtml, type Show } from "@/lib/tvmaze";
import { addToWatchlist } from "../watchlist-store";
import { auth } from "@/lib/auth/server";
import ShowIdBadge from "./ShowIdBadge";
import Loading from "./loading";

async function addShowToWatchlist(showId: number, name: string) {
  "use server";
  const { data: session } = await auth.getSession();
  if (!session?.user) {
    redirect("/auth/sign-in");
  }
  await addToWatchlist(session.user.id, name, showId);
  revalidatePath("/shows/watchlist");
}

async function ShowDetailContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const res = await fetch(`https://api.tvmaze.com/shows/${encodeURIComponent(id)}`);

  if (res.status === 404) {
    notFound();
  }
  if (!res.ok) {
    throw new Error(`TVMaze-API antwortete mit Status ${res.status}`);
  }

  const show: Show = await res.json();
  const summaryText = stripHtml(show.summary);

  return (
    <article className="mx-auto max-w-3xl rounded-xl border border-zinc-200 bg-white p-6 shadow-xs dark:border-zinc-800 dark:bg-zinc-900">
      <div className="flex flex-col gap-6 sm:flex-row">
        {show.image?.medium ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={show.image.medium}
            alt={show.name}
            className="h-72 w-52 shrink-0 rounded-lg object-cover"
          />
        ) : (
          <div className="flex h-72 w-52 shrink-0 items-center justify-center rounded-lg bg-zinc-100 text-xs text-zinc-400 dark:bg-zinc-800">
            Kein Bild
          </div>
        )}

        <div className="flex flex-1 flex-col">
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-50">
              {show.name}
            </h1>
            <ShowIdBadge />
          </div>

          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
            Genres: {show.genres.join(", ") || "—"}
          </p>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            Premiered: {show.premiered ?? "—"} · Rating:{" "}
            {show.rating.average ?? "—"}
          </p>

          {summaryText && (
            <p className="mt-4 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
              {summaryText}
            </p>
          )}

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <form action={addShowToWatchlist.bind(null, show.id, show.name)}>
              <button
                type="submit"
                className="cursor-pointer rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-700"
              >
                ＋ Zur Watchlist hinzufügen
              </button>
            </form>
            <Link
              href="/shows"
              className="rounded-lg border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-700 transition hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
            >
              ← Zurück zur Übersicht
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function ShowDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={<Loading />}>
      <ShowDetailContent params={params} />
    </Suspense>
  );
}
