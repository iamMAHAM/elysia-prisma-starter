# elysia-prisma-starter

A modern and performant backend template using **Elysia** and **Bun**.

## Tech Stack

| Technology | Description |
|------------|-------------|
| [Bun](https://bun.sh) | Ultra-fast JavaScript runtime |
| [Elysia](https://elysiajs.com) | Ergonomic web framework for Bun |
| [Prisma](https://prisma.io) | Modern ORM with PostgreSQL |
| [Prismabox](https://github.com/m1212e/prismabox) | Typebox schema generation from Prisma |
| [Better Auth](https://www.better-auth.com) | Full-featured authentication (sessions, OAuth) |
| [OpenAPI](https://swagger.io/specification/) | Automatic API documentation |
| [Biome](https://biomejs.dev) | Fast linting and formatting |

## Prerequisites

- [Bun](https://bun.sh)
- PostgreSQL

## Installation

```bash
# Clone the repo
git clone <repo-url>
cd elysia-prisma-starter

# Install dependencies
bun install

# Configure the database
cp .env.example .env
# Edit .env with your DATABASE_URL

# Apply migrations
bunx prisma migrate dev

# Generate Prisma client
bunx prisma generate
```

## Development

```bash
# Start the development server
bun run dev

# Linting
bun run lint

# Formatting
bun run format
```

Server runs on http://localhost:3000

## API Documentation

OpenAPI documentation is available at `/openapi` once the server is running.

## Project Structure

```
src/
├── generated/        # Generated code (Prisma, Prismabox)
├── lib/              # Utilities (auth, prisma client)
├── modules/          # Business modules (user, etc.)
├── plugin/           # Elysia plugins (auth, openapi)
└── index.ts          # Entry point
```

## License

MIT
