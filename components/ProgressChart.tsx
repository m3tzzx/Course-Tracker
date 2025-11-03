import React, { useMemo } from 'react';
import { Course } from '../types';

interface ProgressChartProps {
  data: Course[];
}

export const ProgressChart: React.FC<ProgressChartProps> = ({ data }) => {
  const Recharts = (window as any).Recharts;

  if (!Recharts) {
    return <p className="text-center text-gray-400 py-8">Loading chart...</p>;
  }
  
  const { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } = Recharts;

  const chartData = useMemo(() => {
    return data.map(course => {
      const totalItems = course.curriculum.length;
      const completedItems = course.curriculum.filter(item => item.completed).length;
      const progress = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;
      return {
        name: course.title,
        progress: progress,
      };
    });
  }, [data]);

  if (!chartData || chartData.length === 0) {
    return <p className="text-center text-gray-400 py-8">No active courses to display in chart.</p>;
  }

  return (
    <div style={{ width: '100%', height: 300 }}>
      <ResponsiveContainer>
        <BarChart
          data={chartData}
          margin={{
            top: 5,
            right: 20,
            left: -10,
            bottom: 5,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
          <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#d1d5db' }} stroke="#4b5563" />
          <YAxis unit="%" tick={{ fontSize: 12, fill: '#d1d5db' }} stroke="#4b5563" />
          <Tooltip contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151', color: '#fff' }} />
          <Legend wrapperStyle={{ color: '#d1d5db' }}/>
          <Bar dataKey="progress" fill="#4f46e5" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};
