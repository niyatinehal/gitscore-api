# GitScore API — Database Schema Reference

**Database:** MongoDB (via Mongoose ODM)
**Collections:** 8 | **Auth:** JWT + GitHub OAuth (candidates) / Email-Password (companies)

---

## Overview — Entity Relationship

```
User (Candidate)
 |
 |--- 1:N --- ScoreSnapshot        (score history over time)
 |--- 1:N --- ScoringJob           (background re-scoring jobs)
 |--- 1:N --- Application ----N:1--- Company
 |--- 1:N --- TestResult  ----N:1--- CodingTest
                                      |
CompanyUser ---N:1--- Company         |
```

---

## 1. User (Candidate Profile)

> Collection: `users` | Auth: GitHub OAuth

| Field | Type | Required | Default | Unique | Notes |
|---|---|---|---|---|---|
| `_id` | ObjectId | auto | — | yes | MongoDB default |
| `githubId` | String | yes | — | yes | GitHub user ID |
| `username` | String | yes | — | yes | GitHub login handle |
| `displayName` | String | no | `""` | — | Full name from GitHub |
| `avatarUrl` | String | no | `""` | — | Profile picture URL |
| `bio` | String | no | `""` | — | GitHub bio |
| `email` | String | no | `""` | — | Email from GitHub |
| `linkedinUrl` | String | no | `""` | — | LinkedIn profile URL (stored only, no API integration in MVP) |
| `gitScore` | Number | no | `0` | — | Overall score 0–100 |
| `languages` | String[] | no | `[]` | — | Top programming languages (max 6) |
| `topRepos` | TopRepo[] | no | `[]` | — | Top 10 repos by stars (see sub-table) |
| `metrics` | Object | no | — | — | Aggregate GitHub activity (see sub-table) |
| `techStackScores` | TechStackScore[] | no | `[]` | — | Per-stack scores (see sub-table) |
| `scoreExplanation` | String | no | `""` | — | Human-readable score breakdown |
| `contributionHistory` | ContributionEntry[] | no | `[]` | — | Monthly activity for profile chart (see sub-table) |
| `lastScoredAt` | Date | no | `null` | — | When scoring last ran (used by re-scoring cron) |
| `githubToken` | String | no | — | — | GitHub access token (**select: false**, encrypted in prod) |
| `createdAt` | Date | auto | — | — | Mongoose timestamp |
| `updatedAt` | Date | auto | — | — | Mongoose timestamp |

### Sub-table: `topRepos[]`

| Field | Type | Notes |
|---|---|---|
| `name` | String | Repository name |
| `stars` | Number | Stargazer count |
| `language` | String | Primary language |
| `description` | String | Repo description |
| `url` | String | GitHub URL |
| `forks` | Number | Fork count |
| `isFork` | Boolean | Whether repo is a fork |

### Sub-table: `metrics`

| Field | Type | Default | Notes |
|---|---|---|---|
| `totalCommits` | Number | `0` | Total commit count |
| `totalPRs` | Number | `0` | Total pull requests |
| `codeReviews` | Number | `0` | PR reviews authored |
| `ossContributions` | Number | `0` | Contributions to external repos |
| `repoCount` | Number | `0` | Total owned repositories |

### Sub-table: `techStackScores[]`

| Field | Type | Required | Notes |
|---|---|---|---|
| `stack` | String | yes | Tech/language name (e.g. "React", "Python") |
| `score` | Number | yes | Stack-specific score 0–100 |
| `repoCount` | Number | no | Number of repos using this stack |

### Sub-table: `contributionHistory[]`

| Field | Type | Required | Notes |
|---|---|---|---|
| `month` | String | yes | Format: `"YYYY-MM"` (e.g. `"2026-01"`) |
| `commits` | Number | no | Commits in that month |
| `prs` | Number | no | PRs opened in that month |
| `reviews` | Number | no | Reviews in that month |

### Indexes

| Index | Type | Purpose |
|---|---|---|
| `{ githubId: 1 }` | Unique | OAuth lookup |
| `{ username: 1 }` | Unique | Profile lookup |
| `{ gitScore: -1 }` | Descending | Leaderboard sorting |
| `{ languages: 1 }` | Standard | Filter by language |
| `{ "techStackScores.stack": 1, "techStackScores.score": -1 }` | Compound | Filter/sort by stack score |
| `{ lastScoredAt: 1 }` | Standard | Find stale profiles for re-scoring |

---

## 2. CompanyUser (Recruiter Account)

> Collection: `companyusers` | Auth: Email + Password (bcrypt)

