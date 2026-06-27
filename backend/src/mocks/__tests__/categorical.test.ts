// backend/src/mocks/__tests__/categorical.test.ts
import { generateCategorical } from '../categorical';

test('generates categorical data with correct shape', () => {
  const data = generateCategorical(5);
  expect(data).toHaveLength(5);
  expect(data[0]).toHaveProperty('category');
  expect(data[0]).toHaveProperty('value');
  expect(typeof data[0].value).toBe('number');
});