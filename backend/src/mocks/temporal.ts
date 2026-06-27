import { TemporalData } from '../types/widgets';
import { faker } from '@faker-js/faker';

export const generateTemporal = (points = 30): TemporalData[] => {
  const start = faker.date.recent({ days: 30 });
  return Array.from({ length: points }, (_, i) => ({
    timestamp: new Date(start.getTime() + i * 24 * 60 * 60 * 1000).toISOString(),
    value: faker.number.int({ min: 10, max: 500 }),
  }));
};