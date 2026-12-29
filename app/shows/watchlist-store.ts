import { neon } from "@neondatabase/serverless";

export type WatchlistItem = {
  id: number;
  name: string;
  showId: number | null;
};

function getSql() {
  if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL ist nicht gesetzt.");
  }
  return neon(process.env.DATABASE_URL);
}

export async function getWatchlist(userId: string): Promise<WatchlistItem[]> {
  const sql = getSql();
  const rows = await sql`
    SELECT id, name, show_id
    FROM watchlist
    WHERE user_id = ${userId}
    ORDER BY id DESC
  `;

  return rows.map((row) => ({
    id: Number(row.id),
    name: String(row.name),
    showId: row.show_id != null ? Number(row.show_id) : null,
  }));
}

export async function addToWatchlist(
  userId: string,
  name: string,
  showId?: number
): Promise<void> {
  const sql = getSql();
  await sql`
    INSERT INTO watchlist (name, show_id, user_id)
    VALUES (${name}, ${showId ?? null}, ${userId})
    ON CONFLICT (user_id, name) DO NOTHING
  `;
}

export async function removeFromWatchlist(
  userId: string,
  name: string
): Promise<void> {
  const sql = getSql();
  await sql`
    DELETE FROM watchlist
    WHERE user_id = ${userId} AND name = ${name}
  `;
}
