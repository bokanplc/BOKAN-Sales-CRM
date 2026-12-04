# BOKAN Sales CRM

Standalone sales CRM for BOKAN's wholesale sales operation. This is separate from BOKAN ERP V7 and the WeHaul application.

## Stack
- React + TypeScript + Vite
- Supabase Auth and PostgreSQL (existing project: BOKAN Sales CRM)
- Cloudflare Workers & Pages static hosting

## Local development
1. Install Node.js 20 or later.
2. Run `npm install`, then `npm run dev`.
3. The existing Supabase project URL and public publishable key are configured as browser-safe defaults in `src/lib/supabase.ts`. Optional Vite environment variables can override them for another environment.

## Cloudflare build settings
- Framework preset: Vite
- Build command: `npm run build`
- Build output directory: `dist`
- Root directory: `/`
- No Cloudflare secrets are required for the public Supabase client configuration.

## Initial owner
The first authenticated user can initialize the workspace as owner through the existing restricted `crm_initialize_first_owner` RPC. Once a membership exists, new staff must be invited by an authorized owner/manager/supervisor using the protected `crm-invite-member` Edge Function.

## Security
The browser receives only the Supabase publishable key, which is designed for public clients. Never add a Supabase service-role key or secret key to this repository or Cloudflare browser environment variables. Database access is controlled by Supabase Auth and row-level security policies.
