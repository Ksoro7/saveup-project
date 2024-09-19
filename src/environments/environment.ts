// This file can be replaced during build by using the `fileReplacements` array.
// `ng build --prod` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.

const baseURL = 'http://192.168.3.35:8080';

export const environment = {
  production: false,
  urlApiEngine: baseURL + '/api-engine',
  urlApiMflow: baseURL + '/api-mflow-1.0',
};
