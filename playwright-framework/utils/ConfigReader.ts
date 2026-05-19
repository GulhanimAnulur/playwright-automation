import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(__dirname, '..', '.env') });

export class ConfigReader {
  getBaseUrl(): string {
    return process.env.BASE_URL ?? 'https://www.google.com';
  }

  getEnvironment(): string {
    return process.env.ENV ?? 'qa';
  }

  getBrowser(): string {
    return process.env.BROWSER ?? 'chromium';
  }

  isHeadless(): boolean {
    return process.env.HEADLESS !== 'false';
  }

  getVideoMode(): 'on' | 'off' | 'retain-on-failure' | 'on-first-retry' {
    const mode = process.env.VIDEO_MODE ?? 'on';
    if (mode === 'off' || mode === 'retain-on-failure' || mode === 'on-first-retry') {
      return mode;
    }
    return 'on';
  }

  getHttpBinBaseUrl(): string {
    return process.env.HTTPBIN_BASE_URL ?? 'https://httpbin.org';
  }

  getDummyJsonBaseUrl(): string {
    return process.env.DUMMYJSON_BASE_URL ?? 'https://dummyjson.com';
  }

  getPostmanEchoBaseUrl(): string {
    return process.env.POSTMAN_ECHO_BASE_URL ?? 'https://postman-echo.com';
  }

  getHttpBinBasicUser(): string {
    return process.env.HTTPBIN_BASIC_USER ?? 'user';
  }

  getHttpBinBasicPassword(): string {
    return process.env.HTTPBIN_BASIC_PASS ?? 'passwd';
  }

  getDummyJsonUsername(): string {
    return process.env.DUMMYJSON_USERNAME ?? 'emilys';
  }

  getDummyJsonPassword(): string {
    return process.env.DUMMYJSON_PASSWORD ?? 'emilyspass';
  }

  getPostmanEchoBasicUser(): string {
    return process.env.POSTMAN_ECHO_BASIC_USER ?? 'postman';
  }

  getPostmanEchoBasicPassword(): string {
    return process.env.POSTMAN_ECHO_BASIC_PASS ?? 'password';
  }

  getApiBearerToken(): string {
    return process.env.API_BEARER_TOKEN ?? 'playwright-test-bearer-token';
  }
}
