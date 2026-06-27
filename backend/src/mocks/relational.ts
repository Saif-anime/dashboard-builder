import { RelationalData } from '../types/widgets';
import { faker } from '@faker-js/faker';

export const generateRelational = (count = 40): RelationalData[] => {
  return Array.from({ length: count }, () => ({
    x: faker.number.float({ min: -10, max: 10, fractionDigits: 2 }),
    y: faker.number.float({ min: -10, max: 10, fractionDigits: 2 }),
    label: faker.company.name(),
  }));
};