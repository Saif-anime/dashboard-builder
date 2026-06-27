// frontend/src/components/Widgets/__tests__/WidgetRegistry.test.tsx
import { getWidgetComponent, registerWidget } from '../WidgetRegistry';
import { WidgetType } from '../../../types/widgets';

test('registers and retrieves a new widget type', () => {
  const DummyComponent = () => <div>Dummy</div>;
  const type: WidgetType = 'categorical'; // existing
  registerWidget(type, DummyComponent);
  expect(getWidgetComponent(type)).toBe(DummyComponent);
});