import React from 'react';
import { Line } from 'react-chartjs-2';
import { Chart, LineElement, PointElement, LinearScale, Title, Tooltip, Legend, CategoryScale } from 'chart.js';

Chart.register(LineElement, PointElement, LinearScale, Title, Tooltip, Legend, CategoryScale);

interface AreaChartProps {
  data: { labels: string[]; datasets: { label: string; data: number[]; fill: boolean; borderColor: string; backgroundColor: string; }[] };
  title: string;
}

const AreaChart: React.FC<AreaChartProps> = ({ data, title }) => {
  return (
    <div role="region" aria-labelledby="area-chart-title" className="p-4">
      <h2 id="area-chart-title" className="text-xl font-bold mb-4">{title}</h2>
      <Line
        data={data}
        options={{
          responsive: true,
          plugins: {
            legend: {
              position: 'top',
            },
          },
          scales: {
            x: {
              type: 'category',
              labels: data.labels,
            },
            y: {
              beginAtZero: true,
            },
          },
        }}
      />
    </div>
  );
};

export default AreaChart;
