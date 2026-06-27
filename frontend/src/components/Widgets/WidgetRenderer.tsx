// frontend/src/components/Widgets/WidgetRenderer.tsx
import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { getWidgetComponent } from './WidgetRegistry';
import { WidgetConfig } from '../../types/widgets';
import { fetchWidgetData } from '../../api/widgets';
import LoadingSpinner from '../common/LoadingSpinner';
import ErrorBoundary from '../common/ErrorBoundary';
import { useDashboardStore } from '../../store/dashboardStore';


const iconMap = {
  categorical: '📊',
  temporal: '📈',
  hierarchical: '🌳',
  relational: '🔵',
};


interface WidgetRendererProps {
  widget: WidgetConfig;
}



const WidgetRenderer: React.FC<WidgetRendererProps> = ({ widget }) => {
  const removeWidget = useDashboardStore((state) => state.removeWidget);

  const { data, isLoading, error } = useQuery({
    queryKey: ['widgetData', widget.id, widget.dataSource],
    queryFn: () => fetchWidgetData(widget.dataSource),
    staleTime: 60000,
    retry: 2,
  });

  const ChartComponent = getWidgetComponent(widget.type);
  if (!ChartComponent) {
    return (
      <div className="widget-card">
        <div className="widget-header drag-handle">
          <span className="widget-title">⚠️ Unknown Widget</span>
        </div>
        <div className="widget-body">Unsupported widget type</div>
      </div>
    );
  }

  const renderContent = () => {
    if (isLoading) return <LoadingSpinner />;
    if (error) return <div className="error">❌ {error.message}</div>;
    return (
      <ErrorBoundary fallback={<div className="error">⚠️ Chart render error</div>}>
        <div className="chart-wrapper">
          <ChartComponent data={data} title={widget.title} />
        </div>
      </ErrorBoundary>
    );
  };

  return (
    <div className="widget-card">
      <div className="widget-header drag-handle">
      <span className="widget-title">
  <span className="icon">{iconMap[widget.type] || '📈'}</span>
  {widget.title}
</span>

        <div className="widget-actions">
          <button onClick={() => removeWidget(widget.id)} title="Remove widget">
            ✕
          </button>
        </div>
      </div>
      <div className="widget-body">
        {renderContent()}
      </div>
    </div>
  );
};

export default React.memo(WidgetRenderer);