| Field | Type | Required | Default | Unique | Notes |
|---|---|---|---|---|---|
| `_id` | ObjectId | auto | — | yes | — |
| `email` | String | yes | — | yes | Lowercase, trimmed |
| `passwordHash` | String | yes | — | — | Bcrypt hash (**select: false**) |
| `companyId` | ObjectId | yes | — | — | Ref: `Company` |
| `role` | Enum | no | `"recruiter"` | — | `admin` / `recruiter` / `viewer` |
| `name` | String | yes | — | — | Display name |
| `isActive` | Boolean | no | `true` | — | Account active flag |
| `lastLoginAt` | Date | no | `null` | — | Last login timestamp |
| `createdAt` | Date | auto | — | — | — |
| `updatedAt` | Date | auto | — | — | — |

### Indexes

| Index | Type | Purpose |
|---|---|---|
| `{ email: 1 }` | Unique | Login lookup |
| `{ companyId: 1 }` | Standard | List users per company |

---

## 3. Company

> Collection: `companies`

| Field | Type | Required | Default | Unique | Notes |
|---|---|---|---|---|---|
| `_id` | ObjectId | auto | — | yes | — |
| `name` | String | yes | — | — | Company name |
| `logo` | String | no | `""` | — | Logo image URL |
| `description` | String | no | `""` | — | About the company |
| `industry` | String | yes | — | — | e.g. "Fintech", "DevTools" |
| `size` | Enum | yes | — | — | `startup` / `small` / `medium` / `large` / `enterprise` |
| `techStack` | String[] | no | `[]` | — | e.g. `["React", "Node.js", "PostgreSQL"]` |
| `openRoles` | OpenRole[] | no | `[]` | — | Active job openings (see sub-table) |
| `website` | String | no | `""` | — | Company website URL |
| `isVerified` | Boolean | no | `false` | — | Admin-verified company flag |
| `createdAt` | Date | auto | — | — | — |
| `updatedAt` | Date | auto | — | — | — |

### Sub-table: `openRoles[]`

| Field | Type | Required | Default | Notes |
|---|---|---|---|---|
| `title` | String | yes | — | Role title (e.g. "Senior Backend Engineer") |
| `level` | String | yes | — | e.g. "junior", "mid", "senior", "lead" |
| `location` | String | yes | — | e.g. "Remote", "San Francisco, CA" |
| `minScore` | Number | no | `0` | Minimum GitScore to apply |
| `requiredStacks` | String[] | no | `[]` | Required tech stacks for this role |
| `isActive` | Boolean | no | `true` | Whether the role is still open |

### Indexes

| Index | Type | Purpose |
|---|---|---|
| `{ industry: 1 }` | Standard | Filter by industry |
| `{ size: 1 }` | Standard | Filter by company size |
| `{ techStack: 1 }` | Standard | Filter by tech stack |
| `{ name: "text", description: "text" }` | Text | Full-text search |

---

## 4. Application

> Collection: `applications`

| Field | Type | Required | Default | Unique | Notes |
|---|---|---|---|---|---|
| `_id` | ObjectId | auto | — | yes | — |
| `userId` | ObjectId | yes | — | — | Ref: `User` (candidate) |
| `companyId` | ObjectId | yes | — | — | Ref: `Company` |
| `roleTitle` | String | yes | — | — | Role applied for |
| `status` | Enum | no | `"pending"` | — | `pending` / `reviewed` / `interview` / `rejected` / `accepted` |
| `coverNote` | String | no | `""` | — | Optional cover note |
| `appliedAt` | Date | no | `Date.now` | — | Application date |
| `createdAt` | Date | auto | — | — | — |
| `updatedAt` | Date | auto | — | — | — |

### Indexes

| Index | Type | Purpose |
|---|---|---|
| `{ userId, companyId, roleTitle }` | Compound Unique | Prevent duplicate applications |
| `{ companyId: 1, status: 1 }` | Compound | Company dashboard: filter by status |

---

## 5. ScoreSnapshot (Score History)

> Collection: `scoresnapshots`

| Field | Type | Required | Default | Notes |
|---|---|---|---|---|
| `_id` | ObjectId | auto | — | — |
| `userId` | ObjectId | yes | — | Ref: `User` |
| `gitScore` | Number | yes | — | Score at time of snapshot |
| `metrics` | Object | no | (all 0) | Same shape as `User.metrics` |
| `techStackScores` | Array | no | `[]` | `{ stack: String, score: Number }` |
| `calculatedAt` | Date | no | `Date.now` | When this snapshot was taken |

### Indexes

| Index | Type | Purpose |
|---|---|---|
| `{ userId: 1, calculatedAt: -1 }` | Compound | Score timeline query (newest first) |

---

## 6. ScoringJob (Background Re-scoring)

> Collection: `scoringjobs`

