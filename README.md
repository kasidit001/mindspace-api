# mindspace-api

Express + Sequelize API (Bun runtime) backed by Postgres + pgvector.

## Getting started

```bash
bun install
cp .env.example .env     # then fill in the values
bun run db:up            # docker compose up -d  (Postgres + pgvector on localhost:5434)
bun run migrate          # apply pending migrations
bun run seed             # seed courses/lessons (embedding needs OPENAI_API_KEY)
bun run dev              # API with hot reload on http://localhost:8080
```

## Scripts

| Command | What it does |
| --- | --- |
| `bun run dev` | Start the API with hot reload |
| `bun run db:up` | Start Postgres + pgvector (`docker compose up -d`) |
| `bun run db:down` | Stop and remove the database container (data volume is kept) |
| `bun run db:logs` | Follow the Postgres logs |
| `bun run migrate` | Apply pending migrations |
| `bun run migrate:status` | List applied/pending migrations |
| `bun run migrate:undo` | Roll back the latest migration |
| `bun run migrate:generate -- <name>` | Scaffold a new migration |
| `bun run seed` | Seed courses/lessons and embed them |

See `CLAUDE.md` for architecture and `CONTRIBUTING.md` for the git workflow.
