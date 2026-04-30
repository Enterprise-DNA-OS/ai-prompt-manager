# Agent Coordination Protocol

This file defines the specialist agent architecture for AI Prompt Manager. Each agent owns a specific domain of the codebase. When using AI tools like Claude Code, invoke the right agent for the task at hand.

## Agent Roster

| Agent | Domain | Key Files |
|---|---|---|
| `database-schema` | Supabase schema, RLS policies, migrations, RPC functions, types | `supabase/migrations/`, `supabase/config.toml`, `src/types/` |
| `auth-security` | Auth flows, session context, protected routes, account lifecycle | `src/contexts/AuthContext.jsx`, `src/lib/auth-guard.ts`, `src/pages/auth/`, `src/components/account/PasswordSection.jsx`, `src/components/account/DangerZoneSection.jsx`, `src/lib/supabase.ts` |
| `prompt-management` | Prompt CRUD, versioning, templates, favorites, groups, chains | `src/services/prompts.ts`, `src/services/groups.ts`, `src/services/chains.ts`, `src/services/favorites.ts`, `src/services/templates.js`, `src/hooks/prompts/`, `src/hooks/groups/`, `src/hooks/chains/`, `src/hooks/templates/`, `src/components/prompt/`, `src/components/groups/`, `src/components/templates/`, `src/components/folder/` |
| `ai-providers` | OpenRouter proxy edge function, LLM execution hooks | `supabase/functions/openrouter-proxy/`, `src/hooks/useOpenRouter.ts` |
| `subscription-billing` | Stripe checkout, customer portal, webhook, billing UI | `supabase/functions/create-checkout/`, `supabase/functions/create-checkout-session/`, `supabase/functions/create-portal-session/`, `supabase/functions/stripe-webhook/`, `supabase/functions/_shared/stripe.ts`, `src/components/account/BillingSection.jsx`, `src/hooks/billing/`, `src/pages/payments/`, `src/pages/landing/Pricing*.jsx` |
| `community-sharing` | Public prompt feed, fork, featured templates UI | `src/services/community.ts`, `src/hooks/community/`, `src/components/community/`, `src/pages/community/`, `src/pages/templates/` |
| `api-backend` | Service-module conventions, auth-guard, edge function shared code | `src/lib/auth-guard.ts`, `src/services/diagnostics.js`, `src/lib/react-query.ts`, `supabase/functions/_shared/` |
| `frontend-ui` | Layouts, navigation, landing page, dashboard, common UI primitives | `src/App.jsx`, `src/main.jsx`, `src/nav-items.jsx`, `src/index.css`, `src/components/ui/`, `src/components/common/`, `src/components/home/`, `src/components/dashboard/`, `src/components/layouts/`, `src/components/navigation/`, `src/components/modals/`, `src/components/forms/`, `src/components/techniques/`, `src/pages/home/`, `src/pages/dashboard/`, `src/pages/app/`, `src/pages/landing/` (non-pricing), `tailwind.config.js` |

## Ownership Boundaries

Each agent **owns** a set of files (exclusive write) and **reads** other files for context. When crossing boundaries, coordinate through the shared contract points below.

### Owned vs Read-Only

| Agent | Owns | Read-Only |
|---|---|---|
| `database-schema` | `supabase/migrations/`, `supabase/config.toml`, `src/types/` | All service modules (to verify schema usage) |
| `auth-security` | `src/contexts/AuthContext.jsx`, `src/lib/auth-guard.ts`, `src/pages/auth/`, `src/components/account/{Password,DangerZone}Section.jsx` | `src/lib/supabase.ts`, `supabase/migrations/` |
| `prompt-management` | Prompt/group/chain/favorite/template service modules, hooks, components | `src/lib/auth-guard.ts`, migrations |
| `ai-providers` | `supabase/functions/openrouter-proxy/`, `src/hooks/useOpenRouter.ts` | `src/lib/supabase.ts`, `_shared/` edge code |
| `subscription-billing` | All Stripe edge functions, `_shared/stripe.ts`, `src/components/account/BillingSection.jsx`, `src/hooks/billing/`, payments pages, pricing pages | `supabase/migrations/` (subscriptions table) |
| `community-sharing` | `src/services/community.ts`, community/templates hooks + components + pages | `src/services/prompts.ts` (depends on Prompt type) |
| `api-backend` | `src/lib/auth-guard.ts`, `src/lib/react-query.ts`, `supabase/functions/_shared/` | All service modules (provides patterns) |
| `frontend-ui` | App shell, routing, navigation, landing page, dashboard, common UI, shadcn primitives, Tailwind config | All hooks (consumes them), all service types |

