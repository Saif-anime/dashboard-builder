// types/widgets.ts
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
    endpoint: string;      // e.g., '/api/widgets/categorical/data'
    params?: Record<string, any>;
  };
}

export interface DashboardLayout {
  i: string;            // widget id
  x: number;
  y: number;
  w: number;
  h: number;
}

// Data structures per chart type
export interface CategoricalData {
  category: string;
  value: number;
}

export interface TemporalData {
  timestamp: string;    // ISO-8601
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

// Union of all possible data responses
export type WidgetDataResponse = 
  | { type: 'categorical'; data: CategoricalData[] }
  | { type: 'temporal'; data: TemporalData[] }
  | { type: 'hierarchical'; data: HierarchicalData }
  | { type: 'relational'; data: RelationalData[] };