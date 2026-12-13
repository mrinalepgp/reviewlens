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
