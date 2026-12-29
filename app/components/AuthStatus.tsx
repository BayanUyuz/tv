"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth/client";

export default function AuthStatus() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();

  if (isPending) {
    return <span className="text-xs text-zinc-400">...</span>;
  }

  if (!session?.user) {
    return (
      <Link
        href="/auth/sign-in"
        className="rounded-md bg-indigo-600 px-3 py-1.5 text-sm font-medium text-white transition hover:bg-indigo-700"
      >
        Anmelden
      </Link>
    );
  }

  async function handleLogout() {
    await authClient.signOut();
    router.replace("/");
    router.refresh();
  }

  return (
    <div className="flex items-center gap-2.5">
      <Link
        href="/profile"
        className="text-sm text-zinc-700 hover:underline dark:text-zinc-300"
      >
        {session.user.name || session.user.email}
      </Link>
      <button
        type="button"
        onClick={handleLogout}
        className="cursor-pointer rounded-md border border-zinc-300 px-2.5 py-1 text-xs font-medium text-zinc-700 transition hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
      >
        Abmelden
      </button>
    </div>
  );
}
