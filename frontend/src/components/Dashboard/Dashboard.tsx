// frontend/src/components/Dashboard/Dashboard.tsx
import React from 'react';
import { Responsive, WidthProvider } from 'react-grid-layout';
import { useDashboardStore } from '../../store/dashboardStore';
import WidgetRenderer from '../Widgets/WidgetRenderer';
import 'react-grid-layout/css/styles.css';
import 'react-resizable/css/styles.css';

const ResponsiveGridLayout = WidthProvider(Responsive);

const Dashboard: React.FC = () => {
  const { widgets, layout, addWidget, removeWidget, updateLayout } = useDashboardStore();
  const widgetIds = Object.keys(widgets);

  const handleAddWidget = () => {
    const id = `widget-${Date.now()}`;
    const types: Array<'categorical' | 'temporal' | 'hierarchical' | 'relational'> = [
      'categorical',
      'temporal',
      'hierarchical',
      'relational',
    ];
    const type = types[Math.floor(Math.random() * types.length)];
    const titles: Record<string, string> = {
      categorical: '📊 Category Comparison',
      temporal: '📈 Time Series Trend',
      hierarchical: '🌳 Part-to-Whole',
      relational: '🔵 Correlation Scatter',
    };
    addWidget({
      id,
      type,
      title: titles[type],
      dataSource: { endpoint: `/widgets/${type}/data` },
    });
  };

  const handleRemoveWidget = () => {
    if (widgetIds.length === 0) return;
    const id = widgetIds[Math.floor(Math.random() * widgetIds.length)];
    removeWidget(id);
  };

  const onLayoutChange = (newLayout: any[]) => {
    const mapped = newLayout.map((item) => ({
      i: item.i,
      x: item.x,
      y: item.y,
      w: item.w,
      h: item.h,
    }));
    updateLayout(mapped);
  };

  return (
    <div className="dashboard-container">
      {/* ===== Toolbar ===== */}
      <div className="toolbar">
        <button className="btn btn-primary" onClick={handleAddWidget}>
          ➕ Add Random Widget
        </button>
        <button
          className="btn btn-danger"
          onClick={handleRemoveWidget}
          disabled={widgetIds.length === 0}
          style={{ opacity: widgetIds.length === 0 ? 0.5 : 1 }}
        >
          🗑️ Remove Random Widget
        </button>
        <div className="stats">
          <span>📦 <strong>{widgetIds.length}</strong> widgets</span>
          <span>📐 <strong>{layout.length}</strong> grid items</span>
        </div>
      </div>

      {/* ===== Grid ===== */}
      <ResponsiveGridLayout
        className="layout"
        layouts={{ lg: layout }}
        breakpoints={{ lg: 1200, md: 996, sm: 768, xs: 480, xxs: 0 }}
        cols={{ lg: 12, md: 10, sm: 6, xs: 4, xxs: 2 }}
        rowHeight={30}
        onLayoutChange={onLayoutChange}
        isDraggable={true}
        isResizable={true}
        draggableHandle=".drag-handle"
        resizeHandles={['se', 'sw', 'ne', 'nw']}
        margin={[16, 16]}
        containerPadding={[0, 0]}
      >
        {layout.map((item) => {
          const widget = widgets[item.i];
          if (!widget) return null;
          return (
            <div key={item.i} data-grid={{ x: item.x, y: item.y, w: item.w, h: item.h }}>
              <WidgetRenderer widget={widget} />
            </div>
          );
        })}
      </ResponsiveGridLayout>

      {/* ===== Empty State ===== */}
      {widgetIds.length === 0 && (
        <div style={{ textAlign: 'center', padding: '80px 20px', color: '#999' }}>
          <div style={{ fontSize: '48px', marginBottom: '16px' }}>🪄</div>
          <h2 style={{ fontWeight: 400, marginBottom: '8px' }}>No widgets yet</h2>
          <p style={{ fontSize: '14px' }}>Click <strong>Add Random Widget</strong> to get started!</p>
        </div>
      )}
    </div>
  );
};

export default React.memo(Dashboard);