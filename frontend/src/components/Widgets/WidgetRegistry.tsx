import { ComponentType } from 'react';
import { WidgetType } from '../../types/widgets';
import CategoricalChart from './CategoricalChart';
import TemporalChart from './TemporalChart';
import HierarchicalChart from './HierarchicalChart';
import RelationalChart from './RelationalChart';

const widgetRegistry: Record<WidgetType, ComponentType<any>> = {
  categorical: CategoricalChart,
  temporal: TemporalChart,
  hierarchical: HierarchicalChart,
  relational: RelationalChart,
};

export const registerWidget = (type: WidgetType, component: ComponentType<any>) => {
  if (widgetRegistry[type]) {
    console.warn(`Widget type "${type}" already registered, overwriting.`);
  }
  widgetRegistry[type] = component;
};

export const getWidgetComponent = (type: WidgetType): ComponentType<any> | null => {
  return widgetRegistry[type] || null;
};