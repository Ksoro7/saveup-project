/** Paramètres environnement de pré-production */

const origin = location.origin ;

export const environment = {
  production: true,
  urlApiEngine: origin + "/api-engine",
  urlApiMflow: origin + "/api-mflow-1.0"
};
