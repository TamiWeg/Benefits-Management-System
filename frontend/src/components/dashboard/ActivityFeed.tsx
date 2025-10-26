import React, { useState, useEffect } from 'react';

interface Activity {
  id: string;
  type: 'card_issued' | 'beneficiary_added' | 'representative_action' | 'system_alert' | 'export' | 'login';
  title: string;
  description: string;
  timestamp: Date;
  user?: string;
  metadata?: Record<string, any>;
}

interface ActivityFeedProps {
  activities?: Activity[];
  maxItems?: number;
  realTime?: boolean;
  className?: string;
}

const ActivityFeed: React.FC<ActivityFeedProps> = ({
  activities = [],
  maxItems = 10,
  realTime = true,
  className = ''
}) => {
  const [displayActivities, setDisplayActivities] = useState<Activity[]>([]);
  const [isLive, setIsLive] = useState(realTime);

  useEffect(() => {
    if (activities.length > 0) {
      setDisplayActivities(activities.slice(0, maxItems));
    } else {
      const sampleActivities: Activity[] = [
        {
          id: '1',
          type: 'card_issued',
          title: 'Card Issued',
          description: 'New card issued for beneficiary John Doe',
          timestamp: new Date(Date.now() - 5 * 60 * 1000),
          user: 'Rep. Sarah Johnson'
        },
        {
          id: '2',
          type: 'beneficiary_added',
          title: 'Beneficiary Added',
          description: 'New beneficiary registered in the system',
          timestamp: new Date(Date.now() - 15 * 60 * 1000),
          user: 'Admin User'
        },
        {
          id: '3',
          type: 'representative_action',
          title: 'Rep Performance',
          description: 'Rep completed batch processing of 25 cards',
          timestamp: new Date(Date.now() - 30 * 60 * 1000),
          user: 'Rep. Michael Chen'
        },
        {
          id: '4',
          type: 'system_alert',
          title: 'System Alert',
          description: 'High pending card rate detected - review required',
          timestamp: new Date(Date.now() - 45 * 60 * 1000),
          user: 'System'
        },
        {
          id: '5',
          type: 'export',
          title: 'Data Export',
          description: 'Dashboard report exported to CSV',
          timestamp: new Date(Date.now() - 60 * 60 * 1000),
          user: 'Admin User'
        },
        {
          id: '6',
          type: 'login',
          title: 'User Login',
          description: 'Representative logged into the system',
          timestamp: new Date(Date.now() - 75 * 60 * 1000),
          user: 'Rep. Emily Davis'
        }
      ];
      setDisplayActivities(sampleActivities.slice(0, maxItems));
    }
  }, [activities, maxItems]);

  const getActivityIcon = (type: Activity['type']) => {
    switch (type) {
      case 'card_issued':
        return '💳';
      case 'beneficiary_added':
        return '👥';
      case 'representative_action':
        return '👨‍💼';
      case 'system_alert':
        return '⚠️';
      case 'export':
        return '📊';
      case 'login':
        return '🔐';
      default:
        return '📌';
    }
  };

  const getActivityColor = (type: Activity['type']) => {
    switch (type) {
      case 'card_issued':
        return 'from-emerald-500/10 to-green-500/10 border-emerald-200/50 dark:border-emerald-700/50';
      case 'beneficiary_added':
        return 'from-blue-500/10 to-indigo-500/10 border-blue-200/50 dark:border-blue-700/50';
      case 'representative_action':
        return 'from-purple-500/10 to-violet-500/10 border-purple-200/50 dark:border-purple-700/50';
      case 'system_alert':
        return 'from-amber-500/10 to-orange-500/10 border-amber-200/50 dark:border-amber-700/50';
      case 'export':
        return 'from-cyan-500/10 to-blue-500/10 border-cyan-200/50 dark:border-cyan-700/50';
      case 'login':
        return 'from-slate-500/10 to-gray-500/10 border-slate-200/50 dark:border-slate-700/50';
      default:
        return 'from-gray-500/10 to-slate-500/10 border-gray-200/50 dark:border-gray-700/50';
    }
  };

  const formatTimeAgo = (timestamp: Date) => {
    const now = new Date();
    const diffInSeconds = Math.floor((now.getTime() - timestamp.getTime()) / 1000);
    
    if (diffInSeconds < 60) {
      return 'Just now';
    } else if (diffInSeconds < 3600) {
      const minutes = Math.floor(diffInSeconds / 60);
      return `${minutes}m ago`;
    } else if (diffInSeconds < 86400) {
      const hours = Math.floor(diffInSeconds / 3600);
      return `${hours}h ago`;
    } else {
      const days = Math.floor(diffInSeconds / 86400);
      return `${days}d ago`;
    }
  };

  return (
    <div className={`bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl rounded-3xl border border-white/20 dark:border-slate-700/50 shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden ${className}`}>
      <div className="p-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="p-2 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl shadow-lg">
                <span className="text-xl text-white drop-shadow-sm">📈</span>
              </div>
              {isLive && (
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full animate-pulse border-2 border-white dark:border-slate-800"></div>
              )}
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                Activity Feed
              </h3>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-sm text-slate-600 dark:text-slate-400">
                  Real-time system events
                </span>
                {isLive && (
                  <div className="flex items-center gap-1.5 px-2 py-1 bg-gradient-to-r from-emerald-500/10 to-green-500/10 border border-emerald-500/20 rounded-full">
                    <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></div>
                    <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-300">LIVE</span>
                  </div>
                )}
              </div>
            </div>
          </div>
          
          <button
            onClick={() => setIsLive(!isLive)}
            className="p-2 bg-white/70 dark:bg-slate-700/70 backdrop-blur-sm rounded-xl border border-white/20 dark:border-slate-600/50 shadow-sm hover:bg-white/90 dark:hover:bg-slate-700/90 transition-all duration-200 transform hover:scale-105"
            title={isLive ? 'Pause live updates' : 'Enable live updates'}
          >
            <span className="text-lg">
              {isLive ? '⏸️' : '▶️'}
            </span>
          </button>
        </div>
        
        <div className="space-y-3 max-h-96 overflow-y-auto scrollbar-thin scrollbar-thumb-slate-300 dark:scrollbar-thumb-slate-600 scrollbar-track-transparent">
          {displayActivities.map((activity, index) => (
            <div
              key={activity.id}
              className={`group relative bg-gradient-to-r ${getActivityColor(activity.type)} backdrop-blur-sm rounded-2xl border p-4 hover:shadow-lg transition-all duration-300 transform hover:scale-[1.02]`}
              style={{
                animationDelay: `${index * 100}ms`,
                animation: 'fadeIn 0.5s ease-out forwards'
              }}
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  <div className="p-2 bg-white/20 dark:bg-black/20 rounded-xl backdrop-blur-sm group-hover:scale-110 transition-transform duration-300">
                    <span className="text-lg">{getActivityIcon(activity.type)}</span>
                  </div>
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="text-sm font-semibold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors duration-300">
                        {activity.title}
                      </h4>
                      <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                        {activity.description}
                      </p>
                      {activity.user && (
                        <div className="flex items-center gap-1 mt-2">
                          <span className="text-xs text-slate-500 dark:text-slate-400">by</span>
                          <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                            {activity.user}
                          </span>
                        </div>
                      )}
                    </div>
                    
                    <div className="flex flex-col items-end gap-1">
                      <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        {formatTimeAgo(activity.timestamp)}
                      </span>
                      <div className="w-1 h-1 bg-slate-400 dark:bg-slate-500 rounded-full"></div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
            </div>
          ))}
        </div>
        
        {displayActivities.length === 0 && (
          <div className="text-center py-8">
            <div className="text-4xl mb-4">📭</div>
            <h4 className="text-lg font-semibold text-slate-600 dark:text-slate-400 mb-2">
              No Recent Activity
            </h4>
            <p className="text-sm text-slate-500 dark:text-slate-500">
              Activity will appear here as events occur in the system
            </p>
          </div>
        )}
        
        <div className="mt-6 pt-4 border-t border-slate-200/50 dark:border-slate-700/50">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-500 dark:text-slate-400">
              Showing {displayActivities.length} of {maxItems} recent activities
            </span>
            <button className="text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors duration-200">
              View All →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ActivityFeed;