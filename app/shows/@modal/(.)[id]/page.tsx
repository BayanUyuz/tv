import { Suspense } from "react";
import { notFound } from "next/navigation";
import Modal from "@/app/shows/Modal";
import { stripHtml, type Show } from "@/lib/tvmaze";

async function ShowModalContent({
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
    throw new Error("Serie konnte nicht geladen werden.");
  }

  const show: Show = await res.json();
  const summaryText = stripHtml(show.summary);

  return (
    <div className="flex flex-col gap-5 sm:flex-row">
      {show.image?.medium && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={show.image.medium}
          alt={show.name}
          className="h-56 w-40 shrink-0 rounded-lg object-cover"
        />
      )}
      <div className="pr-6">
        <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-50">
          {show.name} (#{show.id})
        </h2>
        <p className="mt-1.5 text-xs text-zinc-500 dark:text-zinc-400">
          {show.genres.join(", ") || "—"} · Premiered: {show.premiered ?? "—"} ·
          ⭐ {show.rating.average ?? "—"}
        </p>
        {summaryText && (
          <p className="mt-3 line-clamp-5 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
            {summaryText}
          </p>
        )}
        <a
          href={`/shows/${show.id}`}
          className="mt-4 inline-block text-sm font-medium text-indigo-600 hover:underline dark:text-indigo-400"
        >
          Vollständige Detailseite öffnen →
        </a>
      </div>
    </div>
  );
}

export default function ShowModalPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Modal>
      <Suspense
        fallback={
          <p className="py-8 text-center text-sm text-zinc-500">
            Loading show…
          </p>
        }
      >
        <ShowModalContent params={params} />
      </Suspense>
    </Modal>
  );
}
