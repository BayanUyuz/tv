import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import NavLink from "./NavLink";
import RandomButton from "./RandomButton";
import AuthStatus from "./components/AuthStatus";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "My TV Explorer",
  description: "Serien entdecken, suchen und in der eigenen Watchlist speichern.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="de"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
        <header className="sticky top-0 z-30 border-b border-zinc-200 bg-white/85 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/85">
          <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-3 px-6 py-4">
            <div className="flex items-center gap-6">
              <Link
                href="/"
                className="text-lg font-bold tracking-tight text-zinc-900 dark:text-zinc-50"
              >
                📺 My TV Explorer
              </Link>
              <nav className="flex items-center gap-1.5">
                <NavLink href="/shows" exact>
                  Shows
                </NavLink>
                <NavLink href="/shows/watchlist">Watchlist</NavLink>
              </nav>
            </div>

            <div className="flex items-center gap-3">
              <RandomButton />
              <Suspense fallback={<div className="h-8 w-20" />}>
                <AuthStatus />
              </Suspense>
            </div>
          </div>
        </header>

        <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-8">
          {children}
        </main>

        <footer className="mt-auto border-t border-zinc-200 dark:border-zinc-800">
          <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-5 text-sm text-zinc-500 dark:text-zinc-400">
            <p>
              Daten von{" "}
              <a
                href="https://www.tvmaze.com/api"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-zinc-700 underline-offset-4 hover:underline dark:text-zinc-300"
              >
                TVMaze API
              </a>
            </p>
            <p>TV-Explorer · Next.js App Router</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
