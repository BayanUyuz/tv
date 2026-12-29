-- Neon PostgreSQL Tabelle für die Watchlist (Aufgabe 5.1 & 5.3)
-- Im Neon SQL-Editor einmalig ausführen:

CREATE TABLE IF NOT EXISTS watchlist (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  show_id INTEGER,
  user_id TEXT NOT NULL,
  UNIQUE (user_id, name)
);

CREATE INDEX IF NOT EXISTS watchlist_user_id_idx ON watchlist (user_id);
