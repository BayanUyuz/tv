import { neon } from "@neondatabase/serverless";

// Guard: Seed läuft niemals auf Production (Aufgabe 5.2)
if (process.env.VERCEL_ENV === "production") {
  process.exit(0);
}

if (!process.env.DATABASE_URL) {
  console.log("DATABASE_URL nicht gesetzt – Seed übersprungen.");
  process.exit(0);
}

const sql = neon(process.env.DATABASE_URL);

async function runSeed() {
  await sql`
    CREATE TABLE IF NOT EXISTS watchlist (
      id SERIAL PRIMARY KEY,
      name TEXT NOT NULL,
      show_id INTEGER,
      user_id TEXT NOT NULL,
      UNIQUE (user_id, name)
    )
  `;

  // Idempotent & additiv: löscht keine bestehenden Testdaten im Branch
  await sql`
    INSERT INTO watchlist (name, show_id, user_id)
    VALUES
      ('Breaking Bad', 169, 'demo-preview-user'),
      ('Under the Dome', 1, 'demo-preview-user'),
      ('Dark', 17861, 'demo-preview-user')
    ON CONFLICT (user_id, name) DO NOTHING
  `;

  console.log("Preview-Seed erfolgreich ausgeführt.");
}

runSeed().catch((err) => {
  console.error("Seed fehlgeschlagen:", err);
  process.exit(1);
});
