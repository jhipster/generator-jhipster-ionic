import { LoginPage } from '../support/pages/login.po';
import { credentials } from '../support/config';

describe('Login', () => {
  const loginPage = new LoginPage();

  it('should show a login button', () => {
    cy.visit('/');
    loginPage
      .getHeader()
      .invoke('text')
      .should('match', /Welcome, Java Hipster/);
    cy.get('#signIn').should('exist');
  });

  // Incompatible with oauth login by api
  it('should login successfully with admin account', () => {
    credentials().then(({ adminUsername, adminPassword }) => cy.login(adminUsername, adminPassword));
    cy.visit('/');

    const welcome = /Welcome, Admin/;
    cy.get('app-home ion-title').invoke('text').should('match', welcome);
  });

  it('should logout successfully', () => {
    credentials().then(({ username, password }) => cy.login(username, password));
    cy.visit('/');
    cy.get('#logout').should('exist');
    loginPage.logout();
    cy.url().should('include', '/');
    cy.get('#signIn').should('exist');
  });
});
