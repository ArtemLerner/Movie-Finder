-- Up Migration
CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    email_verified BOOLEAN NOT NULL DEFAULT false,
    email_token TEXT
    );

CREATE TABLE IF NOT EXISTS favorites (
    id INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    tmdb_id TEXT NOT NULL,
    media_type TEXT CHECK (media_type IN ('movie', 'tv')),
    PRIMARY KEY (id, tmdb_id, media_type)
    );

CREATE TABLE IF NOT EXISTS users_pending (
    id SERIAL PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    email_verified BOOLEAN NOT NULL DEFAULT false,
    email_token TEXT
    );

ALTER TABLE users_pending
    ADD COLUMN IF NOT EXISTS created_at TIMESTAMPTZ NOT NULL DEFAULT now();

-- Down Migration
DROP TABLE IF EXISTS favorites;
DROP TABLE IF EXISTS users_pending;
DROP TABLE IF EXISTS users;
