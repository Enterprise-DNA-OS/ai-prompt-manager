# Security Policy

## Reporting a Vulnerability

If you discover a security vulnerability in AI Prompt Manager, please report it responsibly. **Do not open a public GitHub issue for security vulnerabilities.**

### How to Report

Email us at **hello@enterprisedna.co** with:

1. A description of the vulnerability
2. Steps to reproduce the issue
3. The potential impact
4. Any suggested fixes (optional)

### What to Expect

- **Acknowledgment** within 48 hours of your report
- **Status update** within 7 days with our assessment
- **Resolution timeline** communicated once we've triaged the issue
- **Credit** in the release notes (unless you prefer to remain anonymous)

### Scope

The following are in scope:

- Authentication and authorization bypasses
- Token, API key, or credential exposure in logs, responses, or error payloads
- SQL injection or other injection attacks
- Cross-site scripting (XSS) or cross-site request forgery (CSRF)
- Missing or incorrect Row Level Security on Supabase tables
- Unauthorized cross-user access to private prompts, prompt versions, groups, chains, favorites, or subscriptions
- OpenRouter API key exposure through the `openrouter-proxy` edge function (the key must never reach the browser)
- Stripe webhook signature bypass on the `stripe-webhook` edge function
- Insecure default configurations
- Prompt-injection attacks where a public prompt's content executes in a way that escalates privileges or exfiltrates data from another user (the LLM-execution feature must always run as the *current* user, with the *current* user's API key, against content the current user has loaded)

### Out of Scope

- Vulnerabilities in third-party dependencies (report these upstream)
- Issues requiring physical access to a user's device
- Social engineering attacks
- Denial of service attacks against the public OpenRouter proxy (rate limiting is a self-hoster responsibility)
- "Prompt content can contain HTML / scripts" -- prompts are stored as text and rendered through React's text-escaping. Self-hosters who change rendering to allow raw HTML do so at their own risk.

## Sensitive Data in Prompts

Because users save real prompts -- which often contain customer data, internal docs, or commercial IP -- the platform takes prompt content seriously:

- **Private by default.** New prompts are private (`is_public = false`) and only the owner can read them via RLS
- **Public means public.** Setting `is_public = true` exposes the prompt's full title + content to anyone, including unauthenticated viewers via the community feed. This is intentional, but make sure your team knows
- **Soft delete with `deleted_at`.** Deleted prompts are filtered out of public reads but still exist in the DB until manually purged
- **Forking does NOT carry visibility.** When a user forks a public prompt, the new prompt is set to `is_public = false` so accidental visibility is impossible
- **Don't leak prompts in logs.** Edge functions and service modules should not `console.log` raw prompt content -- use IDs

## Sensitive Data in LLM Calls

The `openrouter-proxy` edge function holds the OpenRouter API key and forwards user-supplied prompts. A few important properties:

- **API key never reaches the browser.** It lives in `Deno.env.get("OPENROUTER_API_KEY")` only
- **Prompts pass through OpenRouter's infrastructure.** OpenRouter's data-handling policies apply once you forward a prompt. Review them before using sensitive data
- **The proxy is unauthenticated unless you require auth.** Self-hosters should ensure the edge function checks the caller's session if your app exposes the proxy publicly
- **No automatic redaction.** Scrub PII / secrets / tokens out of prompts before saving them if you're worried about exposure

## Security Best Practices for Self-Hosters

- Never commit `.env`, `.env.local`, or any file containing secrets to version control
- The Supabase **anon key** is intentionally public and gated by RLS -- it being in your client bundle is by design
- The Supabase **service role key** must never appear in client code or `VITE_*` env vars. It only goes in Supabase Edge Function secrets
- The OpenRouter API key, Stripe secret key, and Stripe webhook secret must only live in Supabase Edge Function secrets:
  ```bash
  npx supabase secrets set OPENROUTER_API_KEY=sk-or-...
  npx supabase secrets set STRIPE_SECRET_KEY=sk_test_...
  npx supabase secrets set STRIPE_WEBHOOK_SECRET=whsec_...
  ```
- Enable Row Level Security (RLS) on every user-facing Supabase table -- the migration in this repo does this for you, but verify after any schema change
- Keep dependencies updated with `npm audit` and `npm update`
- Use HTTPS in production (required for Supabase Auth)
- Configure Supabase Auth redirect URLs to your actual domain, not wildcards
- Rate-limit the `openrouter-proxy` endpoint at your edge / CDN if you expose it publicly -- otherwise an attacker with valid creds can run up your OpenRouter bill
- Rotate the Supabase anon key if you believe it's been exposed in a way that bypasses RLS (e.g. a misconfigured policy)
- Verify the `stripe-webhook` edge function actually checks the Stripe signature before trusting webhook payloads -- self-hosters who modify it should not skip this

## Supported Versions

| Version | Supported |
|---------|-----------|
| Latest  | Yes       |
| Older   | No        |

We only provide security fixes for the latest release on the `main` branch.
