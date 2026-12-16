# BYJ Games activation

Apply supabase/migrations/20261211_games.sql once in a new Supabase project.
Enable Google, Facebook and X OAuth 2.0 in Supabase Auth. Each provider needs its own app ID and secret in Supabase, with https://<project-ref>.supabase.co/auth/v1/callback registered at the provider.
Allow https://www.bookingbyjohnly.com/api/auth/callback as the exact Supabase redirect URL.

Set server-only Vercel production variables SUPABASE_URL (https://<project-ref>.supabase.co without trailing slash), SUPABASE_PUBLISHABLE_KEY, SUPABASE_SERVICE_ROLE_KEY and BYJ_GAME_PROVIDERS (comma-separated google,facebook,twitter without spaces, twitter selects X OAuth 2). Enable only configured providers. Redeploy. Never put secrets in Git or client variables.

Check all providers in a private browser. Start a new game after login to rank. Check a completed result appears once, concurrent duplicate moves return 409, logout prevents new moves, and direct table/RPC access as anon and authenticated is denied. Access cookie lasts at most one hour. No refresh token is stored. Deleting the Auth user cascades to results. Points are cumulative and play can be automated, so do not use for prizes.

Run node --test tests/*.test.ts on Node 24 and node scripts/test-growth.cjs.
