// Development environment. Swapped in automatically when building
// with the "development" configuration via angular.json fileReplacements.
// Uses a relative /api path; ng serve's proxy.conf.json forwards it
// to the Express server running on http://localhost:3000.
export const environment = {
  production: false,
  apiBaseUrl: '/api',
};