| Field | Type | Required | Default | Notes |
|---|---|---|---|---|
| `_id` | ObjectId | auto | — | — |
| `userId` | ObjectId | yes | — | Ref: `User` |
| `status` | Enum | no | `"pending"` | `pending` / `running` / `completed` / `failed` |
| `trigger` | Enum | yes | — | `manual` / `cron` / `oauth_connect` |
| `scoreBefore` | Number | no | `null` | Score before this job ran |
| `scoreAfter` | Number | no | `null` | Score after this job ran |
| `error` | String | no | `""` | Error message if failed |
| `startedAt` | Date | no | `null` | When processing started |
| `completedAt` | Date | no | `null` | When processing finished |
| `createdAt` | Date | auto | — | — |

### Indexes

| Index | Type | Purpose |
|---|---|---|
| `{ status: 1, createdAt: 1 }` | Compound | Job queue: pick oldest pending jobs |
| `{ userId: 1, createdAt: -1 }` | Compound | User's job history |

---

## 7. CodingTest

> Collection: `codingtests`

| Field | Type | Required | Default | Notes |
|---|---|---|---|---|
| `_id` | ObjectId | auto | — | — |
| `title` | String | yes | — | Test name |
| `description` | String | yes | — | Problem statement |
| `category` | String | yes | — | e.g. "Algorithms", "JavaScript", "System Design" |
| `difficulty` | Enum | yes | — | `easy` / `medium` / `hard` |
| `timeLimit` | Number | yes | — | Time limit in minutes |
| `starterCode` | String | no | `""` | Boilerplate code |
| `testCases` | TestCase[] | no | `[]` | See sub-table |
| `createdAt` | Date | auto | — | — |
| `updatedAt` | Date | auto | — | — |

### Sub-table: `testCases[]`

| Field | Type | Required | Default | Notes |
|---|---|---|---|---|
| `input` | String | yes | — | Test input |
| `expectedOutput` | String | yes | — | Expected output |
| `hidden` | Boolean | no | `false` | Hidden from candidates |

---

## 8. TestResult

> Collection: `testresults`

| Field | Type | Required | Default | Notes |
|---|---|---|---|---|
| `_id` | ObjectId | auto | — | — |
| `userId` | ObjectId | yes | — | Ref: `User` |
| `testId` | ObjectId | yes | — | Ref: `CodingTest` |
| `code` | String | yes | — | Submitted code |
| `score` | Number | yes | — | Percentage score |
| `passed` | Number | yes | — | Test cases passed |
| `total` | Number | yes | — | Total test cases |
| `timeSpent` | Number | yes | — | Time spent in seconds |
| `completedAt` | Date | no | `Date.now` | Submission timestamp |

---

## Quick Reference — All Collections

| # | Collection | Primary Key | Auth Via | Related To | Purpose |
|---|---|---|---|---|---|
| 1 | `users` | `githubId`, `username` | GitHub OAuth + JWT | ScoreSnapshot, ScoringJob, Application, TestResult | Candidate profiles & scores |
| 2 | `companyusers` | `email` | Email/Password + JWT | Company | Recruiter accounts |
| 3 | `companies` | `_id` | — (via CompanyUser) | CompanyUser, Application | Company profiles & roles |
| 4 | `applications` | `_id` | — | User, Company | Job applications |
| 5 | `scoresnapshots` | `_id` | — | User | Score history timeline |
| 6 | `scoringjobs` | `_id` | — | User | Background re-scoring tracking |
| 7 | `codingtests` | `_id` | — | TestResult | Coding challenges |
| 8 | `testresults` | `_id` | — | User, CodingTest | Test submissions |

---

## Scoring Formula (Phase 1)

```
Raw = (commits x 0.02) + (PRs x 0.05) + (reviews x 0.08) + (OSS x 0.15) + (repos x 0.30)
GitScore = min(100, round(Raw))
```

| Factor | Weight | Signal |
|---|---|---|
| `totalCommits` | 0.02 | Volume (diminishing returns) |
| `totalPRs` | 0.05 | Collaboration |
| `codeReviews` | 0.08 | Code quality |
| `ossContributions` | 0.15 | Community involvement |
| `repoCount` | 0.30 | Breadth of work |

> Weights will be tuned in Phase 3 with real GitHub profile data.

---

## Notes for Discussion

- **LinkedIn:** URL stored as a plain string field. Full LinkedIn API integration deferred to post-MVP due to API restrictions.
- **Re-scoring:** `lastScoredAt` on User + `ScoringJob` collection power the background refresh cron. Cadence TBD based on GitHub API rate limits.
- **RBAC:** CompanyUser `role` field (`admin`/`recruiter`/`viewer`) controls access. Admins manage company profile + team. Recruiters search candidates. Viewers read-only.
- **Duplicate prevention:** Compound unique index on Application `(userId, companyId, roleTitle)` enforced at DB level.
- **Sensitive fields:** `githubToken` and `passwordHash` use `select: false` — never returned in queries unless explicitly requested.
