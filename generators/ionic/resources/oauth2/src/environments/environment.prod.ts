import type { IAuthConfig } from 'ionic-appauth';

export const apiHost = 'http://localhost:8080/';

const oidcConfig: IAuthConfig = {
  client_id: 'web_app',
  server_host: 'http://localhost:9080/auth/realms/jhipster',
  redirect_url: window.location.origin + '/callback',
  end_session_redirect_url: window.location.origin + '/logout',
  scopes: 'openid profile',
  pkce: true,
};

export const environment = {
  production: true,
  apiUrl: `${apiHost}api`,
  oidcConfig,
  audience: 'api://default',
  scheme: 'dev.localhost.ionic',
};
