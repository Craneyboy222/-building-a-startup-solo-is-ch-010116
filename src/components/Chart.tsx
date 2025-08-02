import React from 'react';
import { Line } from 'react-chartjs-2';
import { ChartData, ChartOptions } from 'chart.js';

interface ChartProps {
  data: ChartData<'line'>;
  options?: ChartOptions<'line'>;
}

const Chart: React.FC<ChartProps> = ({ data, options }) => {
  return <Line data={data} options={options} aria-label="Data Chart" />;
};

export default Chart;
