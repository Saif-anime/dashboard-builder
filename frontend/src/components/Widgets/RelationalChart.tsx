// frontend/src/components/Widgets/RelationalChart.tsx
import React from 'react';
import { ScatterChart, Scatter, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { RelationalData } from '../../types/widgets';

interface Props {
  data: { type: 'relational'; data: RelationalData[] };
  title: string; // not used
}

const RelationalChart: React.FC<Props> = ({ data }) => {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <ScatterChart>
        <XAxis dataKey="x" type="number" />
        <YAxis dataKey="y" type="number" />
        <Tooltip cursor={{ strokeDasharray: '3 3' }} />
        <Legend />
        <Scatter name="Data" data={data.data} fill="#8884d8" />
      </ScatterChart>
    </ResponsiveContainer>
  );
};

export default React.memo(RelationalChart);