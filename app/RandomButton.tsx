"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Shuffle } from "lucide-react";

export default function RandomButton() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function go() {
    setLoading(true);
    try {
      const res = await fetch("/api/random");
      const data: { id: number } = await res.json();
      router.push(`/shows/${data.id}`);
    } catch {
      const fallbackId = Math.floor(Math.random() * 250) + 1;
      router.push(`/shows/${fallbackId}`);
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      type="button"
      onClick={go}
      disabled={loading}
      className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-zinc-300 px-3 py-1.5 text-sm font-medium text-zinc-700 transition hover:bg-zinc-100 disabled:opacity-60 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800"
    >
      <Shuffle className="h-3.5 w-3.5" />
      Random show
    </button>
  );
}
