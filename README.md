# 🎬 Movie Finder

Full-stack web app for discovering movies and TV shows. Browse what's trending, search the TMDB catalogue, open detailed pages, and save favorites to your own profile.

**[Live demo → movie-finder.artemlerner.biz.ua](https://movie-finder.artemlerner.biz.ua)**

> The backend runs on a free Render instance, so the very first request after a period of inactivity can take 30–60 seconds while the server wakes up.

<!-- Add your screenshots to docs/screenshots/ and keep the lines below -->
| Home | Movie details |
|---|---|
| ![Home](docs/screenshots/home.png) | ![Details](docs/screenshots/details.png) |

| Profile | Mobile |
|---|---|
| ![Profile](docs/screenshots/profile.png) | ![Mobile](docs/screenshots/mobile.png) |

## Features

- **Trending** movies and TV shows with a day / week switch
- **Search** across movies and TV shows
- **Details page** with poster, rating, genres, runtime and overview
- **Authentication** with email verification (registration → confirmation code → login)
- **Favorites** stored per user in PostgreSQL, shown on the profile page
- **Protected and guest-only routes** on the client
- Loading and error states for all data fetching
- Responsive layout for desktop and mobile

## Tech stack

| Layer | Technologies |
|---|---|
| Frontend | React 19, TypeScript, Vite, React Router 7, TanStack Query 5, Swiper |
| Backend | Node.js, Express 5, TypeScript |
| Database | PostgreSQL (`pg`) |
| Cache | Redis (`ioredis`) |
| Validation | Zod |
| Auth & security | JWT in an `httpOnly` cookie, bcrypt, `express-rate-limit`, CORS allow-list |
| Email | Resend |
| External API | [TMDB](https://www.themoviedb.org/) |
| Hosting | Vercel (frontend), Render (API, PostgreSQL, Redis-compatible Key Value) |

## Architecture

```mermaid
flowchart LR
    B[Browser<br/>React + TanStack Query] -->|/api, /auth| V[Vercel<br/>static + rewrites]
    V --> S[Express API<br/>Render]
    S --> R[(Redis<br/>cache)]
    S --> P[(PostgreSQL<br/>users, favorites)]
    S --> T[TMDB API]
```

The frontend is deployed on Vercel. `vercel.json` rewrites `/api/*` and `/auth/*` to the Express server, so the browser talks to a single origin and the auth cookie works without extra CORS hassle.

### Caching with Redis

Requests to TMDB are cached in Redis using a cache-aside pattern: check Redis first, call TMDB only on a miss, then store the result with a TTL.

| Data | Key | TTL |
|---|---|---|
| Trending | `tmdb:trending:{mediaType}:{timeWindow}` | 10 min |
| Search | `tmdb:search:multi?query=…` | 10 min |
| Details | `tmdb:{type}:{id}` | 24 h |
| Discover lists | `tmdb:all:{mediaType}` | 1 h |

Caching the details endpoint matters most for the favorites page: it resolves every saved item through TMDB, so without a cache a user with 20 favorites would trigger 20 external requests per page view.

The cache is designed to fail soft: when Redis is unreachable, the API falls back to calling TMDB directly instead of hanging.

### Security notes

- Passwords are hashed with bcrypt; sessions use a signed JWT (7 days) stored in an `httpOnly` cookie (`secure` + `sameSite=none` in production).
- All request params, query strings and bodies are validated with Zod before reaching route handlers.
- Auth endpoints are rate limited.
- Unverified registrations are kept in a separate `users_pending` table and cleaned up automatically after 30 minutes.
- The TMDB token lives only on the server and is never sent to the browser.

## API

**Movies** (prefix `/api`)

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| GET | `/trending/:mediaType/:timeWindow` | – | Trending (`movie`/`tv`, `day`/`week`) |
| GET | `/search?q=` | – | Search movies and TV shows |
| GET | `/all/:mediaType` | – | Discover list |
| GET | `/:type/:id` | – | Details of one title |
| GET | `/favorites` | ✓ | Current user's favorites |
| POST | `/favorite` | ✓ | Add to favorites (`{ type, id }`) |
| DELETE | `/favorite/:type/:id` | ✓ | Remove from favorites |

**Auth** (prefix `/auth`): `POST /register`, `POST /verify-e`, `POST /login`, `POST /logout`, `GET /me`

## Getting started

### Prerequisites

- Node.js 20+
- A PostgreSQL database
- A [TMDB](https://www.themoviedb.org/settings/api) API read access token
- Redis (optional but recommended): `brew install redis && brew services start redis`
- A [Resend](https://resend.com/) API key for verification emails

### 1. Clone and install

```bash
git clone https://github.com/ArtemLerner/Movie-Finder.git
cd Movie-Finder

npm install            # frontend
cd server && npm install
```

### 2. Environment variables

**Frontend: `.env` in the project root**

```env
VITE_URL=http://localhost:3001
```

**Backend: `server/.env`**

```env
PORT=3001
CLIENT_URL=http://localhost:5173
DATABASE_URL=postgres://user:password@host:5432/dbname
JWT_SECRET=<long random string>
VITE_TMDB_TOKENT=<TMDB read access token>
REDIS_URL=redis://localhost:6379
RESEND_API_KEY=<resend key>
RESEND_FROM="Movie Finder <noreply@your-domain.com>"
```

Tables (`users`, `favorites`, `users_pending`) are created automatically on server start.

### 3. Run

```bash
# terminal 1: API
cd server
npm run dev

# terminal 2: frontend
npm run dev
```

Open http://localhost:5173.

## Scripts

| Where | Command | What it does |
|---|---|---|
| root | `npm run dev` | Type-check and start Vite |
| root | `npm run build` | Type-check and build the frontend |
| root | `npm run lint` | ESLint |
| `server/` | `npm run dev` | Start the API with `tsx watch` |
| `server/` | `npm run build` / `npm start` | Compile to `dist/` and run |

## Project structure

```
.
├── src/                  # React app
│   ├── api/              # fetch functions
│   ├── components/       # UI components
│   ├── context/          # auth context and route guards
│   ├── hooks/            # TanStack Query hooks
│   ├── pages/            # route-level pages
│   └── router/
├── server/
│   └── src/
│       ├── routes/       # movies, auth
│       ├── services/     # TMDB client
│       ├── middleware/   # isAuth, Zod validate
│       ├── cache.ts      # Redis cache-aside helper
│       ├── schemas.ts    # Zod schemas
│       └── db.ts         # PostgreSQL pool and schema init
└── vercel.json           # rewrites to the API
```

## Roadmap

- [ ] Automated tests (Vitest for schemas and cache helper, Supertest for API)
- [ ] CI with GitHub Actions (lint, type-check, tests)
- [ ] Optimistic updates for favorites
- [ ] Pagination / infinite scroll for search and discover lists

## Acknowledgements

This product uses the TMDB API but is not endorsed or certified by [TMDB](https://www.themoviedb.org/).

## Author

**Artem Lerner**: [GitHub](https://github.com/ArtemLerner)