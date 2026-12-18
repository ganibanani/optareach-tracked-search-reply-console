import { fetchTrackedSearches } from '../utils/api';

describe('API tests', () => {
  test('fetchTrackedSearches returns data', async () => {
    const data = await fetchTrackedSearches();
    expect(data).toBeDefined();
    // Add more assertions based on expected response structure
  });
});