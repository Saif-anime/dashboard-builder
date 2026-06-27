import { CategoricalData } from '../types/widgets';
import { faker } from '@faker-js/faker';

export const generateCategorical = (count = 10): CategoricalData[] => {
  return Array.from({ length: count }, () => ({
    category: faker.commerce.department(),
    value: faker.number.int({ min: 10, max: 1000 }),
  }));
};