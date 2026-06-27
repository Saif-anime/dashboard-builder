// frontend/src/components/common/LoadingSpinner.tsx
import React from 'react';

const LoadingSpinner: React.FC = () => {
  return (
    <div className="spinner">
      <div className="dot"></div>
      <span>Loading data...</span>
    </div>
  );
};

export default LoadingSpinner;