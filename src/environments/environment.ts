// This file can be replaced during build by using the `fileReplacements` array.
// `ng build --prod` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.

const baseURL = 'http://192.168.3.35:8080';

export const environment = {
  production: false,
  urlApiEngine: baseURL + '/api-engine',
  urlApiMflow: baseURL + '/api-mflow-1.0',
  urlInfoClient : 'http://192.168.3.35:8080/WsSavWorkflow/webresources',
  urlInfoQualificatif :'http://192.168.3.5:8080/api-workflow-parameters-0.1',
  urlInfoTechniqueFTTH : 'http://192.168.3.40:8080/costomer-back-end-api-1.0',
  urlInfoTechnique:'http://192.168.3.3:8080/WsConnectorsADSL/wsr',
  urlDercoServices:'http://192.168.3.35:8080/dercoservice',
  urlApp :'http://192.168.3.35:8080/api-engine',
  urlIflexServices :'http://192.168.3.4:8080/api-workflow-internal/webresources',
  urlTracking :'http://172.18.2.52/api/gestion',
  urlInternal :'http://192.168.3.4:8080/api-workflow-internal/webresources',
  urlAppReport : 'http://192.168.3.35:8080/w4-report-test',
  urlAppRadius : 'http://172.18.2.51:8080/api-adsl',
  urlguConnexionHistory :'http://172.18.0.149:8080',
  urlExternal :'http://192.168.3.35:8080/BSCSxr/webresources',
};
