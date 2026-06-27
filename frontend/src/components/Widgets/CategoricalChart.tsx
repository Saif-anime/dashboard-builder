// frontend/src/components/Widgets/CategoricalChart.tsx
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { CategoricalData } from '../../types/widgets';

interface Props {
  data: { type: 'categorical'; data: CategoricalData[] };
  title: string; // abhi ke liye rakha, but use nahi karenge
}

const CategoricalChart: React.FC<Props> = ({ data }) => {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data.data}>
        <XAxis dataKey="category" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Bar dataKey="value" fill="#8884d8" />
      </BarChart>
    </ResponsiveContainer>
  );
};

export default React.memo(CategoricalChart);