import Link from "next/link";

export default function ShowsLayout({
  children,
  modal,
}: {
  children: React.ReactNode;
  modal: React.ReactNode;
}) {
  return (
    <section>
      <nav className="mb-6 flex items-center gap-3 border-b border-zinc-200 pb-3 text-sm dark:border-zinc-800">
        <Link
          href="/shows"
          className="font-medium text-zinc-700 hover:text-indigo-600 dark:text-zinc-300 dark:hover:text-indigo-400"
        >
          All
        </Link>
        <span className="text-zinc-400">·</span>
        <Link
          href="/shows/watchlist"
          className="font-medium text-zinc-700 hover:text-indigo-600 dark:text-zinc-300 dark:hover:text-indigo-400"
        >
          Watchlist
        </Link>
      </nav>
      {children}
      {modal}
    </section>
  );
}
