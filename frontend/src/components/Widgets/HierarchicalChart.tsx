// frontend/src/components/Widgets/HierarchicalChart.tsx
import React from 'react';
import { Treemap, ResponsiveContainer, Tooltip } from 'recharts';
import { HierarchicalData } from '../../types/widgets';

interface Props {
  data: { type: 'hierarchical'; data: HierarchicalData };
  title: string; // not used
}

const flattenTree = (node: HierarchicalData): any[] => {
  const result: any[] = [];
  if (node.children) {
    node.children.forEach((child) => {
      result.push(...flattenTree(child));
    });
  } else {
    result.push({ name: node.name, value: node.value || 0 });
  }
  return result;
};

const CustomizedContent = (props: any) => {
  const { depth, x, y, width, height, index, root, colors, name, payload } = props;
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        style={{
          fill: depth < 2 ? colors[Math.floor((index / root.children.length) * 6)] : '#ffffff',
          stroke: '#fff',
          strokeWidth: 2 / (depth + 1e-10),
          strokeOpacity: 1 / (depth + 1e-10),
        }}
      />
      {depth === 1 && (
        <text x={x + width / 2} y={y + height / 2 + 7} textAnchor="middle" fill="#fff" fontSize={14}>
          {name}
        </text>
      )}
      {depth === 1 && (
        <text x={x + width / 2} y={y + height / 2 + 22} textAnchor="middle" fill="#fff" fontSize={12}>
          {payload.value}
        </text>
      )}
    </g>
  );
};

const HierarchicalChart: React.FC<Props> = ({ data }) => {
  const flatData = flattenTree(data.data);
  return (
    <ResponsiveContainer width="100%" height="100%">
      <Treemap
        data={flatData}
        dataKey="value"
        aspectRatio={4 / 3}
        stroke="#fff"
        fill="#8884d8"
        content={<CustomizedContent />}
      >
        <Tooltip />
      </Treemap>
    </ResponsiveContainer>
  );
};

export default React.memo(HierarchicalChart);