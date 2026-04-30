# Contributing to AI Prompt Manager

Thanks for your interest in contributing! This guide will help you get started.

## Development Setup

### Prerequisites

- Node.js 20+
- npm
- A [Supabase](https://supabase.com) project (free tier works)
- An [OpenRouter](https://openrouter.ai) API key (only needed if you want to test LLM execution)
- (Optional) [Stripe](https://stripe.com) test-mode keys if you're touching billing

### Getting Started

```bash
# Clone your fork
git clone https://github.com/YOUR_USERNAME/ai-prompt-manager.git
cd ai-prompt-manager

# Install dependencies
npm install

# Set up environment
cp .env.example .env.local
# Edit .env.local with your Supabase URL + anon key

# Link Supabase project
npx supabase link --project-ref YOUR_PROJECT_REF

# Push database schema
npx supabase db push

# Deploy edge functions (deploy at least openrouter-proxy)
npx supabase functions deploy openrouter-proxy

# Set edge function secrets
npx supabase secrets set OPENROUTER_API_KEY=sk-or-your-openrouter-key

# Start dev server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) and sign up for a local account.

## Project Structure

```
src/
  App.jsx                  Top-level routes + AuthProvider
  main.jsx                 Vite entrypoint
  nav-items.jsx            Sidebar / nav config
  contexts/
    AuthContext.jsx        Auth provider
  lib/
    supabase.ts            Browser Supabase client
    auth-guard.ts          getAuthenticatedUser helper
    react-query.ts         Shared TanStack Query client
  services/                Pure data-layer functions (no UI side-effects)
  hooks/                   TanStack Query wrappers + UI hooks
  components/
    ui/                    shadcn/ui primitives
    account/               Profile, password, billing, danger zone
    common/                ErrorBoundary, loaders, headers
    community/             Community feed, featured templates
    dashboard/             Authenticated dashboard
    home/                  Landing page sections
    navigation/            Header, sidebar, user nav
    prompt/                Prompt detail, editor, version history
    ...                    See AGENTS.md for full ownership map
  pages/                   Page-level components wired up by App.jsx
supabase/
  config.toml              Edge function config
  migrations/              SQL migrations
  functions/               Deno edge functions
AGENTS.md                  Agent architecture definitions
CLAUDE.md                  AI-tool-friendly project guide
```

See `CLAUDE.md` and `AGENTS.md` for detailed architecture documentation.

## Making Changes

### Before You Start

1. Check existing [issues](https://github.com/Enterprise-DNA-OS/ai-prompt-manager/issues) for the feature/bug
2. Open an issue to discuss significant changes before implementing
3. Read `CLAUDE.md` for coding conventions and patterns

### Coding Standards

- **Path alias `@/`** -- Always use `@/` (mapped to `src/`), never relative `../../../`
- **Tailwind CSS only** -- No inline styles, no CSS modules
- **Lucide React** -- The only icon library
- **shadcn/ui + Radix** -- The only UI primitive libraries; do not add Ant Design / Chakra / MUI
- **Mobile-first** -- Base styles are for mobile, add `sm:`, `md:`, `lg:` for larger screens
- **Server-only secrets** -- Anything sensitive (`OPENROUTER_API_KEY`, `STRIPE_SECRET_KEY`, `SUPABASE_SERVICE_ROLE_KEY`) must live in Supabase Edge Function secrets, never in `VITE_*` env vars

### Key Patterns to Follow

**Supabase client** -- one client, env-driven:

```typescript
import { supabase } from "@/lib/supabase";
```

The service-role key never appears in `src/`. It only exists as a Supabase Edge Function secret.

**Service module** -- pure async functions, no toasts:

```typescript
import { supabase } from "@/lib/supabase";
import { getAuthenticatedUser } from "@/lib/auth-guard";

export async function createPrompt(data) {
  const user = await getAuthenticatedUser();
  const { data: row, error } = await supabase
    .from("prompts")
    .insert({ ...data, user_id: user.id })
    .select()
    .single();
  if (error) throw error;
  return row;
}
```

**Hook** -- TanStack Query wrapper with toast feedback:

```typescript
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { createPrompt } from "@/services/prompts";

export function useCreatePrompt() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: createPrompt,
    onSuccess: () => qc.invalidateQueries({ queryKey: ["prompts"] }),
    onError: (e) => toast.error(e.message),
  });
}
```

**LLM call** -- always via the edge function:

```typescript
const { data, error } = await supabase.functions.invoke("openrouter-proxy", {
  body: { model: "anthropic/claude-3.5-sonnet", messages: [...] },
});
```

**Forms** -- React Hook Form + Zod:

```typescript
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const schema = z.object({ title: z.string().min(1) });
const form = useForm({ resolver: zodResolver(schema) });
```

**Protected routes** -- the `<PrivateRoute>` wrapper in `src/App.jsx` redirects unauthenticated users to `/signin`. New authenticated pages go inside the `/app` route block.

### Adding a New Feature

The agent boundaries in `AGENTS.md` give you the full sequence. The short version:

1. If the feature needs a new table or column, write a migration in `supabase/migrations/`
2. If the feature has data, add a service module function in `src/services/`
3. Wrap that function in a hook under `src/hooks/<domain>/`
4. Build the UI in `src/components/<domain>/` and the page in `src/pages/<domain>/`
5. Wire the route into `src/App.jsx` and the nav into `src/nav-items.jsx`

### Verification

Before submitting a PR, run:

```bash
npm run lint
npm run typecheck
npm run build
```

All three must pass.

## Pull Request Process

1. **Fork** the repo and create a feature branch
2. **Make your changes** following the coding standards above
3. **Verify** with `npm run lint && npm run typecheck && npm run build`
4. **Write a clear PR description** explaining what and why
5. **Submit** -- maintainers will review within a few days

### PR Title Convention

- `Add: prompt duplicate action`
- `Fix: version history pagination off-by-one`
- `Improve: dashboard load performance`

### What Makes a Good PR

- Focused on one thing (don't mix features with refactors)
- Includes context on why, not just what
- Doesn't break existing features
- Follows the existing code patterns
- Works on mobile

## Reporting Bugs

Open an issue with:

1. What you expected to happen
2. What actually happened
3. Steps to reproduce
4. Browser/device info
5. Screenshots if applicable

## Feature Requests

Open an issue describing:

1. The problem you're trying to solve
2. Your proposed solution
3. Alternatives you've considered

## AI-Assisted Development

AI-assisted development is welcome and encouraged. Many contributors use tools like:

- **Claude Code** -- the project includes agent definitions in `AGENTS.md` for specialized development
- **Cursor** / **Copilot** -- great for working within established patterns
- Any other AI coding tool

When submitting AI-assisted PRs, please review the generated code for correctness and ensure it follows the project's conventions.

## Code of Conduct

Be respectful. We're all here to build something great. Harassment, discrimination, and toxic behavior will not be tolerated.

## License

By contributing, you agree that your contributions will be licensed under the MIT License.
