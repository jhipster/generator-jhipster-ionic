import { apiHost as environmentHost } from '../../src/environments/environment';

export interface Credentials {
  username: string;
  password: string;
  adminUsername: string;
  adminPassword: string;
}

// Cypress only returns environment variables asynchronously through cy.env(), since they can hold secrets.
// The defaults are in the expose section of cypress.config.ts.
export const credentials = (): Cypress.Chainable<Credentials> =>
  cy.env(['E2E_USERNAME', 'E2E_PASSWORD', 'ADMIN_E2E_USERNAME', 'ADMIN_E2E_PASSWORD']).then(env => ({
    username: env.E2E_USERNAME ?? Cypress.expose('username'),
    password: env.E2E_PASSWORD ?? Cypress.expose('password'),
    adminUsername: env.ADMIN_E2E_USERNAME ?? env.E2E_USERNAME ?? Cypress.expose('adminUsername'),
    adminPassword: env.ADMIN_E2E_PASSWORD ?? env.E2E_PASSWORD ?? Cypress.expose('adminPassword'),
  }));

export const apiHost = Cypress.expose('API_HOST') || environmentHost.replace(/\/$/, '');
