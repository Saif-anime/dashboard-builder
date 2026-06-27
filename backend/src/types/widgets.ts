export type WidgetType =
  | 'categorical'
  | 'temporal'
  | 'hierarchical'
  | 'relational';

export interface WidgetConfig {
  id: string;
  type: WidgetType;
  title: string;
  dataSource: {
    endpoint: string;
    params?: Record<string, any>;
  };
}

export interface DashboardLayout {
  i: string;
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface CategoricalData {
  category: string;
  value: number;
}

export interface TemporalData {
  timestamp: string; // ISO-8601
  value: number;
}

export interface HierarchicalData {
  name: string;
  children?: HierarchicalData[];
  value?: number;
}

export interface RelationalData {
  x: number;
  y: number;
  label?: string;
}

export type WidgetDataResponse =
  | { type: 'categorical'; data: CategoricalData[] }
  | { type: 'temporal'; data: TemporalData[] }
  | { type: 'hierarchical'; data: HierarchicalData }
  | { type: 'relational'; data: RelationalData[] };