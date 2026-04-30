<p align="center">
  <img src="public/logo.svg" alt="AI Prompt Manager" width="80" height="80" />
</p>

<h1 align="center">AI Prompt Manager</h1>

<p align="center">
  <strong>Open-source AI prompt management and engineering platform — version, organize, share, and iterate on your prompts.</strong>
</p>

<p align="center">
  Created by <a href="https://www.enterprisedna.co"><strong>Enterprise DNA</strong></a> -- a leading data and AI education company.
</p>

<p align="center">
  <a href="#what-is-ai-prompt-manager">What is it?</a> &bull;
  <a href="#built-with-ai">Built with AI</a> &bull;
  <a href="#features">Features</a> &bull;
  <a href="#tech-stack">Tech Stack</a> &bull;
  <a href="#quick-start">Quick Start</a> &bull;
  <a href="#self-hosting">Self-Hosting</a> &bull;
  <a href="#architecture">Architecture</a> &bull;
  <a href="#developing-with-ai-tools">Dev with AI</a> &bull;
  <a href="#contributing">Contributing</a> &bull;
  <a href="#license">License</a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Vite-5-646cff?style=flat-square" alt="Vite 5" />
  <img src="https://img.shields.io/badge/React-18-61dafb?style=flat-square" alt="React 18" />
  <img src="https://img.shields.io/badge/Supabase-PostgreSQL-3ecf8e?style=flat-square" alt="Supabase" />
  <img src="https://img.shields.io/badge/Tailwind-3-38bdf8?style=flat-square" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/OpenRouter-LLM%20gateway-7c3aed?style=flat-square" alt="OpenRouter" />
  <img src="https://img.shields.io/badge/License-MIT-yellow?style=flat-square" alt="MIT License" />
</p>

---

## What is AI Prompt Manager?

AI Prompt Manager is a modern, open-source platform for the people who actually live in their prompts. You write a prompt, version it, organize it into groups, fork it, share it publicly, chain it together with other prompts, and run it through any LLM you like via OpenRouter -- all from one app.

Think **a Git-style versioning workflow plus a community library plus a simple LLM playground, MIT-licensed and self-hostable.**

### Why another prompt manager?

Most prompt tools are either notes apps in disguise or locked to one model vendor. This platform is different:

- **Real version history** -- Every edit creates an immutable snapshot. Compare versions, roll back, see who changed what
- **Templates and a community feed** -- Mark a prompt public and it shows up in the community library; fork any public prompt into your own workspace with one click
- **Groups and folders** -- Organize hundreds of prompts without it turning into a junk drawer
- **Prompt chains** -- Sequence multiple prompts together for multi-step workflows
- **Bring-your-own LLM via OpenRouter** -- One key, every model. Requests proxy through a Supabase edge function so the key never touches the browser
- **Optional Stripe billing** -- Drop in keys and the pricing page works; leave it blank and the app runs free
- **Self-hostable** -- Bring your own Supabase project + your own OpenRouter key. Nothing leaves your infrastructure unless you want it to
- **Open source** -- MIT licensed. Fork it, extend it, ship it

---

## Built with AI

> **This entire application was built using AI-assisted development tools.** Enterprise DNA believes in the future of AI-augmented software development, and this project is a reference for what's possible. The Vite + React frontend, the Supabase schema, the edge functions, and the OpenRouter LLM proxy were all developed collaboratively with AI coding agents.

### AI Development Tools Used

