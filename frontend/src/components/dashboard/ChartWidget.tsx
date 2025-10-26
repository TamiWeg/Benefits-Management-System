import React, { useState } from 'react';
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, LineElement, PointElement, Title } from 'chart.js';
import { Doughnut, Bar, Line } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, LineElement, PointElement, Title);

interface ChartWidgetProps {
  title: string;
  subtitle?: string;
  data: any;
  options?: any;
  type: 'doughnut' | 'bar' | 'line';
  height?: number;
  actions?: React.ReactNode;
  loading?: boolean;
  error?: string;
  className?: string;
}

const ChartWidget: React.FC<ChartWidgetProps> = ({
  title,
  subtitle,
  data,
  options,
  type,
  height = 380,
  actions,
  loading = false,
  error,
  className = ''
}) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const renderChart = () => {
    const chartProps = { data, options };
    
    switch (type) {
      case 'doughnut':
        return <Doughnut {...chartProps} />;
      case 'bar':
        return <Bar {...chartProps} />;
      case 'line':
        return <Line {...chartProps} />;
      default:
        return <Bar {...chartProps} />;
    }
  };

  const LoadingSkeleton = () => (
    <div className="animate-pulse">
      <div className="flex items-center justify-between mb-6">
        <div>
          <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-48 mb-2"></div>
          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-32"></div>
        </div>
        <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-24"></div>
      </div>
      <div className="bg-gray-200 dark:bg-gray-700 rounded-2xl" style={{ height: `${height}px` }}></div>
    </div>
  );

  const ErrorState = () => (
    <div className="flex items-center justify-center" style={{ height: `${height}px` }}>
      <div className="text-center">
        <div className="text-red-500 text-4xl mb-4">📊</div>
        <h3 className="text-lg font-semibold text-red-600 dark:text-red-400 mb-2">Chart Error</h3>
        <p className="text-sm text-red-500 dark:text-red-400">{error}</p>
      </div>
    </div>
  );

  return (
    <div className={`group bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl rounded-3xl border border-white/20 dark:border-slate-700/50 shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden ${className}`}>
      <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      
      <div className="relative p-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl shadow-lg group-hover:scale-110 transition-transform duration-300">
              <span className="text-xl text-white drop-shadow-sm">
                {type === 'doughnut' ? '🎯' : type === 'bar' ? '📊' : '📈'}
              </span>
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors duration-300">
                {title}
              </h3>
              {subtitle && (
                <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                  {subtitle}
                </p>
              )}
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            {actions}
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="p-2 bg-white/70 dark:bg-slate-700/70 backdrop-blur-sm rounded-xl border border-white/20 dark:border-slate-600/50 shadow-sm hover:bg-white/90 dark:hover:bg-slate-700/90 transition-all duration-200 transform hover:scale-105"
              title={isExpanded ? 'Collapse' : 'Expand'}
            >
              <span className={`text-lg transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`}>
                🔽
              </span>
            </button>
          </div>
        </div>
        
        {!isExpanded ? (
          <div 
            className="bg-gradient-to-br from-slate-50/50 to-white/50 dark:from-slate-700/20 dark:to-slate-800/20 rounded-2xl p-4 border border-white/30 dark:border-slate-600/30" 
            style={{ height: `${height}px` }}
          >
            {loading ? (
              <LoadingSkeleton />
            ) : error ? (
              <ErrorState />
            ) : (
              renderChart()
            )}
          </div>
        ) : (
          <div className="space-y-4">
            <div 
              className="bg-gradient-to-br from-slate-50/50 to-white/50 dark:from-slate-700/20 dark:to-slate-800/20 rounded-2xl p-4 border border-white/30 dark:border-slate-600/30" 
              style={{ height: `${height * 1.5}px` }}
            >
              {loading ? (
                <div className="animate-pulse">
                  <div className="bg-gray-200 dark:bg-gray-700 rounded-2xl h-full"></div>
                </div>
              ) : error ? (
                <ErrorState />
              ) : (
                renderChart()
              )}
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-gradient-to-br from-blue-50/50 to-indigo-50/50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-xl p-4 border border-blue-200/30 dark:border-blue-700/30">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-lg">📊</span>
                  <span className="text-sm font-semibold text-blue-700 dark:text-blue-300">Data Points</span>
                </div>
                <p className="text-2xl font-bold text-blue-800 dark:text-blue-200">
                  {data?.datasets?.[0]?.data?.length || 0}
                </p>
              </div>
              
              <div className="bg-gradient-to-br from-emerald-50/50 to-green-50/50 dark:from-emerald-900/20 dark:to-green-900/20 rounded-xl p-4 border border-emerald-200/30 dark:border-emerald-700/30">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-lg">📈</span>
                  <span className="text-sm font-semibold text-emerald-700 dark:text-emerald-300">Max Value</span>
                </div>
                <p className="text-2xl font-bold text-emerald-800 dark:text-emerald-200">
                  {data?.datasets?.[0]?.data ? Math.max(...(data.datasets[0].data as number[])).toLocaleString() : '0'}
                </p>
              </div>
              
              <div className="bg-gradient-to-br from-purple-50/50 to-violet-50/50 dark:from-purple-900/20 dark:to-violet-900/20 rounded-xl p-4 border border-purple-200/30 dark:border-purple-700/30">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-lg">📊</span>
                  <span className="text-sm font-semibold text-purple-700 dark:text-purple-300">Total</span>
                </div>
                <p className="text-2xl font-bold text-purple-800 dark:text-purple-200">
                  {data?.datasets?.[0]?.data ? (data.datasets[0].data as number[]).reduce((a, b) => a + b, 0).toLocaleString() : '0'}
                </p>
              </div>
            </div>
          </div>
        )}
        
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 rounded-b-3xl"></div>
      </div>
    </div>
  );
};

export default ChartWidget;