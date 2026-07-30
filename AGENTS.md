<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

<!-- BEGIN:monorepo-rules -->
# ReportForge Monorepo (Turborepo + pnpm)

## Structure

```
report-generator/
├── apps/
│   ├── web/          Next.js 16 app (App Router, Server Components, Server Actions)
│   └── worker/       Worker service (report generation, scheduling, emails)
├── packages/
│   ├── ui/           Shared UI components (shadcn/ui, React)
│   ├── database/     Supabase client, DB types, helpers
│   ├── shared/       Shared types, constants, utilities
│   └── validation/   Zod schemas
├── turbo.json        Pipeline config
├── pnpm-workspace.yaml
├── tsconfig.base.json
└── package.json      Workspace root
```

## Commands

- `pnpm dev` — Run all apps in dev mode
- `pnpm build` — Build all apps/packages
- `pnpm lint` — Lint all apps
- `pnpm typecheck` — TypeScript check all
- `pnpm --filter <package> <cmd>` — Run command in specific package

## Conventions

- Package names: `@repo/{name}`
- Import workspace packages: `@repo/ui`, `@repo/database`, etc.
- `apps/web` uses `@/*` path alias pointing to `apps/web/*`
- All packages export from `src/index.ts`
- TypeScript extends `tsconfig.base.json` from root
- Feature-first architecture inside `apps/web/features/`
- No direct Supabase access from UI — always use Server Actions
<!-- END:monorepo-rules -->
