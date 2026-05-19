import { test, expect } from '@playwright/test';
import { ApiUtil } from '../../utils/ApiUtil';
import { AppConstants } from '../../constants/AppConstants';

const POSTS_ENDPOINT = 'https://jsonplaceholder.typicode.com/posts/1';

test.describe('Sample API', { tag: AppConstants.TAGS.API }, () => {
  test('should return post with userId and title', async ({ request }) => {
    const api = new ApiUtil(request);
    const response = await api.get(POSTS_ENDPOINT);

    await api.validateStatus(response, 200);

    const body = await api.validateJsonBody<{ userId: number; title: string }>(response, [
      'userId',
      'title',
    ]);

    expect(body.userId).toBeGreaterThan(0);
    expect(body.title).toBeTruthy();
  });
});
