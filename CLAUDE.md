# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
docker compose up -d        # start Postgres+pgvector (localhost:5434) — required before anything below
bun install                 # install deps
bun run dev                 # start API with hot reload (bun --watch index.ts), http://localhost:8080
bun run seed                 # seed courses/lessons from src/mindspace/seeders/*.ts, and embed them
                              # (embedding step needs OPENAI_API_KEY; skipped with a warning if unset)
bun run migrate               # apply pending migrations (src/mindspace/migrations, via
                                # src/mindspace/migrate.ts — not sequelize-cli, see
                                # src/mindspace/README.md for why)
bun run migrate:status        # list applied/pending migrations
bun run migrate:undo          # roll back the most recently applied migration
bun run migrate:generate -- <name>   # scaffold a new migration — see src/mindspace/README.md
```

No test suite exists yet (`bun test` is Bun's runner if one is added).

## Architecture

This is a plain Express API (`index.ts`), not `Bun.serve()` — despite the general Bun
guidance further down this file, this codebase already commits to Express + `pg` (via
Sequelize) throughout. Match that, don't reintroduce `Bun.serve()`/`Bun.sql` here.

**Layered flow**: every request goes `Route → Controller → UseCase → Service → Repository →
Model → Database`, strictly in that order — a layer only calls the one directly below it.

- `src/routes/*.ts` — thin. Just `Router()` + wiring a path/method (and `requireAuth` where
  needed) to a controller function. No request parsing, no business logic here.
- `src/controllers/*Controller.ts` (e.g. `AuthController.ts`) — the HTTP boundary. Parses
  `req.body`/`params`/`query`, validates the *shape* of the input (missing/wrong-typed fields
  -> `BadRequestError`), calls
  exactly one usecase, and shapes the response (`res.json`/status codes/SSE plumbing for
  chat). Business-rule validation (does this resource exist, is this email taken) does NOT
  belong here — that's the usecase's job.
- `src/usecases/<domain>/*UseCase.ts` (e.g. `AuthenticationUseCase.ts`, `SignUpUseCase.ts`,
  `AskQuestionUseCase.ts`) — orchestration and business rules (e.g. "USER role must exist",
  "email must be unique", "lesson must exist before completing it"). Calls one or more
  services, never a repository or model directly.
- `src/services/*.service.ts` — domain logic and external integrations: `auth.service.ts`
  (password hashing, session tokens — pure crypto, no DB), `embedding.service.ts` (chunking +
  OpenAI embeddings), `chat.service.ts` (retrieval-augmented completion), plus one thin
  service per domain (`course.service.ts`, `note.service.ts`, etc.) that delegates to its
  repository. Calls repositories, never touches Sequelize/raw SQL directly.
- `src/repositories/*Repository.ts` (e.g. `CourseRepository.ts`) — the only layer that
  touches Sequelize models or raw SQL. One file per aggregate (`User`, `Course`, `Lesson`,
  `Note`, `Progress`, `LessonEmbedding`, `Search`, `Stats`, `Tag`, `Role`). Returns
  already-camelCased data, hiding
  column-naming/SQL details from everything above it.
- `src/routes/index.ts` — `apiRouter`, the single place every `/api` router is mounted (`index.ts` mounts it once). Add new routers here.
- `src/middlewares/{rateLimit,error}.middleware.ts` — the global/auth rate limiters and the catch-all error handler; `index.ts` only registers them.
- `src/middlewares/auth.middleware.ts` — `requireAuth`/`optionalAuth` sit *between* route and
  controller (Express middleware, not one of the layers above), populating `req.user`.
- `src/interfaces/*.interface.ts` — shared TypeScript contracts, one file per domain
  (`auth`, `user`, `course`, `note`, `progress`, `embedding`, `chat`, `search`, `stats`).
  Not a stop in the chain — every layer above may import from here, but nothing should
  define a request/response/query-input shape inline anymore. When a repository/service/
  usecase needs a new data shape, add it to the matching `*.interface.ts` file rather than
  declaring it locally, so the type has exactly one source of truth other layers can import.

**Data layer**: Postgres + pgvector, accessed through Sequelize (via repositories only).
- Models live in `src/models/*.ts`; `src/models/index.ts` exports them all and its
  `syncModels()` (called once at startup in `index.ts`) is what actually creates/updates
  tables via `sequelize.sync()`. It also runs `ensureVectorColumn()` — raw SQL to add the
  `lesson_embeddings.embedding VECTOR(1536)` column and its HNSW index, because Sequelize 6
  has no native pgvector type — and `ensureRoles()`, which seeds the fixed `roles` rows.
- `src/mindspace/` holds a **separate** migration track (see `src/mindspace/README.md`) for
  schema changes going forward, run via `src/mindspace/migrate.ts` — a small custom runner,
  not `sequelize-cli`.
  `roles`, `users`, the `user_id` columns on `user_progress`/`notes`, and `courses.published`
  are migration-tracked (plus `menu_items`, `system_settings` and the `roles` permission columns); the rest of `courses`, plus `lessons`, `lesson_embeddings`, and the
  rest of `user_progress`/`notes`, still rely solely on `sync()` and have no migration files
  for their base schema.
- Associations: `Course.hasMany(Lesson)`, `Lesson.hasMany(LessonEmbedding)`,
  `Lesson.hasMany(Progress)`, `Lesson.hasMany(Note)` (nullable `lessonId` — a saved chat
  answer may not be tied to one lesson), `Role.hasMany(User)`, `User.hasMany(Progress)`,
  `User.hasMany(Note)`, `Course.belongsToMany(Tag, through: CourseTag)` (curated labels —
  see Tagging below). `Progress` is unique on `(userId, lessonId)`, not `lessonId` alone —
  it used to be global/single-user; see auth below for when that changed. Most models don't
  declare typed association properties (no `NonAttribute<...>` fields) — accessing e.g.
  `user.role` after an `include` works at runtime but isn't typechecked; this is a
  pre-existing gap across most models, except `Course.tags`, which is typed.

**Tagging**: `Tag` (`name`, unique `slug`) and the `CourseTag` join model (`src/models/
Tag.ts`/`CourseTag.ts`) give courses real, curated, queryable labels — distinct from
`~/utils/courseTech.ts`'s frontend-only title-regex tech guess, which exists purely for
display/filtering heuristics and isn't backed by any table. `src/services/tag.service.ts`'s
`findOrCreateByName` is idempotent (safe to call every seed run); the per-course seeders in
`src/mindspace/seeders/*.ts` don't carry tags themselves — they're assigned per course slug in
`src/mindspace/seed.ts`'s `COURSE_TAGS` map, so adding a new course means adding its tags there too.
`findAllWithLessons()` includes `tags` on every course in `GET /api/courses` automatically
(no controller/interface changes needed — same pass-through as every other included
association).

**Publishing**: `courses.published` (default `false`) gates whether a course is visible at
all — `findAllWithLessons()`/`findFeaturedWithLessonCounts()` only return published courses,
`LessonRepository.ts`'s `findByIdWithCourse()` inner-joins on `published: true` so a lesson
under a draft course 404s exactly like a lesson that doesn't exist (no separate 403 path, same
enumeration-avoidance spirit as login), and the full-text search and pgvector similarity
queries (`SearchRepository.ts`, `LessonEmbeddingRepository.ts`) both filter on it too, so a
draft never surfaces via Cmd+K or gets cited by the chat tutor. `seed.ts` defaults each
seeder's course to `published: true` — everything under `src/mindspace/seeders/*.ts` is
finished catalog content, not draft material, unless a seeder opts into `published: false`.
There's no admin UI yet to toggle this on a course created outside the seed
script; it's a data-model/gating layer only, ready for whenever that exists.

**RAG chat flow** (the core feature): `src/services/embedding.service.ts` chunks lesson
content on paragraph boundaries, embeds it via `OpenAIEmbeddings` pointed at OpenRouter, and
(through `src/repositories/LessonEmbeddingRepository.ts`) writes rows to `lesson_embeddings`
with raw SQL (`::vector` cast — again, no Sequelize pgvector type). `src/services/chat.service.ts`
embeds the question, does a cosine-distance similarity search (raw SQL, `<=>` operator, via
the same repository's `findSimilarChunks`), then asks `ChatOpenAI` to answer grounded only in
the retrieved chunks, citing lesson titles. Two entry points mirror each other:
`askQuestion()` (single JSON response) and `streamAnswer()` (async generator of token/done
events), each wrapped by a same-named usecase. `src/controllers/ChatController.ts` exposes
both through one endpoint (`POST /api/chat/ask`, `stream: true` switches to SSE) — note it
listens on `res.on("close")` rather than `req.on("close")` to detect client disconnects
correctly.

**Auth**: `src/services/auth.service.ts` — `Bun.password.hash`/`verify` (argon2id, no bcrypt
dependency) for passwords, and a minimal HMAC-SHA256 signed session token (not a full JWT —
no external JWT library) via `signToken`/`verifyToken`. `SESSION_SECRET` is required at
startup; the process throws immediately if it's unset, rather than signing with a guessable
default. `src/middlewares/auth.middleware.ts`'s `requireAuth`/`optionalAuth` populate
`req.user` (`{ id, name, email, role }`); routes needing an account
(`/api/lessons/:id/complete`, `/api/progress`, `/api/notes`) use `requireAuth` and scope
their queries by `req.user!.id`. `src/usecases/auth/{SignUpUseCase,AuthenticationUseCase}.ts` hold the
signup/login business rules (always assigns the `USER` role on signup — `SYSTEM_ADMIN` is
granted out of band, directly in the DB, never through this public endpoint; same error for
"no such user" and "wrong password" on login, to avoid an account-enumeration oracle).
`GET /api/auth/me` just echoes `req.user` — no usecase needed for that one.
`PUT /api/auth/password` (`SetPasswordUseCase`) sets or changes the caller's own password: a Google-only account (`passwordHash` null, so `req.user.hasPassword` is false) may set one without a current password; an account that has one must send `currentPassword` (403 if wrong). Admin destructive actions (`deleteUser`) re-check the actor's password, so a Google-only admin must set one first.

**Course access & admin console**: `user_course_access` (`UserCourseAccess` model, migration
`20261213070000`) assigns users to courses. A course with **no** rows is open to everyone (once
published); a course with **at least one** row is restricted to the assigned users and
`SYSTEM_ADMIN`. `src/utils/courseAccess.ts` holds the one SQL condition (`accessSql` /
`accessLiteral`) and the `Viewer` type (`viewerFrom(req.user)`); every reader of courses —
`/api/courses`, `/api/courses/featured`, `/api/lessons/:id`, `/api/lessons/:id/complete`,
`/api/drills`, `/api/search` and the pgvector retrieval behind `/api/chat/ask` — takes a
`Viewer` and applies it, so a restricted course cannot leak through search or the tutor.
Those routes use `optionalAuth` so a logged-in viewer is recognised. `SYSTEM_ADMIN` bypasses
the access rule (and sees drafts on `/api/courses` and `/api/lessons/:id`, as before; search,
chat and drills still exclude drafts).

**Permissions, roles and the admin console**: access to `/api/admin/*` is by *permission*, not
by role name. `src/utils/permissions.ts` lists the keys (`dashboard.view`, `users.manage`,
`roles.manage`, `courses.manage`, `lessons.manage`, `labs.manage`, `menus.manage`,
`settings.manage`); `SYSTEM_ADMIN` holds all of them implicitly, any other role holds the list
stored on `roles.permissions` (JSONB). Every table's `id` is an integer identity (1, 2, 3, ...) and always the first column (roles: migration `20261213100000`, everything else: `20261213110000`, which rebuilds the tables and is irreversible; take a backup first). Ids reach the API as strings in paths and queries, so controllers parse them with `src/utils/ids.ts` (`idParam`, `optionalId`, `toId`) and a malformed id is a 400. Session tokens carry the integer user id, so tokens issued before the change stop working. Roles are still addressed by `name` in the API; their id only appears in `/api/admin/roles/:id`. Keep new tables to the same shape: `id INTEGER GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY` as the first column. `roles` also has `description` and `is_system`
(`SYSTEM_ADMIN` and `USER` are system roles: no rename, delete or permission edit). `req.user`
carries `permissions` (computed once by `toAuthUser` in `utils/authUser.ts`, which login, signup,
Google sign-in and `/auth/me` all return), and `requirePermission(...keys)` (any-of) guards
each route in `src/routes/admin.ts`: `adminRouter` applies `requireAuth` once at the mount, each
route names its permission. Anti-escalation lives in `usecases/admin/access.ts`
(`assertCanGrant`): a non-`SYSTEM_ADMIN` can only grant roles/permissions they hold themselves,
can never grant `SYSTEM_ADMIN`, and cannot edit users or roles above their own power. Overview
counts are blanked to `null` for sections the caller may not see. An admin cannot change their
own role, and the last `SYSTEM_ADMIN` cannot be demoted.

Admin API (all under `/api/admin`; use cases split across `AdminUseCases.ts` (users, overview),
`AdminRoleUseCases.ts`, `AdminContentUseCases.ts` (courses, lessons, labs),
`AdminMenuUseCases.ts`, `AdminSettingsUseCases.ts`): users + `PUT users/:id/courses`; roles CRUD;
courses CRUD (create/edit/publish/delete); lessons CRUD, reorder (`PUT courses/:id/lessons/order`)
and `GET lessons?courseId=`; labs (`GET labs` lists lessons that have labs, `PUT lessons/:id/labs`
validates each lab by kind and keeps only the fields the lab runner reads); menus CRUD +
`PUT menus/order`; settings. Editing a lesson's English text re-embeds it in the background
(best effort, needs the embedding key). Deleting a course or lesson removes its embeddings,
progress and notes in one transaction.

**Menus and settings**: `menu_items` (`MenuItem`) is the app navigation, area `main` (top bar)
or `admin` (console sidebar), each item optionally gated by a permission. Built-ins are seeded at
startup by `ensureMenus()` from `utils/defaultMenus.ts` (existing rows are never overwritten) and
cannot be deleted; `admin`, `admin-overview` and `admin-menus` are *protected* (cannot be hidden
or re-pointed) so an admin cannot lock themselves out. `GET /api/menu?area=` (`optionalAuth`)
returns only what the viewer may see. `system_settings` holds the keys defined in
`utils/settings.ts` (`siteName`, `allowSignup`, `announcement`); `GET /api/settings` is public,
and `allowSignup=false` makes signup and first-time Google sign-in return 403.
`ensureRoleColumns()` adds the new `roles` columns at startup, so a deploy that restarts before
`bun run migrate` still boots; the migration is `20261213090000`.

**Search** is two independent systems, not one: `/api/search`
(`src/repositories/SearchRepository.ts`) is Postgres full-text search (`to_tsvector`/
`ts_rank`) for the Cmd+K "jump to this lesson" spotlight; the pgvector search above is only
for chat retrieval grounding.

**Errors**: `AppError` and its subclasses (`src/utils/errors.ts`) carry an intended HTTP
status + safe-to-expose message. The catch-all error middleware in `index.ts` must stay
registered last and keep its 4-arg signature (`(err, req, res, next)`) — that arity is what
Express uses to recognize an error handler. Controllers `next(err)` on failure (either an
error thrown by a usecase, or a locally-constructed `BadRequestError` for malformed input);
usecases and services throw rather than touching `res` directly.

**Config**: `src/config/env.ts` is the only file that reads `process.env` (exports `env`; every other layer imports from it, never `process.env` directly — required values are checked by the module that needs them, e.g. `auth.service.ts` throws without `SESSION_SECRET`). `src/utils/constants.ts` centralizes the OpenRouter base URL and model names
(embedding + chat) both `src/services/*` use; `OPENAI_API_KEY` is the env var name despite
routing through OpenRouter, and `WEB_ORIGIN` (default `http://localhost:3000`) is the only
origin CORS allows, matching the sibling `mindspace-web` (Nuxt) frontend that's the actual
consumer of this API.

**Security middleware** (`index.ts`, registered before every route): `helmet()` sets the
usual security headers (CSP, HSTS, `X-Content-Type-Options`, drops `X-Powered-By`, etc.) —
CSP stays default-`self` since this is a pure JSON API, no HTML to template around. Two
`express-rate-limit` instances guard against brute force/scraping: a loose global one (300
req/15min) on every route, and a tight one (10 req/15min) mounted only on
`POST /api/auth/signup` and `POST /api/auth/login` specifically, since those are the
credential-stuffing/brute-force targets. All SQL (including the raw `sequelize.query` calls
in `src/repositories/{Search,LessonEmbedding,Course,Stats}Repository.ts`) uses `:named`
replacements, never string interpolation — keep that pattern for any new raw query.

## Git workflow

See `CONTRIBUTING.md` for the full flow. Short version: branch off `develop`
(`<type>/<short-description>`, e.g. `feature/course-progress-tracking`), PR into `develop`
(`main` is releases only), Conventional Commits, squash-merge.

## Bun

Default to using Bun instead of Node.js.

- Use `bun <file>` instead of `node <file>` or `ts-node <file>`
- Use `bun test` instead of `jest` or `vitest`
- Use `bun install` instead of `npm install` or `yarn install` or `pnpm install`
- Use `bun run <script>` instead of `npm run <script>` or `yarn run <script>` or `pnpm run <script>`
- Use `bunx <package> <command>` instead of `npx <package> <command>`
- Bun automatically loads `.env`, so don't use `dotenv`.

For more information, read the Bun API docs in `node_modules/bun-types/docs/**.mdx`.
