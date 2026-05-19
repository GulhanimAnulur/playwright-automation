import { test, expect } from '@playwright/test';
import { ApiUtil } from '../../utils/ApiUtil';
import { ConfigReader } from '../../utils/ConfigReader';
import { AppConstants } from '../../constants/AppConstants';
import authData from '../../test-data/apiAuthData.json';

const config = new ConfigReader();

test.describe('API authentication', { tag: [AppConstants.TAGS.API, AppConstants.TAGS.AUTH] }, () => {
  test('httpbin — basic auth with valid credentials @smoke', async ({ request }) => {
    const api = new ApiUtil(request);
    const user = config.getHttpBinBasicUser();
    const pass = config.getHttpBinBasicPassword();
    const url = `${config.getHttpBinBaseUrl()}${authData.httpbin.basicAuthPath}/${user}/${pass}`;

    const response = await api.getWithBasicAuth(url, user, pass);
    await api.validateStatus(response, 200);

    const body = await api.validateJsonBody<{ authenticated: boolean; user: string }>(response, [
      'authenticated',
      'user',
    ]);

    expect(body.authenticated).toBe(authData.httpbin.expectedAuthenticated);
    expect(body.user).toBe(user);
  });

  test('httpbin — basic auth fails with wrong password', async ({ request }) => {
    const api = new ApiUtil(request);
    const user = config.getHttpBinBasicUser();
    const pass = config.getHttpBinBasicPassword();
    const url = `${config.getHttpBinBaseUrl()}${authData.httpbin.basicAuthPath}/${user}/${pass}`;

    const response = await api.getWithBasicAuth(url, user, 'wrong-password');
    await api.validateStatus(response, 401);
  });

  test('httpbin — bearer token is echoed in response', async ({ request }) => {
    const api = new ApiUtil(request);
    const token = config.getApiBearerToken();
    const url = `${config.getHttpBinBaseUrl()}${authData.httpbin.bearerPath}`;

    const response = await api.getWithBearer(url, token);
    await api.validateStatus(response, 200);

    const body = await api.validateJsonBody<{ authenticated: boolean; token: string }>(response, [
      'authenticated',
      'token',
    ]);

    expect(body.authenticated).toBe(true);
    expect(body.token).toBe(token);
  });

  test('DummyJSON — login returns access token and profile works with Bearer', async ({
    request,
  }) => {
    const api = new ApiUtil(request);
    const loginUrl = `${config.getDummyJsonBaseUrl()}${authData.dummyJson.loginPath}`;

    const loginResponse = await api.postJson(loginUrl, {
      username: config.getDummyJsonUsername(),
      password: config.getDummyJsonPassword(),
    });
    await api.validateStatus(loginResponse, 200);

    const loginBody = await api.validateJsonBody<{
      username: string;
      accessToken: string;
      refreshToken: string;
    }>(loginResponse, ['username', 'accessToken', 'refreshToken']);

    expect(loginBody.username).toBe(authData.dummyJson.expectedUsername);
    expect(loginBody.accessToken.length).toBeGreaterThan(10);

    const profileUrl = `${config.getDummyJsonBaseUrl()}${authData.dummyJson.profilePath}`;
    const profileResponse = await api.getWithBearer(profileUrl, loginBody.accessToken);
    await api.validateStatus(profileResponse, 200);

    const profile = await api.validateJsonBody<{ username: string; email: string }>(
      profileResponse,
      ['username', 'email']
    );

    expect(profile.username).toBe(authData.dummyJson.expectedUsername);
    expect(profile.email).toBeTruthy();
  });

  test('DummyJSON — login fails with invalid credentials', async ({ request }) => {
    const api = new ApiUtil(request);
    const loginUrl = `${config.getDummyJsonBaseUrl()}${authData.dummyJson.loginPath}`;

    const response = await api.postJson(loginUrl, {
      username: config.getDummyJsonUsername(),
      password: 'not-a-real-password',
    });

    expect(response.status()).toBeGreaterThanOrEqual(400);
  });

  test('Postman Echo — basic auth with valid credentials', async ({ request }) => {
    const api = new ApiUtil(request);
    const user = config.getPostmanEchoBasicUser();
    const pass = config.getPostmanEchoBasicPassword();
    const url = `${config.getPostmanEchoBaseUrl()}${authData.postmanEcho.basicAuthPath}`;

    const response = await api.getWithBasicAuth(url, user, pass);
    await api.validateStatus(response, 200);

    const body = await api.validateJsonBody<{ authenticated: boolean }>(response, [
      'authenticated',
    ]);
    expect(body.authenticated).toBe(true);
  });

  test('DummyJSON — refresh token returns new access token', async ({ request }) => {
    const api = new ApiUtil(request);
    const loginUrl = `${config.getDummyJsonBaseUrl()}${authData.dummyJson.loginPath}`;

    const loginResponse = await api.postJson(loginUrl, {
      username: config.getDummyJsonUsername(),
      password: config.getDummyJsonPassword(),
    });
    await api.validateStatus(loginResponse, 200);

    const loginBody = await api.validateJsonBody<{ accessToken: string; refreshToken: string }>(
      loginResponse,
      ['accessToken', 'refreshToken']
    );

    const refreshUrl = `${config.getDummyJsonBaseUrl()}${authData.dummyJson.refreshPath}`;
    const refreshResponse = await api.postJson(refreshUrl, {
      refreshToken: loginBody.refreshToken,
      expiresInMins: 30,
    });
    await api.validateStatus(refreshResponse, 200);

    const refreshed = await api.validateJsonBody<{ accessToken: string; refreshToken: string }>(
      refreshResponse,
      ['accessToken', 'refreshToken']
    );

    expect(refreshed.accessToken).not.toBe(loginBody.accessToken);
    expect(refreshed.refreshToken.length).toBeGreaterThan(10);

    const profileUrl = `${config.getDummyJsonBaseUrl()}${authData.dummyJson.profilePath}`;
    const profileResponse = await api.getWithBearer(profileUrl, refreshed.accessToken);
    await api.validateStatus(profileResponse, 200);
  });
});
