// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// Live audit switch
//
// Every live audit calls a paid scraping service and the Gemini API. The
// public deployment is a portfolio demo, so live audits are OFF unless the
// environment explicitly turns them on. Visitors can still explore the full
// product on /demo, which uses bundled sample data and makes no paid calls.
//
// To run real audits (locally or on your own deployment), set
//   LIVE_AUDITS_ENABLED=true
// together with the scraping and Gemini keys listed in .env.example.
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

export const LIVE_AUDITS_PAUSED_MESSAGE =
  'Live audits are paused on this public demo, because each audit calls paid scraping and AI APIs. ' +
  'Open the sample report at /demo to see what an audit produces, or run ReviewLens locally with your own API keys.';

export function liveAuditsEnabled(): boolean {
  return process.env.LIVE_AUDITS_ENABLED === 'true';
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// Public demo mode
//
// While live audits are off, the public site is a portfolio demo: sign-up,
// login, password reset, the dashboard and the admin console are closed, and
// those routes redirect to /demo. This keeps the deployment free of new
// accounts, sessions and paid calls. Setting LIVE_AUDITS_ENABLED=true turns
// the full SaaS back on.
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

export const ACCOUNTS_CLOSED_MESSAGE =
  'Sign-up and login are closed on this public demo. Open /demo to explore ReviewLens with sample data.';

export function publicDemoMode(): boolean {
  return !liveAuditsEnabled();
}

/** Routes that need an account; closed (redirected to /demo) in demo mode. */
export const ACCOUNT_ROUTE_PREFIXES = [
  '/login',
  '/signup',
  '/forgot-password',
  '/reset-password',
  '/dashboard',
  '/admin',
  '/auth',
];
