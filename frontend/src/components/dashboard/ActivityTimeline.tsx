import React from 'react';
import { motion } from 'framer-motion';
import { Clock, CreditCard, User, CheckCircle, XCircle, AlertCircle } from 'lucide-react';
import { format, formatDistanceToNow } from 'date-fns';

export interface ActivityItem {
  id: string;
  type: 'card_issued' | 'card_rejected' | 'user_registered' | 'status_update';
  title: string;
  description: string;
  timestamp: Date;
  user?: string;
  status?: 'success' | 'error' | 'warning' | 'info';
}

interface ActivityTimelineProps {
  activities: ActivityItem[];
  maxItems?: number;
}

const ActivityTimeline: React.FC<ActivityTimelineProps> = ({ 
  activities, 
  maxItems = 10 
}) => {
  const getIcon = (type: ActivityItem['type'], status?: ActivityItem['status']) => {
    switch (type) {
      case 'card_issued':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'card_rejected':
        return <XCircle className="h-5 w-5 text-red-500" />;
      case 'user_registered':
        return <User className="h-5 w-5 text-blue-500" />;
      case 'status_update':
        return status === 'warning' ? 
          <AlertCircle className="h-5 w-5 text-yellow-500" /> :
          <CreditCard className="h-5 w-5 text-purple-500" />;
      default:
        return <Clock className="h-5 w-5 text-gray-500" />;
    }
  };

  const getStatusColor = (type: ActivityItem['type'], status?: ActivityItem['status']) => {
    switch (type) {
      case 'card_issued':
        return 'border-green-200 bg-green-50';
      case 'card_rejected':
        return 'border-red-200 bg-red-50';
      case 'user_registered':
        return 'border-blue-200 bg-blue-50';
      case 'status_update':
        return status === 'warning' ? 
          'border-yellow-200 bg-yellow-50' : 
          'border-purple-200 bg-purple-50';
      default:
        return 'border-gray-200 bg-gray-50';
    }
  };

  const displayActivities = activities.slice(0, maxItems);

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900">Recent Activity</h3>
        <span className="text-sm text-gray-500">
          {activities.length} total events
        </span>
      </div>

      <div className="space-y-4">
        {displayActivities.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            No recent activity
          </div>
        ) : (
          displayActivities.map((activity, index) => (
            <motion.div
              key={activity.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              className="relative"
            >
              <div className="flex gap-4">
                <div className="relative">
                  <div className={`rounded-full p-2 ${getStatusColor(activity.type, activity.status)}`}>
                    {getIcon(activity.type, activity.status)}
                  </div>
                  {index < displayActivities.length - 1 && (
                    <div className="absolute top-full left-1/2 w-0.5 h-8 bg-gray-200 -translate-x-1/2" />
                  )}
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">
                        {activity.title}
                      </p>
                      <p className="text-xs text-gray-600 mt-0.5">
                        {activity.description}
                      </p>
                      {activity.user && (
                        <p className="text-xs text-gray-500 mt-1">
                          by {activity.user}
                        </p>
                      )}
                    </div>
                    <div className="text-xs text-gray-500 whitespace-nowrap">
                      <div title={format(activity.timestamp, 'PPpp')}>
                        {formatDistanceToNow(activity.timestamp, { addSuffix: true })}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))
        )}
      </div>

      {activities.length > maxItems && (
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="mt-4 w-full py-2 text-sm text-blue-600 hover:text-blue-700 font-medium transition-colors"
        >
          View all activity →
        </motion.button>
      )}
    </div>
  );
};

export default ActivityTimeline;