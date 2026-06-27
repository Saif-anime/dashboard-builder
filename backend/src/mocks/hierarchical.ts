import { HierarchicalData } from '../types/widgets';
import { faker } from '@faker-js/faker';

const generateTree = (depth: number, maxChildren: number): HierarchicalData => {
  const node: HierarchicalData = { name: faker.commerce.department() };
  if (depth > 0 && Math.random() > 0.3) {
    const childrenCount = faker.number.int({ min: 1, max: maxChildren });
    node.children = Array.from({ length: childrenCount }, () =>
      generateTree(depth - 1, maxChildren)
    );
    node.value = node.children.reduce((sum, child) => sum + (child.value || 0), 0);
  } else {
    node.value = faker.number.int({ min: 10, max: 500 });
  }
  return node;
};

export const generateHierarchical = (): HierarchicalData => {
  return generateTree(3, 4);
};