### Shared Contract Points

Changes to these files require coordination across multiple agents:

- **`src/lib/supabase.ts`** -- Browser Supabase client. Used by every service module.
- **`src/lib/auth-guard.ts`** -- `getAuthenticatedUser()` helper used by every service module that writes data.
- **`src/lib/react-query.ts`** -- Shared TanStack Query client. Cache keys are part of the contract — coordinate cache-key naming across hooks.
- **`src/contexts/AuthContext.jsx`** -- Auth provider. New auth-related state (org membership, role) goes here.
- **`src/App.jsx`** -- Top-level routes. New top-level pages get added here.
- **`src/nav-items.jsx`** -- Sidebar nav config. Add an entry when shipping a new authenticated section.
- **`package.json`** -- Dependencies shared across everything.
- **`supabase/migrations/`** -- The schema is the contract between every domain.

## Feature Implementation Checklist

When adding a new feature, work through these domains in order:

1. **`database-schema`** -- If the feature needs a new table, column, or RPC, add a migration first
2. **`api-backend`** -- If the feature needs a new edge function, scaffold it with the shared patterns
3. **`prompt-management`** / **`community-sharing`** / **`subscription-billing`** / **`auth-security`** -- Add the service module function and the hook
4. **`ai-providers`** -- If the feature calls an LLM, route it through `openrouter-proxy`
5. **`frontend-ui`** -- Build the UI: page under `src/pages/`, components under `src/components/`, route entry in `src/App.jsx`, nav entry in `src/nav-items.jsx`

## Coordination Patterns

### Adding a New Prompt Capability (e.g. duplicate prompt)

1. `prompt-management` adds `duplicatePrompt` to `src/services/prompts.ts`
2. `prompt-management` adds `useDuplicatePrompt` hook in `src/hooks/prompts/`
3. `frontend-ui` adds the duplicate button to `src/components/prompt/PromptActions.jsx` (or wherever the action menu lives)

### Adding a New LLM Provider Option

1. `ai-providers` extends `supabase/functions/openrouter-proxy/index.ts` to accept the new model identifier (OpenRouter is the gateway, so most "new providers" just mean exposing more model IDs)
2. `ai-providers` updates the model picker in `src/hooks/useOpenRouter.ts`
3. `frontend-ui` adds the model option to whatever model-picker component exists in the prompt detail UI

### Adding a New Billing Plan

1. `database-schema` doesn't need to change unless plan state schema is changing
2. `subscription-billing` adds the new `STRIPE_PRICE_ID` to `.env.example`
3. `subscription-billing` updates the pricing page UI in `src/pages/landing/`
4. `subscription-billing` updates `src/hooks/billing/` if plan-aware features need new gating

### Adding a New Authenticated Page

1. `frontend-ui` creates `src/pages/<area>/<Page>.jsx`
2. `frontend-ui` adds the route under `<Route path="/app">` in `src/App.jsx`
3. `frontend-ui` adds a sidebar entry in `src/nav-items.jsx`
4. If the new page needs new data, coordinate with the relevant domain agent for the service + hook

### Schema Changes

1. `database-schema` writes the migration as `supabase/migrations/<timestamp>_<description>.sql`
2. `database-schema` runs `npm run db:push` against the dev project to apply
3. `database-schema` runs `npm run db:types:remote` to regenerate `src/types/database.types.ts`
4. Domain agent updates the relevant service module to use the new shape

## Communication Pattern

Agents don't talk directly. They communicate through:

- **Database schema** -- the shared contract in `supabase/migrations/`
- **Service module signatures** -- the contract between data layer and hooks
- **Hook return shapes** -- the contract between hooks and components
- **TanStack Query cache keys** -- coordinated across hooks so invalidations work
- **TypeScript types** -- shared interfaces in `src/types/` and exported from service modules
- **This file** -- when changing ownership or adding new agents

## New Agent Definition Process

If you need a new agent domain, open an issue describing:

1. What files would the agent own?
2. What files would it read?
3. What contract points does it touch?
4. How does it coordinate with existing agents?
