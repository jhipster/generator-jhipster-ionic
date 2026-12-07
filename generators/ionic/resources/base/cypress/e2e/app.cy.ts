import { credentials } from '../support/config';

describe('App', () => {
  describe('default screen', () => {
    it('should have the correct title', () => {
      cy.visit('/');
      cy.title().should('include', 'Ionic App');
    });
  });

  it('entrypoint should redirect to home when logged in', () => {
    credentials().then(({ username, password }) => cy.login(username, password));
    cy.visit('/');
    cy.url().should('eq', Cypress.config().baseUrl + 'tabs/home');
  });
});
