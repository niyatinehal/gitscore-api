# GitScore API — CLAUDE.md

## Project Overview

GitScore is a developer hiring platform that scores developers based on their GitHub activity. Companies can browse scored developers, post open roles, and run coding tests. Developers authenticate via GitHub OAuth, receive a computed GitScore, and can apply for jobs.

**Current phase: Phase 1** — scoring uses mock metrics; test execution is mocked. Real GitHub API analysis and sandboxed code execution are Phase 2 TODOs.

---

## Stack

| Layer     | Technology                              |
|-----------|-----------------------------------------|
| Runtime   | Node.js + TypeScript (tsx for dev)      |
| Framework | Express 4                               |
| Database  | MongoDB via Mongoose 8                  |
| Auth      | GitHub OAuth + JWT (7-day expiry)       |
| Frontend  | Next.js (in `client/` — not yet built) |
| Docker    | MongoDB only (`docker-compose.yml`)     |

---

## Project Structure

```
gitscore-api/
├── index.ts                  # Entry point — connects DB then starts server
├── src/
│   ├── app.ts                # Express app, middleware, route mounting
│   ├── config/
│   │   ├── db.ts             # Mongoose connect
│   │   └── env.ts            # Typed env vars with defaults
│   ├── models/
│   │   ├── User.ts           # GitHub profile + gitScore + metrics
│   │   ├── Company.ts        # Company profile + open roles
│   │   ├── CodingTest.ts     # Test questions with test cases
│   │   ├── TestResult.ts     # User submissions + scores
│   │   └── Application.ts    # Job application records
│   ├── controllers/          # Request handlers (one file per resource)
│   ├── routes/               # Express routers (one file per resource)
│   ├── services/
│   │   ├── github.service.ts # GitHub OAuth + API helpers + mock metrics
│   │   └── score.service.ts  # computeGitScore() + deriveLanguages()
│   ├── middleware/
│   │   └── auth.ts           # JWT verify middleware + generateToken()
│   ├── types/
│   │   └── index.ts          # Shared interfaces (ScoreMetrics, TopRepo, etc.)
│   └── seed.ts               # Seeds 12 companies + 10 coding tests
├── client/                   # Next.js frontend (skeleton only)
├── server/                   # Unused — artifact of folder structure revamp
├── docker-compose.yml        # MongoDB service on port 27017
├── .env.example              # Required env vars
├── tsconfig.json
└── package.json
```

---

## Environment Variables

Copy `.env.example` to `.env` and fill in real values:

```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/gitscore
JWT_SECRET=your-jwt-secret-here
GITHUB_CLIENT_ID=your-github-client-id
GITHUB_CLIENT_SECRET=your-github-client-secret
CLIENT_URL=http://localhost:3000
```

GitHub OAuth app must have callback URL pointing to the client.

---

## Dev Commands

```bash
# Start MongoDB
docker compose up -d

# Install dependencies
npm install

# Run backend in watch mode
npm run dev          # tsx watch index.ts — runs on :5000

# Seed the database (companies + coding tests)
npm run seed

# Build for production
npm run build        # tsc → dist/
npm start            # node dist/index.js
```

---

## API Routes

All routes are prefixed with `/api`.

### Auth (`/api/auth`)
| Method | Path       | Auth | Description                              |
|--------|------------|------|------------------------------------------|
| POST   | `/github`  | No   | Exchange GitHub OAuth code for JWT       |
| GET    | `/me`      | Yes  | Get current authenticated user           |

### Users (`/api/users`)
| Method | Path              | Auth | Description                    |
|--------|-------------------|------|--------------------------------|
| GET    | `/leaderboard`    | No   | Top 50 users by gitScore       |
| GET    | `/:username`      | No   | Public profile (email excluded)|

### Score (`/api/score`)
| Method | Path         | Auth | Description                              |
|--------|--------------|------|------------------------------------------|
| POST   | `/calculate` | Yes  | Trigger score recalculation for self     |

