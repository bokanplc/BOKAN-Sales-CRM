# BOKAN Sales CRM

Standalone sales CRM for BOKAN's wholesale sales operation. This is separate from BOKAN ERP V7 and the WeHaul application.

## Stack
- React + TypeScript + Vite
- Supabase Auth and PostgreSQL (existing project: BOKAN Sales CRM)
- Cloudflare Workers & Pages static hosting

## Local development
1. Install Node.js 20 or later.
2. Copy `.env.example` to `.env.local`.
3. Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` using the Supabase project's Project URL and publishable key. Never use the service-role key in this frontend.
4. Run `npm install`, then `npm run dev`.

## Cloudflare build settings
- Framework preset: Vite
- Build command: `npm run build`
- Build output directory: `dist`
- Root directory: `/`
- Add environment variables `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` for Preview and Production.

## Initial owner
The first authenticated user can initialize the workspace as owner through the existing restricted `crm_initialize_first_owner` RPC. Once a membership exists, new staff must be invited by an authorized owner/manager/supervisor using the protected `crm-invite-member` Edge Function.

## Security
The browser receives only the Supabase publishable/legacy anon key. Do not add `service_role`, secret keys, or private credentials to this repository or Cloudflare client-side variables.
