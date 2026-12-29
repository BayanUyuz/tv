# TV-Explorer (Next.js App Router)

Full-Stack-Anwendung zum Entdecken, Suchen und Speichern von TV-Serien auf Basis der [TVMaze-API](https://www.tvmaze.com/api), Neon PostgreSQL und Neon Auth.

## Features (Woche 4 & 5)

- **Routing & eigene JSON-API (4.1):** `/shows`, `/shows/[id]`, `GET /api/shows` und `GET /api/random`
- **Server- & Client-Components + Server Actions (4.2):** `LikeButton` pro Karte, verschachteltes Layout unter `app/shows/layout.tsx`, Server Actions für die Watchlist
- **Navigation & URL-Suche (4.3):** `<NavLink>` mit `usePathname()`, `RandomButton` mit `useRouter()`, URL-basierte Suche (`?q=`) mit `router.replace()`
- **Boundaries (4.4):** `<Suspense>`, `loading.tsx`, `error.tsx` sowie globale und serien-spezifische `not-found.tsx`
- **Intercepting & Parallel Routes (4.5 Bonus):** `@modal/(.)[id]` öffnet Serien aus der Liste als Modal (schließt per Backdrop oder Escape) und beim Direktaufruf als volle Detailseite
- **Neon PostgreSQL & Preview-Seed (5.1 & 5.2):** Persistente Watchlist über `@neondatabase/serverless` sowie idempotenter `scripts/seed.ts` mit `VERCEL_ENV === "production"` Guard
- **Neon Auth (5.3 & 5.4):**
  - Branch `main`: Client-Login (`authClient`) + Seiten-Guard auf `/shows/watchlist`
  - Branch `login-server-action`: Server-Action-Login & Registrierung (`auth.signIn.email` / `auth.signUp.email`) + zentraler Route-Schutz über `proxy.ts`

## Lokal starten

1. Abhängigkeiten installieren:
```bash
npm install
```

2. `.env.local` anlegen (Vorlage in `.env.example`):
```env
DATABASE_URL="postgres://..."
NEON_AUTH_BASE_URL="https://..."
NEON_AUTH_COOKIE_SECRET="<mindestens-32-zeichen>"
```

3. Tabelle im Neon SQL-Editor anlegen (`db/schema.sql`).

4. Entwicklungsserver starten:
```bash
npm run dev
```

## Scripts

- `npm run dev` – Entwicklungsserver
- `npm run build` – Production-Build
- `npm run lint` – ESLint-Prüfung
- `npm run seed` – Idempotenter Preview-Seed (wird in Production übersprungen)
