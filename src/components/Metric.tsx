import React from 'react';

interface MetricProps {
  label: string;
  value: string | number;
  change?: string;
  changeType?: 'increase' | 'decrease';
}

const Metric: React.FC<MetricProps> = ({ label, value, change, changeType }) => {
  return (
    <div className="p-4 bg-white shadow rounded-lg">
      <h3 className="text-sm font-medium text-gray-500">{label}</h3>
      <p className="mt-1 text-2xl font-semibold text-gray-900">{value}</p>
      {change && (
        <p className={`mt-1 text-sm ${changeType === 'increase' ? 'text-green-500' : 'text-red-500'}`}>
          {changeType === 'increase' ? '+' : '-'}{change}
        </p>
      )}
    </div>
  );
};

export default Metric;