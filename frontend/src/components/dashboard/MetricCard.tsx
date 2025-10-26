import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, Minus, LucideIcon } from 'lucide-react';

interface MetricCardProps {
  title: string;
  value: number | string;
  previousValue?: number;
  icon: LucideIcon;
  color: 'blue' | 'green' | 'purple' | 'orange' | 'red' | 'indigo';
  format?: 'number' | 'percentage' | 'currency';
  prefix?: string;
  suffix?: string;
  description?: string;
}

const MetricCard: React.FC<MetricCardProps> = ({
  title,
  value,
  previousValue,
  icon: Icon,
  color,
  format = 'number',
  prefix = '',
  suffix = '',
  description
}) => {
  const colorClasses = {
    blue: 'bg-gradient-to-br from-blue-500 to-blue-600 text-white',
    green: 'bg-gradient-to-br from-green-500 to-green-600 text-white',
    purple: 'bg-gradient-to-br from-purple-500 to-purple-600 text-white',
    orange: 'bg-gradient-to-br from-orange-500 to-orange-600 text-white',
    red: 'bg-gradient-to-br from-red-500 to-red-600 text-white',
    indigo: 'bg-gradient-to-br from-indigo-500 to-indigo-600 text-white'
  };

  const iconBgClasses = {
    blue: 'bg-blue-600/20',
    green: 'bg-green-600/20',
    purple: 'bg-purple-600/20',
    orange: 'bg-orange-600/20',
    red: 'bg-red-600/20',
    indigo: 'bg-indigo-600/20'
  };

  const formatValue = (val: number | string) => {
    if (typeof val === 'string') return val;
    
    switch (format) {
      case 'percentage':
        return `${val}%`;
      case 'currency':
        return new Intl.NumberFormat('en-US', {
          style: 'currency',
          currency: 'USD',
          minimumFractionDigits: 0
        }).format(val);
      default:
        return new Intl.NumberFormat('en-US').format(val);
    }
  };

  const calculateTrend = () => {
    if (!previousValue || typeof value !== 'number') return null;
    const change = ((value - previousValue) / previousValue) * 100;
    return {
      value: Math.abs(change).toFixed(1),
      isPositive: change > 0,
      isNeutral: Math.abs(change) < 0.1
    };
  };

  const trend = calculateTrend();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      whileHover={{ scale: 1.02 }}
      className="relative overflow-hidden rounded-2xl shadow-lg"
    >
      <div className={`${colorClasses[color]} p-6`}>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <p className="text-sm font-medium opacity-90">{title}</p>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-3xl font-bold">
                {prefix}{formatValue(value)}{suffix}
              </span>
              {trend && (
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="flex items-center gap-1"
                >
                  {trend.isNeutral ? (
                    <Minus className="h-4 w-4" />
                  ) : trend.isPositive ? (
                    <TrendingUp className="h-4 w-4" />
                  ) : (
                    <TrendingDown className="h-4 w-4" />
                  )}
                  <span className="text-sm font-medium">
                    {trend.value}%
                  </span>
                </motion.div>
              )}
            </div>
            {description && (
              <p className="mt-2 text-xs opacity-75">{description}</p>
            )}
          </div>
          <div className={`rounded-xl ${iconBgClasses[color]} p-3`}>
            <Icon className="h-6 w-6" />
          </div>
        </div>
        
        <motion.div
          className="absolute bottom-0 left-0 right-0 h-1 bg-white/20"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          style={{ transformOrigin: 'left' }}
        />
      </div>
    </motion.div>
  );
};

export default MetricCard;