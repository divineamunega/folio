-- One row per (post, visitor fingerprint). A post's like count is its row count.
CREATE TABLE likes (
  slug TEXT NOT NULL,
  fingerprint TEXT NOT NULL,
  created_at INTEGER NOT NULL DEFAULT (unixepoch()),
  PRIMARY KEY (slug, fingerprint)
) WITHOUT ROWID;
