import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { auth } from "@/lib/auth/server";

async function ProfileContent() {
  await connection();
  const { data: session } = await auth.getSession();
  if (!session?.user) {
    redirect("/auth/sign-in");
  }

  return (
    <section className="mx-auto max-w-lg rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
      <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">
        Mein Profil
      </h1>
      <dl className="mt-5 space-y-3 text-sm">
        <div>
          <dt className="text-zinc-500">Name</dt>
          <dd className="font-medium text-zinc-900 dark:text-zinc-100">
            {session.user.name || "—"}
          </dd>
        </div>
        <div>
          <dt className="text-zinc-500">E-Mail</dt>
          <dd className="font-medium text-zinc-900 dark:text-zinc-100">
            {session.user.email}
          </dd>
        </div>
      </dl>
      <Link
        href="/shows/watchlist"
        className="mt-6 inline-block rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
      >
        Zur Watchlist
      </Link>
    </section>
  );
}

export default function ProfilePage() {
  return (
    <Suspense fallback={<p className="text-sm text-zinc-500">Lade Profil…</p>}>
      <ProfileContent />
    </Suspense>
  );
}
