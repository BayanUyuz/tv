"use client";

import { useParams } from "next/navigation";

export default function ShowIdBadge() {
  const params = useParams<{ id: string }>();

  return (
    <span className="rounded bg-zinc-100 px-2 py-0.5 font-mono text-xs text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400">
      ID #{params.id}
    </span>
  );
}
