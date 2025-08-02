import React from 'react';
import { Pie } from 'react-chartjs-2';
import { Chart, ArcElement, Tooltip, Legend } from 'chart.js';
import 'chartjs-plugin-datalabels';

Chart.register(ArcElement, Tooltip, Legend);

interface PieChartProps {
  data: { labels: string[]; datasets: { data: number[]; backgroundColor: string[]; }[] };
  title: string;
}

const PieChart: React.FC<PieChartProps> = ({ data, title }) => {
  return (
    <div role="region" aria-labelledby="pie-chart-title" className="p-4">
      <h2 id="pie-chart-title" className="text-xl font-bold mb-4">{title}</h2>
      <Pie
        data={data}
        options={{
          responsive: true,
          plugins: {
            legend: {
              position: 'top',
            },
            datalabels: {
              color: '#fff',
              display: true,
              formatter: (value: number) => `${value}%`,
            },
          },
        }}
      />
    </div>
  );
};

export default PieChart;
