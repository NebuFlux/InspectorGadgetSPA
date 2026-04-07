// Production environment (default).
// In production we expect the SPA to be deployed behind a rewrite that
// forwards /api/* to the real Express backend, so a relative URL is correct.
export const environment = {
  production: true,
  apiBaseUrl: '/api',
};
