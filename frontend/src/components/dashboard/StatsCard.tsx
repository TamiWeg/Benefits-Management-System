import React from 'react';

interface StatsCardProps {
  title: string;
  value: string | number;
  change?: number;
  changeType?: 'increase' | 'decrease' | 'neutral';
  icon: string;
  color: 'blue' | 'green' | 'orange' | 'purple' | 'red' | 'indigo';
  description?: string;
  loading?: boolean;
}

const StatsCard: React.FC<StatsCardProps> = ({
  title,
  value,
  change,
  changeType = 'neutral',
  icon,
  color,
  description,
  loading = false
}) => {
  const colorClasses = {
    blue: {
      gradient: 'from-blue-50 via-white to-cyan-50 dark:from-blue-950/80 dark:via-slate-900/80 dark:to-cyan-950/80',
      border: 'border-blue-200 dark:border-blue-800',
      iconBg: 'from-blue-500 to-indigo-600',
      textGradient: 'from-blue-600 via-indigo-600 to-blue-800',
      accent: 'from-blue-500 via-indigo-500 to-cyan-500'
    },
    green: {
      gradient: 'from-emerald-50 via-white to-green-50 dark:from-emerald-950/80 dark:via-slate-900/80 dark:to-green-950/80',
      border: 'border-emerald-200 dark:border-emerald-800',
      iconBg: 'from-emerald-500 to-green-600',
      textGradient: 'from-emerald-600 via-green-600 to-emerald-800',
      accent: 'from-emerald-500 via-green-500 to-teal-500'
    },
    orange: {
      gradient: 'from-orange-50 via-white to-amber-50 dark:from-orange-950/80 dark:via-slate-900/80 dark:to-amber-950/80',
      border: 'border-orange-200 dark:border-orange-800',
      iconBg: 'from-orange-500 to-amber-600',
      textGradient: 'from-orange-600 via-amber-600 to-orange-800',
      accent: 'from-orange-500 via-amber-500 to-yellow-500'
    },
    purple: {
      gradient: 'from-purple-50 via-white to-violet-50 dark:from-purple-950/80 dark:via-slate-900/80 dark:to-violet-950/80',
      border: 'border-purple-200 dark:border-purple-800',
      iconBg: 'from-purple-500 to-violet-600',
      textGradient: 'from-purple-600 via-violet-600 to-purple-800',
      accent: 'from-purple-500 via-violet-500 to-indigo-500'
    },
    red: {
      gradient: 'from-red-50 via-white to-rose-50 dark:from-red-950/80 dark:via-slate-900/80 dark:to-rose-950/80',
      border: 'border-red-200 dark:border-red-800',
      iconBg: 'from-red-500 to-rose-600',
      textGradient: 'from-red-600 via-rose-600 to-red-800',
      accent: 'from-red-500 via-rose-500 to-pink-500'
    },
    indigo: {
      gradient: 'from-indigo-50 via-white to-blue-50 dark:from-indigo-950/80 dark:via-slate-900/80 dark:to-blue-950/80',
      border: 'border-indigo-200 dark:border-indigo-800',
      iconBg: 'from-indigo-500 to-blue-600',
      textGradient: 'from-indigo-600 via-blue-600 to-indigo-800',
      accent: 'from-indigo-500 via-blue-500 to-cyan-500'
    }
  };

  const changeColors = {
    increase: 'text-emerald-600 dark:text-emerald-400',
    decrease: 'text-red-600 dark:text-red-400',
    neutral: 'text-slate-600 dark:text-slate-400'
  };

  const changeIcons = {
    increase: '↗️',
    decrease: '↘️',
    neutral: '→'
  };

  const theme = colorClasses[color];

  if (loading) {
    return (
      <div className="group relative overflow-hidden animate-pulse">
        <div className="absolute -inset-0.5 bg-gradient-to-r from-gray-400 via-gray-500 to-gray-400 rounded-3xl blur opacity-20"></div>
        <div className="relative bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-900 backdrop-blur-2xl rounded-3xl border border-gray-300 dark:border-gray-700 shadow-2xl p-8">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-4">
                <div className="relative">
                  <div className="relative p-2 bg-gray-300 dark:bg-gray-700 rounded-xl">
                    <div className="w-5 h-5 bg-gray-400 dark:bg-gray-600 rounded"></div>
                  </div>
                </div>
                <div className="flex flex-col">
                  <div className="h-3 bg-gray-300 dark:bg-gray-700 rounded w-20 mb-2"></div>
                  <div className="h-2 bg-gray-300 dark:bg-gray-700 rounded w-16"></div>
                </div>
              </div>
              
              <div className="mb-4">
                <div className="h-10 bg-gray-300 dark:bg-gray-700 rounded w-24 mb-2"></div>
                <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-16"></div>
              </div>
              
              <div className="h-3 bg-gray-300 dark:bg-gray-700 rounded w-32"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="group relative overflow-hidden">
      <div className={`absolute -inset-0.5 bg-gradient-to-r ${theme.accent} rounded-3xl blur opacity-20 group-hover:opacity-40 transition duration-1000 group-hover:duration-200`}></div>
      
      <div className={`relative bg-gradient-to-br ${theme.gradient} backdrop-blur-2xl rounded-3xl border ${theme.border} shadow-2xl hover:shadow-3xl transition-all duration-500 transform hover:scale-105 hover:-translate-y-1`}>
        <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        
        <div className="absolute top-4 right-4 w-20 h-20 bg-gradient-to-br from-white/10 to-black/10 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
        <div className="absolute bottom-6 left-6 w-16 h-16 bg-gradient-to-br from-white/10 to-black/10 rounded-full blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-700 delay-200"></div>
        
        <div className="relative p-8">
          <div className="flex items-start justify-between mb-6">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-4">
                <div className="relative">
                  <div className={`absolute inset-0 bg-gradient-to-r ${theme.iconBg} rounded-xl blur opacity-50 group-hover:opacity-75 transition-opacity duration-300`}></div>
                  <div className={`relative p-2 bg-gradient-to-br ${theme.iconBg} rounded-xl shadow-lg`}>
                    <span className="text-lg text-white drop-shadow-sm">{icon}</span>
                  </div>
                </div>
                <div className="flex flex-col">
                  <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-1">
                    {title}
                  </p>
                  {description && (
                    <p className="text-sm font-semibold text-slate-600 dark:text-slate-300">
                      {description}
                    </p>
                  )}
                </div>
              </div>
              
              <div className="mb-4">
                <div className="flex items-baseline gap-2">
                  <p className={`text-4xl font-black bg-gradient-to-br ${theme.textGradient} bg-clip-text text-transparent leading-none`}>
                    {typeof value === 'number' ? value.toLocaleString() : value}
                  </p>
                  
                  {change !== undefined && (
                    <div className="flex items-center gap-1 px-2 py-1 bg-white/20 dark:bg-black/20 rounded-lg backdrop-blur-sm">
                      <span className="text-sm">{changeIcons[changeType]}</span>
                      <span className={`text-xs font-semibold ${changeColors[changeType]}`}>
                        {Math.abs(change)}%
                      </span>
                    </div>
                  )}
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
                  <span className="text-xs">📊</span>
                  <span className="text-xs font-medium">Real-time data</span>
                </div>
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse shadow-lg"></div>
              </div>
            </div>
          </div>
          
          <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${theme.accent} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 rounded-b-3xl`}></div>
        </div>
      </div>
    </div>
  );
};

export default StatsCard;