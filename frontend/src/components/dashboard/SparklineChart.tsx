import React from 'react';
import { LineChart, Line, ResponsiveContainer, Tooltip, YAxis } from 'recharts';
import { motion } from 'framer-motion';

interface SparklineData {
  value: number;
  label?: string;
}

interface SparklineChartProps {
  data: SparklineData[];
  color?: string;
  height?: number;
  showTooltip?: boolean;
  title?: string;
  value?: string | number;
  change?: number;
  changeLabel?: string;
}

const SparklineChart: React.FC<SparklineChartProps> = ({
  data,
  color = '#3b82f6',
  height = 60,
  showTooltip = true,
  title,
  value,
  change,
  changeLabel = 'vs last period'
}) => {
  const isPositiveChange = change && change > 0;
  const changeColor = isPositiveChange ? 'text-green-600' : 'text-red-600';
  const changeIcon = isPositiveChange ? '↑' : '↓';

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload[0]) {
      return (
        <div className="bg-gray-800 text-white text-xs rounded px-2 py-1 shadow-lg">
          <p>{payload[0].value}</p>
          {payload[0].payload.label && (
            <p className="text-gray-300">{payload[0].payload.label}</p>
          )}
        </div>
      );
    }
    return null;
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="w-full"
    >
      {(title || value) && (
        <div className="mb-2">
          {title && (
            <p className="text-xs text-gray-600 font-medium">{title}</p>
          )}
          {value && (
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold text-gray-900">{value}</span>
              {change !== undefined && (
                <span className={`text-sm font-medium ${changeColor}`}>
                  {changeIcon} {Math.abs(change)}% {changeLabel}
                </span>
              )}
            </div>
          )}
        </div>
      )}
      
      <ResponsiveContainer width="100%" height={height}>
        <LineChart data={data} margin={{ top: 5, right: 5, left: 5, bottom: 5 }}>
          <YAxis hide />
          {showTooltip && <Tooltip content={<CustomTooltip />} />}
          <Line
            type="monotone"
            dataKey="value"
            stroke={color}
            strokeWidth={2}
            dot={false}
            animationDuration={1000}
            animationBegin={0}
          />
        </LineChart>
      </ResponsiveContainer>
    </motion.div>
  );
};

export default SparklineChart;