-- Future Cloudflare D1 schema (not applied yet). lib/types.ts `Product` mirrors it column for column.
-- details, perfect_for, tags and images are JSON text.
CREATE TABLE IF NOT EXISTS products (
  id                TEXT PRIMARY KEY,
  slug              TEXT NOT NULL UNIQUE,
  name              TEXT NOT NULL,
  category          TEXT NOT NULL CHECK (category IN ('necklaces', 'earrings', 'bracelets', 'rings')),
  price             INTEGER NOT NULL,            -- whole rupees
  mrp               INTEGER NOT NULL,
  short_description TEXT NOT NULL,
  description       TEXT NOT NULL,
  details           TEXT NOT NULL DEFAULT '[]',  -- [{"label":"","value":""}]
  perfect_for       TEXT NOT NULL DEFAULT '[]',
  tags              TEXT NOT NULL DEFAULT '[]',
  images            TEXT NOT NULL DEFAULT '[]',  -- [{"key":"","alt":""}] (R2 keys later)
  is_new_arrival    INTEGER NOT NULL DEFAULT 0,
  is_best_seller    INTEGER NOT NULL DEFAULT 0,
  in_stock          INTEGER NOT NULL DEFAULT 1,
  created_at        TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS products_category ON products (category);
CREATE INDEX IF NOT EXISTS products_new ON products (is_new_arrival, created_at);
