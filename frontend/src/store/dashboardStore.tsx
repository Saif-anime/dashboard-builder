import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { WidgetConfig, DashboardLayout } from '../types/widgets';

interface DashboardState {
  widgets: Record<string, WidgetConfig>;
  layout: DashboardLayout[];
  addWidget: (widget: WidgetConfig) => void;
  removeWidget: (id: string) => void;
  updateLayout: (layout: DashboardLayout[]) => void;
  updateWidgetConfig: (id: string, config: Partial<WidgetConfig>) => void;
}

export const useDashboardStore = create<DashboardState>()(
  persist(
    (set) => ({
      widgets: {},
      layout: [],
      addWidget: (widget) =>
        set((state) => ({
          widgets: { ...state.widgets, [widget.id]: widget },
          layout: [
            ...state.layout,
            { i: widget.id, x: 0, y: 0, w: 4, h: 3 },
          ],
        })),
      removeWidget: (id) =>
        set((state) => {
          const { [id]: _, ...rest } = state.widgets;
          return {
            widgets: rest,
            layout: state.layout.filter((item) => item.i !== id),
          };
        }),
      updateLayout: (layout) => set({ layout }),
      updateWidgetConfig: (id, config) =>
        set((state) => ({
          widgets: {
            ...state.widgets,
            [id]: { ...state.widgets[id], ...config },
          },
        })),
    }),
    {
      name: 'dashboard-storage',
    }
  )
);