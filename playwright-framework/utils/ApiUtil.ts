import { APIRequestContext, APIResponse, expect } from '@playwright/test';

export type AuthHeaders = {
  Authorization: string;
};

export class ApiUtil {
  constructor(private readonly request: APIRequestContext) {}

  static buildBasicAuthHeader(username: string, password: string): AuthHeaders {
    const encoded = Buffer.from(`${username}:${password}`).toString('base64');
    return { Authorization: `Basic ${encoded}` };
  }

  static buildBearerAuthHeader(token: string): AuthHeaders {
    return { Authorization: `Bearer ${token}` };
  }

  async get(url: string, options?: Parameters<APIRequestContext['get']>[1]): Promise<APIResponse> {
    return this.request.get(url, options);
  }

  async post(
    url: string,
    options?: Parameters<APIRequestContext['post']>[1]
  ): Promise<APIResponse> {
    return this.request.post(url, options);
  }

  async getWithBasicAuth(
    url: string,
    username: string,
    password: string,
    options?: Parameters<APIRequestContext['get']>[1]
  ): Promise<APIResponse> {
    return this.get(url, {
      ...options,
      headers: {
        ...options?.headers,
        ...ApiUtil.buildBasicAuthHeader(username, password),
      },
    });
  }

  async getWithBearer(
    url: string,
    token: string,
    options?: Parameters<APIRequestContext['get']>[1]
  ): Promise<APIResponse> {
    return this.get(url, {
      ...options,
      headers: {
        ...options?.headers,
        ...ApiUtil.buildBearerAuthHeader(token),
      },
    });
  }

  async postJson<T extends Record<string, unknown>>(
    url: string,
    data: T,
    options?: Parameters<APIRequestContext['post']>[1]
  ): Promise<APIResponse> {
    return this.post(url, {
      ...options,
      data,
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },
    });
  }

  async validateStatus(response: APIResponse, expectedStatus: number): Promise<void> {
    expect(response.status()).toBe(expectedStatus);
  }

  async validateJsonBody<T extends Record<string, unknown>>(
    response: APIResponse,
    expectedKeys: (keyof T)[]
  ): Promise<T> {
    const body = (await response.json()) as T;
    for (const key of expectedKeys) {
      expect(body).toHaveProperty(String(key));
    }
    return body;
  }
}