| Tool | Role |
|------|------|
| **[Claude Code](https://claude.ai/claude-code)** by Anthropic | Primary development tool. Claude Code acted as the AI coding agent, building features end-to-end across the full stack. Specialist agents (defined in `AGENTS.md`) each owned a specific domain. |
| **[Cursor](https://cursor.com)** | AI-powered IDE used throughout development for code navigation, inline edits, and rapid iteration. |
| **[GitHub Copilot](https://github.com/features/copilot)** | AI pair programming assistant for code completion and pattern matching. |

Enterprise DNA is committed to demonstrating that AI tools are not just productivity boosters -- they are a new way to build software. This project serves as a reference implementation for AI-assisted full-stack development.

---

## Features

### Prompt Management
- Create, edit, and delete prompts with title, content, description, and tags
- Soft-delete with `deleted_at` so accidental deletes can be recovered
- Mark prompts as public for the community feed
- Mark prompts as templates with a category and use-count tracking

### Version Control
- Every save creates an immutable `prompt_versions` row
- Optional change description per version
- Materialized view (`prompt_version_details_mv`) for fast version-history reads
- Compare versions side-by-side in the UI

### Groups (Folders)
- Top-level containers that scope a set of prompts
- Owners can rename, reorganize, and delete groups freely

### Chains
- Ordered sequence of prompts for multi-step workflows
- `chain_prompts` join table enforces sequence order
- Re-order, add, and remove prompts in a chain without breaking sequence

### Community Sharing
- Public prompts surface in a `/community` feed
- One-click fork copies any public prompt into your workspace as a private copy with `forked_from` lineage

### Templates
- Templates are public prompts marked `is_template = true` with an optional category
- Featured templates surface on the home dashboard
- Atomic `use_count` increment via the `increment_template_usage` Postgres RPC

### Favorites
- Star any prompt (yours or community) for quick access
- One row per `(user_id, prompt_id)` pair

### LLM Execution (via OpenRouter)
- Run any saved prompt against any OpenRouter-supported model
- Requests proxy through the `openrouter-proxy` Supabase Edge Function so your API key never reaches the browser
- Pluggable: swap OpenRouter for any other provider by replacing the proxy

### Subscription Billing (optional)
- Stripe Checkout for upgrades, customer portal for managing subscriptions
- Edge functions: `create-checkout-session`, `create-portal-session`, `stripe-webhook`
- Free to disable: leave Stripe env vars blank and the pricing UI no-ops

### Authentication
- Email + password via Supabase Auth
- Email confirmation flow with resend
- Password reset flow
- Self-serve account deletion via `delete_user_account` RPC

### UI / UX
- Responsive design (mobile-friendly)
- Dark mode via `next-themes`
- shadcn/ui + Radix primitives throughout
- Toast notifications via Sonner
- React Hook Form + Zod for forms

---

## Tech Stack

| Layer | Technology |
|---|---|
| Build tool | [Vite 5](https://vitejs.dev/) |
| Framework | [React 18](https://react.dev/) (JSX + TS) |
| UI Library | [shadcn/ui](https://ui.shadcn.com/) + [Radix UI](https://www.radix-ui.com/) |
| Styling | [Tailwind CSS 3](https://tailwindcss.com/) |
| Icons | [Lucide React](https://lucide.dev/) |
| State | [TanStack Query](https://tanstack.com/query) (server state) + React context (auth) |
| Forms | [React Hook Form](https://react-hook-form.com/) + [Zod](https://zod.dev/) |
| Routing | [React Router 6](https://reactrouter.com/) |
| Database | [Supabase](https://supabase.com/) (PostgreSQL + Row Level Security) |
| Auth | Supabase Auth (email/password) |
| Edge Functions | Supabase Edge Functions (Deno) for LLM proxy and Stripe |
| LLM Gateway | [OpenRouter](https://openrouter.ai/) |
| Billing (optional) | [Stripe](https://stripe.com/) |
| Deployment | [Netlify](https://netlify.com/) (frontend) + Supabase (backend) |

---

## Quick Start

### Prerequisites
- **Node.js 20+** and npm
- A **[Supabase](https://supabase.com/)** account (free tier works)
- An **[OpenRouter](https://openrouter.ai/)** API key for the LLM execution feature
- (Optional) **[Stripe](https://stripe.com/)** account if you want subscription billing

### Step 1: Clone and Install

```bash
git clone https://github.com/Enterprise-DNA-OS/ai-prompt-manager.git
cd ai-prompt-manager
npm install
```

### Step 2: Create Your Supabase Project

1. Sign in at [supabase.com](https://supabase.com/) and click **New Project**
2. Wait for the project to provision (~2 minutes)
3. From **Settings → API**, copy:
   - **Project URL** -> `VITE_SUPABASE_URL`
   - **anon / public key** -> `VITE_SUPABASE_ANON_KEY`
   - **service_role key** -> Set as a Supabase secret later (never put it in `.env.local`)
4. Note your project ref (the subdomain part of the URL, e.g. `abcdefghij`) -> `SUPABASE_PROJECT_REF`

### Step 3: Configure Environment Variables

```bash
cp .env.example .env.local
```

Edit `.env.local` with your credentials. At a minimum you need:

```bash
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_PROJECT_REF=your-project-ref
```

See `.env.example` for the full list of optional variables (Stripe, etc.).

### Step 4: Apply Database Schema

Install the Supabase CLI and link your project:

```bash
npm install -g supabase
npx supabase login
npx supabase link --project-ref $SUPABASE_PROJECT_REF
```

Push the migration:

```bash
npx supabase db push
```

This creates the `prompts`, `prompt_versions`, `groups`, `chains`, `chain_prompts`, `favorites`, `subscriptions` tables, the `prompt_version_details_mv` materialized view, the `increment_template_usage` and `delete_user_account` RPCs, and the Row Level Security policies.

### Step 5: Deploy Edge Functions

```bash
npx supabase functions deploy openrouter-proxy
npx supabase functions deploy create-checkout
npx supabase functions deploy create-checkout-session
npx supabase functions deploy create-portal-session
npx supabase functions deploy stripe-webhook
```

Stripe-related functions only matter if you're enabling billing — you can skip them otherwise.

### Step 6: Set Edge Function Secrets

Edge functions read secrets via `supabase secrets set`, never `.env.local`:

```bash
# OpenRouter (required for LLM execution)
npx supabase secrets set OPENROUTER_API_KEY=sk-or-your-openrouter-key

# Stripe (optional — only if you enabled billing)
npx supabase secrets set STRIPE_SECRET_KEY=sk_test_...
npx supabase secrets set STRIPE_WEBHOOK_SECRET=whsec_...
```

### Step 7: Run Locally

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173), sign up for a local account, and create your first prompt.

---

## Self-Hosting

### Netlify (recommended)

1. Push the repo to your own GitHub
2. Import it in Netlify
3. Add every variable from `.env.example` in **Site settings → Build & deploy → Environment**
4. Deploy

The repo includes a `netlify.toml` and `_redirects` file for SPA routing.

### Vercel / Any Static Host

`npm run build` outputs a static `dist/` folder. Drop it on Vercel, Cloudflare Pages, S3 + CloudFront, or any static host. Configure your `VITE_*` env vars at build time.

### Self-Hosted Supabase

The schema and edge functions work identically against a self-hosted Supabase. Point `VITE_SUPABASE_URL` at your self-hosted instance and apply the migration the same way.

### Production Deployment Checklist

1. **Update environment variables** -- Set every `.env.example` variable in your hosting platform
2. **Apply the migration** -- `npx supabase db push` against your production project
3. **Deploy edge functions** -- `npx supabase functions deploy`
4. **Set edge function secrets** -- `OPENROUTER_API_KEY` plus optionally Stripe keys
5. **Supabase Auth redirect URLs** -- Add your production domain under Supabase Auth settings
6. **Stripe webhook endpoint** (if billing) -- Point Stripe at `https://your-project.supabase.co/functions/v1/stripe-webhook`
7. **Enable HTTPS** -- Required for Supabase Auth
8. **Rotate secrets** -- Especially the OpenRouter key if you've ever copy-pasted it anywhere

---

## Architecture

### Project Structure

```
src/
  App.jsx                  Top-level routes + AuthProvider
  main.jsx                 Vite entrypoint
  nav-items.jsx            Sidebar / nav config
  contexts/
    AuthContext.jsx        Supabase auth subscription + user state
  lib/
    supabase.ts            Browser Supabase client (env-driven)
    auth-guard.ts          getAuthenticatedUser helper for services
    react-query.ts         Shared TanStack Query client
    features-data.ts       Static landing-page content
    techniques-data.ts     Prompt-engineering technique catalog
    utils.ts               Tailwind cn() helper
  services/
    prompts.ts             Prompt CRUD + versioning
    groups.ts              Group/folder CRUD
    chains.ts              Chain CRUD + chain_prompts ordering
    favorites.ts           Toggle / list favorites
    community.ts           Community feed + fork
    templates.js           Template list + featured + usage increment
    diagnostics.js         Runtime DB/auth health checks
  hooks/
    auth/                  Auth-related hooks
    billing/               Subscription limits / pricing helpers
    chains/                Chain-related hooks
    common/                Shared UI hooks
    community/             Community feed hooks
    groups/                Group-related hooks
    prompts/               Prompt CRUD hooks
    techniques/            Technique catalog hooks
    templates/             Template hooks
    useOpenRouter.ts       Calls openrouter-proxy edge function
  components/
    ui/                    shadcn/ui primitives
    account/               Profile, password, danger-zone, billing
    common/                ErrorBoundary, loaders, headers
    community/             Community feed list, featured templates
    dashboard/             Authenticated dashboard pages
    folder/                Group/folder UI
    forms/                 Form builders
    groups/                Group list + detail
    home/                  Landing page sections
    layouts/               App shell, sidebars
    modals/                Modal primitives
    navigation/            Header, sidebar, user nav
    prompt/                Prompt detail, editor, version history
    techniques/            Technique catalog UI
    templates/             Template UI
  pages/
    home/                  Landing page
    auth/                  SignIn / Register / Reset / Success
    app/                   App shell after login
    dashboard/             Default authenticated landing
    account/               Account settings
    prompts/               Prompt detail
    groups/                Groups list and detail
    chains/                Chain editor and viewer
    community/             Community feed
    templates/             Template gallery
    payments/              Stripe success page
    landing/               Marketing-style sub-pages (pricing, etc.)
supabase/
  config.toml              Edge function configuration
  migrations/
    20260430000000_initial_schema.sql
  functions/
    _shared/
      stripe.ts            Shared Stripe client for edge functions
    openrouter-proxy/      LLM gateway (Deno)
    create-checkout/       Stripe checkout (legacy alias)
    create-checkout-session/ Stripe checkout
    create-portal-session/ Stripe customer portal
    stripe-webhook/        Stripe webhook -> subscriptions table
```

### Request Flow

```
User edits a prompt in the UI
  -> services/prompts.ts -> updatePrompt()
    -> Supabase: insert into prompt_versions (snapshot of old)
    -> Supabase: update prompts row with new content
      -> RLS verifies user_id = auth.uid()
    -> TanStack Query invalidates ['prompts']
    -> UI re-renders
```

### LLM Execution Flow

```
User clicks "Run prompt"
  -> hooks/useOpenRouter.ts -> supabase.functions.invoke('openrouter-proxy')
    -> Edge function reads OPENROUTER_API_KEY from Deno.env
    -> Forwards request to https://openrouter.ai/api/v1/chat/completions
  <- Streamed model response
  -> Rendered in the UI
```

The OpenRouter API key never reaches the browser — it lives only in the edge function's secret store.

### Stripe Billing Flow (optional)

```
User clicks "Upgrade"
  -> hooks/billing/* -> supabase.functions.invoke('create-checkout-session')
    -> Edge function calls Stripe API, returns hosted-checkout URL
  -> Browser navigates to Stripe Checkout
  -> User completes payment
  -> Stripe -> POST -> stripe-webhook edge function
    -> Service-role client upserts into public.subscriptions (bypasses RLS)
  -> Frontend reads own subscription status via RLS-protected select
```

### Database Schema

The migration creates the following core tables (full SQL with policies in `supabase/migrations/20260430000000_initial_schema.sql`):

- **`prompts`** -- Core prompt rows with `user_id`, `group_id`, `is_public`, `is_template`, `template_category`, `forked_from`, `deleted_at`
- **`prompt_versions`** -- Immutable version history; `(prompt_id, version_number)` is unique
- **`prompt_version_details_mv`** -- Materialized view for fast version-history reads
- **`groups`** -- Folders / containers, `created_by` references `auth.users`
- **`chains`** -- Multi-step workflows owned by a user
- **`chain_prompts`** -- Ordered join table; `(chain_id, sequence_order)` is unique
- **`favorites`** -- User ⇄ prompt many-to-many
- **`subscriptions`** -- Stripe subscription state, written by `stripe-webhook` (service role)

Row Level Security is enabled on every user-facing table. Public reads are gated by `is_public = true AND deleted_at IS NULL`.

Two RPCs:

- **`increment_template_usage(template_id uuid)`** -- atomic counter bump, callable by authenticated users
- **`delete_user_account()`** -- self-serve account wipe; a service-role job is expected to follow up by hard-deleting the `auth.users` row

### Edge Functions

| Function | Purpose |
|---|---|
| `openrouter-proxy` | Forwards chat-completion requests to OpenRouter; protects the API key |
| `create-checkout-session` | Creates a Stripe Checkout session for subscription upgrades |
| `create-checkout` | Legacy alias for `create-checkout-session` |
| `create-portal-session` | Creates a Stripe Customer Portal link |
| `stripe-webhook` | Receives Stripe subscription events; upserts `subscriptions` |

---

## Developing with AI Tools

This project is designed to work well with AI development tools. Two files make this explicit:

- **`CLAUDE.md`** -- Project-wide instructions, conventions, and architecture overview. Claude Code reads this automatically.
- **`AGENTS.md`** -- Defines specialist agents with clear ownership boundaries.

### Using Claude Code

Open the project folder in Claude Code. The agent will pick up `CLAUDE.md` and `AGENTS.md` automatically and follow the conventions.

### Using Cursor

Open the project in Cursor. The `CLAUDE.md` file serves as context for Cursor's AI features. Use inline edit (Cmd+K) for quick changes and the chat panel for larger refactors.

### Using GitHub Copilot

Copilot picks up patterns from the existing codebase (Supabase client usage, service modules, Tailwind conventions). The consistent conventions in `CLAUDE.md` make Copilot suggestions more accurate.

### Contributing with AI Tools

We encourage contributors to use AI tools. If you submit a PR:

1. Mention which AI tools you used -- we see it as a positive
2. Follow the conventions in `CLAUDE.md`
3. Use the specialist agent boundaries in `AGENTS.md`
4. Run `npm run lint`, `npm run typecheck`, and `npm run build` before submitting

---

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for detailed guidelines.

**TL;DR:**

1. Fork the repo
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Make your changes (AI tools welcome)
4. Run `npm run lint && npm run typecheck && npm run build` to verify
5. Commit with a descriptive message
6. Push to your fork and open a PR

---

## License

[MIT](LICENSE) -- use it however you want.

---

## Acknowledgments

- Built with [Claude Code](https://claude.ai/claude-code) by Anthropic
- Developed in [Cursor](https://cursor.com) -- the AI-powered IDE
- AI pair programming by [GitHub Copilot](https://github.com/features/copilot)
- LLM access via [OpenRouter](https://openrouter.ai/) -- one API, every model
- Database, auth, and edge functions by [Supabase](https://supabase.com)
- UI components from [shadcn/ui](https://ui.shadcn.com/) and [Radix UI](https://www.radix-ui.com/)
- Subscription billing via [Stripe](https://stripe.com/) (optional)
- Formerly released internally as **Prompt Array** by Omni Intelligence

---

<p align="center">
  Built with pride by <a href="https://www.enterprisedna.co"><strong>Enterprise DNA</strong></a>
  <br />
  Powered by AI-assisted development with Claude Code, Cursor, and GitHub Copilot
</p>
