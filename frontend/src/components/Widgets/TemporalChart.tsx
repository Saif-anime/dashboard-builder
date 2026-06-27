// frontend/src/components/Widgets/TemporalChart.tsx
import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { TemporalData } from '../../types/widgets';

interface Props {
  data: { type: 'temporal'; data: TemporalData[] };
  title: string; // not used
}

const TemporalChart: React.FC<Props> = ({ data }) => {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={data.data}>
        <XAxis dataKey="timestamp" tickFormatter={(v) => new Date(v).toLocaleDateString()} />
        <YAxis />
        <Tooltip labelFormatter={(v) => new Date(v).toLocaleString()} />
        <Legend />
        <Line type="monotone" dataKey="value" stroke="#82ca9d" />
      </LineChart>
    </ResponsiveContainer>
  );
};

export default React.memo(TemporalChart);