# CLAUDE.md -- Project Guide for AI Tools

This file is the source of truth for AI coding tools (Claude Code, Cursor, GitHub Copilot) working on AI Prompt Manager. It captures project conventions, architecture decisions, and common patterns so AI tools produce code that fits.

## Project Overview

**AI Prompt Manager** is a Vite + React 18 + Supabase web app for managing AI prompts at scale. Users create prompts, version every edit, organize them into groups, chain them into workflows, fork community prompts, run them through any LLM via OpenRouter, and (optionally) pay for higher tiers via Stripe.

### Tech Stack

- **Build tool**: Vite 5 (NOT Next.js — there's no SSR layer)
- **Framework**: React 18 with `.jsx` for components and `.ts` for service modules / typed helpers
- **Routing**: React Router 6 (BrowserRouter, declared in `src/App.jsx`)
- **Styling**: Tailwind CSS 3 + shadcn/ui (Radix primitives) + `next-themes` for dark mode
- **State**: TanStack Query 5 (server state) + React context (auth)
- **Forms**: React Hook Form + Zod
- **Database**: Supabase (PostgreSQL + RLS + Edge Functions)
- **Auth**: Supabase Auth (email/password)
- **LLM Gateway**: OpenRouter via `openrouter-proxy` edge function
- **Billing**: Stripe (optional)
- **Deployment**: Netlify (frontend) + Supabase (backend)

### This is Vite + React, not Next.js

- There are no server components, no `app/` directory, no `route.ts` route handlers
- Pages live in `src/pages/<area>/<Page>.jsx` and are wired up in `src/App.jsx`
- All "API" work happens client-side against Supabase, OR inside Supabase Edge Functions (Deno)
- "Server-side" code only lives under `supabase/functions/`

## Agent Team Quick Reference

See [AGENTS.md](AGENTS.md) for the full agent specification. TL;DR:

| Task type | Agent |
|---|---|
| Database schema, RLS, migrations | `database-schema` |
| Auth / session / protected routes | `auth-security` |
| Prompt CRUD, versioning, templates, favorites, community feed | `prompt-management` |
| OpenRouter proxy, LLM execution helpers | `ai-providers` |
| Stripe checkout, portal, webhook | `subscription-billing` |
| Public sharing, fork, community feed UI | `community-sharing` |
| Service modules, `auth-guard`, edge function shared code | `api-backend` |
| All client UI, layouts, navigation | `frontend-ui` |

## When Tasks Span Multiple Agents

Order of operations: **Database -> Service module -> Hook -> UI component -> Edge function (if needed)**.

Example: adding a "private link sharing" feature.

1. `database-schema` adds a `prompt_share_links` table + RLS policies in a new migration
2. `prompt-management` adds `createShareLink` / `revokeShareLink` to `src/services/prompts.ts`
3. `prompt-management` exposes a hook in `src/hooks/prompts/useShareLinks.ts`
4. `frontend-ui` adds the share dialog to `src/components/prompt/`
5. `community-sharing` updates `pages/community/` if the public list needs to render shared links

## Shared Conventions

### Import Aliases

Always use `@/` which maps to `src/`. Configured in `vite.config.js`, `jsconfig.json`, and `tsconfig.json`.

```javascript
import { Button } from "@/components/ui/button";
import { supabase } from "@/lib/supabase";
import { useAuth } from "@/contexts/AuthContext";
```

Never use relative `../../../` imports.

### Supabase Client Usage

There is **one** Supabase client for the browser. It reads `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` from the env.

```typescript
import { supabase } from "@/lib/supabase";

const { data, error } = await supabase
  .from("prompts")
  .select("*")
  .eq("user_id", userId);
```

Edge functions use a separate client created from `Deno.env`. The service-role key lives ONLY in edge function secrets — never in `VITE_*` vars and never imported from `src/`.

### Auth Pattern

Auth state lives in `src/contexts/AuthContext.jsx` and is provided at the app root. Read it via `useAuth()`:

```jsx
import { useAuth } from "@/contexts/AuthContext";

function MyComponent() {
  const { user, loading, signIn, signUp, signOut } = useAuth();
  if (loading) return <Spinner />;
  if (!user) return <SignedOutView />;
  return <SignedInView />;
}
```

Service modules call `getAuthenticatedUser()` from `@/lib/auth-guard` to enforce auth before hitting the DB:

```typescript
import { getAuthenticatedUser } from "@/lib/auth-guard";

export async function createPrompt(data) {
  const user = await getAuthenticatedUser();
  // ... use user.id
}
```

Protected routes use the `<PrivateRoute>` wrapper in `src/App.jsx` which redirects to `/signin` when there's no user.

### Service Module Pattern

Service modules in `src/services/*.ts` are pure async functions. No toasts, no UI side-effects — those belong in hooks/components.

```typescript
import { supabase } from "@/lib/supabase";
import { getAuthenticatedUser } from "@/lib/auth-guard";
import { queryClient } from "@/lib/react-query";

export async function createPrompt(data) {
  const user = await getAuthenticatedUser();

  const { data: row, error } = await supabase
    .from("prompts")
    .insert({ ...data, user_id: user.id })
    .select()
    .single();

  if (error) throw error;

  queryClient.invalidateQueries({ queryKey: ["prompts"] });
  return row;
}
```

### Hook Pattern

Hooks wrap services with TanStack Query and toast feedback.

```typescript
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { createPrompt } from "@/services/prompts";

export function useCreatePrompt() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: createPrompt,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["prompts"] });
      toast.success("Prompt created");
    },
    onError: (e) => toast.error(e.message),
  });
}
```

### Edge Function Pattern

Edge functions live under `supabase/functions/<name>/index.ts` and run on Deno:

```typescript
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const SUPABASE_URL = Deno.env.get("SUPABASE_URL")!;
const SERVICE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;

const supabase = createClient(SUPABASE_URL, SERVICE_KEY, {
  auth: { autoRefreshToken: false, persistSession: false },
});

serve(async (req) => {
  try {
    const payload = await req.json();
    // ... handle payload
    return new Response(JSON.stringify({ ok: true }), {
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Edge function error:", error);
    return new Response(JSON.stringify({ error: String(error) }), { status: 500 });
  }
});
```

- Register the function in `supabase/config.toml`
- Deploy with `npx supabase functions deploy <name>`
- Set secrets via `npx supabase secrets set KEY=value` -- never in `.env.local`

### LLM Calls Go Through `openrouter-proxy`

Never call OpenRouter directly from the browser. Always go through the edge function:

```typescript
const { data, error } = await supabase.functions.invoke("openrouter-proxy", {
  body: { model: "anthropic/claude-3.5-sonnet", messages: [...] },
});
```

The OpenRouter API key lives in `Deno.env.get("OPENROUTER_API_KEY")` only.

### TypeScript Rules

- `tsconfig.json` is configured but the codebase mixes `.jsx` (components, pages) and `.ts` (services, hooks, lib)
- For new service / hook / lib code: use `.ts` and prefer typed return values
- For new components / pages: `.jsx` is fine and matches the existing convention
- Avoid `any`; use `unknown` and narrow

### File Naming

- React components: `PascalCase.jsx` (e.g. `PromptCard.jsx`) — existing convention
- Pages: `<Name>.jsx` under `src/pages/<area>/`
- Service modules: `kebab-or-singleword.ts` under `src/services/`
- Hooks: `useThing.ts` under `src/hooks/<domain>/`
- Edge functions: `kebab-case/index.ts` under `supabase/functions/`

### Styling Conventions

- **Tailwind classes only**. No inline styles. No CSS modules. (Single shared `src/index.css` for global tokens and a couple of keyframes.)
- **Responsive**: mobile-first. Base classes are mobile, add `sm:`, `md:`, `lg:` for larger screens
- **Dark mode**: ready via `next-themes`. Use Tailwind's `dark:` prefix when relevant
- **Icons**: Lucide React only. Import individual icons: `import { Loader2 } from "lucide-react";`
- **Brand accent**: `text-brand`, `bg-brand`, `text-brand-blue`, etc. See `tailwind.config.js` for the palette

### Form Pattern

```typescript
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const schema = z.object({ title: z.string().min(1, "Required") });

function PromptForm() {
  const form = useForm({ resolver: zodResolver(schema) });
  const onSubmit = (data) => { /* ... */ };
  return <form onSubmit={form.handleSubmit(onSubmit)}>...</form>;
}
```

## Environment Variables

### Vite env (`.env.local`)

- `VITE_*` variables are exposed to the browser bundle. Treat anything `VITE_` as PUBLIC.
- The `VITE_SUPABASE_ANON_KEY` is intentionally public — it's gated by RLS.
- Anything that must stay secret (Stripe secret key, OpenRouter API key, Supabase service role key) does NOT go in `.env.local`. It goes in Supabase Edge Function secrets.

```bash
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_ANON_KEY=your_anon_key   # public, gated by RLS
VITE_STRIPE_PUBLIC_KEY=pk_test_...     # optional, public
VITE_STRIPE_PRICE_ID=price_...         # optional, public
SUPABASE_PROJECT_REF=your-project-ref  # used by db:types:remote script
```

### Supabase Edge Function secrets

```bash
npx supabase secrets set OPENROUTER_API_KEY=sk-or-...
npx supabase secrets set STRIPE_SECRET_KEY=sk_test_...
npx supabase secrets set STRIPE_WEBHOOK_SECRET=whsec_...
```

`SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` are auto-injected into edge functions by Supabase — you don't set them yourself.

## Project Structure Quick Reference

```
ai-prompt-manager/
|- AGENTS.md                  # Agent specification
|- CLAUDE.md                  # This file
|- CONTRIBUTING.md            # Contributor guide
|- SECURITY.md                # Security policy
|- LICENSE                    # MIT
|- README.md                  # Public project README
|- .env.example               # Every env var documented
|- vite.config.js             # Vite config
|- tailwind.config.js
|- tsconfig.json
|- jsconfig.json              # JS path-alias hint for IDEs
|- package.json
|- public/                    # Static assets (logo, favicon, images, videos)
|- src/
|   |- App.jsx                # Top-level routes + AuthProvider
|   |- main.jsx               # Vite entrypoint
|   |- nav-items.jsx          # Sidebar / nav config
|   |- index.css              # Global Tailwind + tokens
|   |- contexts/
|   |   |- AuthContext.jsx    # Auth provider
|   |- lib/
|   |   |- supabase.ts        # Browser Supabase client
|   |   |- auth-guard.ts      # getAuthenticatedUser helper
|   |   |- react-query.ts     # Shared TanStack Query client
|   |   |- features-data.ts   # Static landing-page content
|   |   |- techniques-data.ts # Prompt-engineering technique catalog
|   |   |- utils.ts           # Tailwind cn()
|   |- services/              # Pure data-layer functions
|   |- hooks/                 # TanStack Query wrappers + UI hooks
|   |- components/            # All React components
|   |   |- ui/                # shadcn/ui primitives
|   |- pages/                 # Page-level components
|- supabase/
    |- config.toml            # Edge function config
    |- migrations/            # SQL migrations
    |- functions/             # Deno edge functions
```

## Common Tasks

### Running the App

```bash
npm install
cp .env.example .env.local   # Fill in Supabase URL + anon key
npm run dev                  # Dev server at http://localhost:5173
npm run build                # Production build to dist/
npm run lint                 # ESLint
npm run typecheck            # tsc --noEmit
```

### Adding a shadcn/ui Component

```bash
npx shadcn-ui@latest add <component-name>
```

Components land under `src/components/ui/` and are immediately importable via `@/components/ui/<component>`.

### Deploying Edge Functions

```bash
# Deploy all
npx supabase functions deploy

# Deploy one
npx supabase functions deploy openrouter-proxy
```

### Generating Database Types

```bash
npm run db:types:remote   # uses SUPABASE_PROJECT_REF env var
```

## Things Not To Do

- Do not put secret API keys in `VITE_*` variables. They would leak to the browser.
- Do not call OpenRouter directly from a client component. Always go through `openrouter-proxy`.
- Do not use the Supabase service role key from `src/`. It must only ever live in edge function secrets.
- Do not add relative `../../../` imports. Use `@/` aliases.
- Do not use `any` without a comment explaining why.
- Do not add inline styles. Use Tailwind classes.
- Do not introduce new UI libraries (Ant Design, Chakra, MUI, etc.). Stick with shadcn/ui + Radix.
- Do not commit `.env.local`, `dist/`, `node_modules/`, or `.claude/` folders. The `.gitignore` blocks these.
- Do not log raw prompt content to stdout — public prompts can be SEO-shaped, private prompts can contain customer data.

## Branding

This project is an open-source release by **Enterprise DNA**. The branding appears in:

- README header and footer
- `package.json` author field
- `LICENSE` copyright line
- `SECURITY.md` contact address

The app is MIT-licensed. Forks and derivatives are welcome and don't need to keep the branding.
