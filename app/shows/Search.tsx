"use client";

import { useRouter, useSearchParams } from "next/navigation";

export default function Search() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const q = searchParams.get("q") ?? "";

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const value = e.target.value;
    if (value.trim()) {
      router.replace(`/shows?q=${encodeURIComponent(value)}`);
    } else {
      router.replace("/shows");
    }
  }

  return (
    <input
      type="search"
      defaultValue={q}
      onChange={handleChange}
      placeholder="Serien suchen (z. B. Breaking Bad)…"
      aria-label="Serien suchen"
      className="w-full max-w-md rounded-lg border border-zinc-300 bg-white px-4 py-2 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
    />
  );
}