### Companies (`/api/companies`)
| Method | Path   | Auth | Description                                        |
|--------|--------|------|----------------------------------------------------|
| GET    | `/`    | No   | List companies — query: `industry`, `size`, `tech`, `page`, `limit` |
| GET    | `/:id` | No   | Single company by MongoDB ObjectId                 |

### Tests (`/api/tests`)
| Method | Path            | Auth | Description                                     |
|--------|-----------------|------|-------------------------------------------------|
| GET    | `/`             | No   | List tests — query: `category`, `difficulty`   |
| GET    | `/results/me`   | Yes  | My submitted test results                       |
| GET    | `/:id`          | No   | Single test (hidden test cases sanitized)       |
| POST   | `/:id/submit`   | Yes  | Submit solution `{code, timeSpent}`             |

### Applications (`/api/applications`)
| Method | Path  | Auth | Description                                   |
|--------|-------|------|-----------------------------------------------|
| POST   | `/`   | Yes  | Apply for a role `{companyId, roleTitle, coverNote}` |
| GET    | `/me` | Yes  | My applications (populated with company info) |

### Health
| Method | Path      | Description        |
|--------|-----------|--------------------|
| GET    | `/health` | Server health check|

---

## Data Models

### User
- `githubId`, `username`, `displayName`, `avatarUrl`, `bio`, `email`
- `gitScore: number` — 0–100 computed score
- `languages: string[]` — derived from repos
- `topRepos: TopRepo[]` — name, stars, language, description
- `metrics: ScoreMetrics` — totalCommits, totalPRs, codeReviews, ossContributions, repoCount
- `githubToken` — stored but excluded from default selects; used for re-scoring

### Company
- `name`, `logo`, `description`, `industry`, `website`
- `size: "startup"|"small"|"medium"|"large"|"enterprise"`
- `techStack: string[]`
- `openRoles: [{title, level, location}]`

### CodingTest
- `title`, `description`, `category`, `difficulty: "easy"|"medium"|"hard"`
- `timeLimit: number` (minutes)
- `starterCode: string`
- `testCases: [{input, expectedOutput, hidden}]`

### TestResult
- `userId`, `testId`, `code`, `score`, `passed`, `total`, `timeSpent`, `completedAt`

### Application
- `userId`, `companyId`, `roleTitle`, `coverNote`
- `status: "pending"|"reviewed"|"interview"|"rejected"|"accepted"`

---

## Scoring Formula

`computeGitScore(metrics)` in `src/services/score.service.ts`:

```
raw = commits×0.02 + PRs×0.05 + codeReviews×0.08 + ossContribs×0.15 + repoCount×0.30
gitScore = min(100, round(raw))
```

Weights are Phase 1 defaults, to be tuned with real data in Phase 3.

---

## Known TODOs / Phases

- **Phase 2 (scoring):** Replace `deriveMockMetrics()` in `score.controller.ts` with real GitHub Events API analysis using the stored `githubToken`.
- **Phase 2 (tests):** Replace random pass/fail in `test.controller.ts:submitSolution` with a real sandboxed code execution engine.
- **Phase 3:** Tune scoring formula weights with real user data.
- **Frontend:** `client/` is a Next.js skeleton — all UI work is pending.
- **`server/` directory:** Contains only `node_modules` — likely an artifact of the folder structure revamp; can be cleaned up.

---

## Key Conventions

- Controllers are async but do **not** use a global error handler — errors are caught per-handler or bubble up (Express default). Add a global error middleware before shipping production.
- `authMiddleware` attaches `req.userId: string` (the MongoDB `_id`).
- `githubToken` is excluded from all queries by default (`select: false`) — must be explicitly selected with `.select("+githubToken")`.
- Pagination on `/api/companies`: capped at 50 per page, defaults to 20.
- Hidden test cases have `expectedOutput` replaced with `"hidden"` before being sent to clients.
- Duplicate application check: `(userId, companyId, roleTitle)` must be unique — returns 409 on conflict.
