// frontend/src/App.tsx
import React from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import Dashboard from './components/Dashboard/Dashboard';
import { useDashboardStore } from './store/dashboardStore';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
      staleTime: 60000,
    },
  },
});

const App: React.FC = () => {
  // Get widget count for header badge
  const widgetCount = useDashboardStore((state) => Object.keys(state.widgets).length);

  return (
    <QueryClientProvider client={queryClient}>
      <div className="app">
        {/* ===== Header ===== */}
        <header className="app-header">
          <h1>
            📊 Dashboard Builder
            <span>POC</span>
          </h1>
          <div className="badge">
            🧩 {widgetCount} widget{widgetCount !== 1 ? 's' : ''}
          </div>
        </header>

        {/* ===== Dashboard ===== */}
        <Dashboard />
      </div>
    </QueryClientProvider>
  );
};

export default App;