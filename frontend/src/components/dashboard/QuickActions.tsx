import React from 'react';

interface QuickAction {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: 'blue' | 'green' | 'purple' | 'orange' | 'red' | 'indigo';
  onClick: () => void;
  disabled?: boolean;
  badge?: string;
}

interface QuickActionsProps {
  actions?: QuickAction[];
  className?: string;
}

const QuickActions: React.FC<QuickActionsProps> = ({
  actions,
  className = ''
}) => {
  const defaultActions: QuickAction[] = [
    {
      id: 'add-beneficiary',
      title: 'Add Beneficiary',
      description: 'Register new beneficiary',
      icon: '👥',
      color: 'blue',
      onClick: () => console.log('Add beneficiary'),
    },
    {
      id: 'issue-card',
      title: 'Issue Card',
      description: 'Issue new card to beneficiary',
      icon: '💳',
      color: 'green',
      onClick: () => console.log('Issue card'),
    },
    {
      id: 'manage-reps',
      title: 'Manage Reps',
      description: 'View representative performance',
      icon: '👨‍💼',
      color: 'purple',
      onClick: () => console.log('Manage reps'),
    },
    {
      id: 'export-data',
      title: 'Export Data',
      description: 'Generate reports and exports',
      icon: '📊',
      color: 'orange',
      onClick: () => console.log('Export data'),
    },
    {
      id: 'system-settings',
      title: 'Settings',
      description: 'Configure system preferences',
      icon: '⚙️',
      color: 'indigo',
      onClick: () => console.log('Settings'),
    },
    {
      id: 'bulk-import',
      title: 'Bulk Import',
      description: 'Import beneficiaries from file',
      icon: '📁',
      color: 'red',
      onClick: () => console.log('Bulk import'),
      badge: 'New'
    }
  ];

  const displayActions = actions || defaultActions;

  const getColorClasses = (color: QuickAction['color']) => {
    const colors = {
      blue: {
        bg: 'from-blue-50 via-white to-cyan-50 dark:from-blue-950/80 dark:via-slate-900/80 dark:to-cyan-950/80',
        border: 'border-blue-200/50 dark:border-blue-700/50',
        icon: 'from-blue-500 to-indigo-600',
        text: 'text-blue-700 dark:text-blue-300',
        hover: 'hover:from-blue-100 hover:to-cyan-100 dark:hover:from-blue-900/60 dark:hover:to-cyan-900/60'
      },
      green: {
        bg: 'from-emerald-50 via-white to-green-50 dark:from-emerald-950/80 dark:via-slate-900/80 dark:to-green-950/80',
        border: 'border-emerald-200/50 dark:border-emerald-700/50',
        icon: 'from-emerald-500 to-green-600',
        text: 'text-emerald-700 dark:text-emerald-300',
        hover: 'hover:from-emerald-100 hover:to-green-100 dark:hover:from-emerald-900/60 dark:hover:to-green-900/60'
      },
      purple: {
        bg: 'from-purple-50 via-white to-violet-50 dark:from-purple-950/80 dark:via-slate-900/80 dark:to-violet-950/80',
        border: 'border-purple-200/50 dark:border-purple-700/50',
        icon: 'from-purple-500 to-violet-600',
        text: 'text-purple-700 dark:text-purple-300',
        hover: 'hover:from-purple-100 hover:to-violet-100 dark:hover:from-purple-900/60 dark:hover:to-violet-900/60'
      },
      orange: {
        bg: 'from-orange-50 via-white to-amber-50 dark:from-orange-950/80 dark:via-slate-900/80 dark:to-amber-950/80',
        border: 'border-orange-200/50 dark:border-orange-700/50',
        icon: 'from-orange-500 to-amber-600',
        text: 'text-orange-700 dark:text-orange-300',
        hover: 'hover:from-orange-100 hover:to-amber-100 dark:hover:from-orange-900/60 dark:hover:to-amber-900/60'
      },
      red: {
        bg: 'from-red-50 via-white to-rose-50 dark:from-red-950/80 dark:via-slate-900/80 dark:to-rose-950/80',
        border: 'border-red-200/50 dark:border-red-700/50',
        icon: 'from-red-500 to-rose-600',
        text: 'text-red-700 dark:text-red-300',
        hover: 'hover:from-red-100 hover:to-rose-100 dark:hover:from-red-900/60 dark:hover:to-rose-900/60'
      },
      indigo: {
        bg: 'from-indigo-50 via-white to-blue-50 dark:from-indigo-950/80 dark:via-slate-900/80 dark:to-blue-950/80',
        border: 'border-indigo-200/50 dark:border-indigo-700/50',
        icon: 'from-indigo-500 to-blue-600',
        text: 'text-indigo-700 dark:text-indigo-300',
        hover: 'hover:from-indigo-100 hover:to-blue-100 dark:hover:from-indigo-900/60 dark:hover:to-blue-900/60'
      }
    };
    return colors[color];
  };

  return (
    <div className={`bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl rounded-3xl border border-white/20 dark:border-slate-700/50 shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden ${className}`}>
      <div className="p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl shadow-lg">
            <span className="text-xl text-white drop-shadow-sm">⚡</span>
          </div>
          <div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">
              Quick Actions
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
              Frequently used shortcuts and tools
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {displayActions.map((action) => {
            const colors = getColorClasses(action.color);
            
            return (
              <button
                key={action.id}
                onClick={action.onClick}
                disabled={action.disabled}
                className={`group relative bg-gradient-to-br ${colors.bg} ${colors.hover} backdrop-blur-sm rounded-2xl border ${colors.border} p-6 transition-all duration-300 transform hover:scale-105 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none overflow-hidden`}
              >
                {action.badge && (
                  <div className="absolute top-3 right-3 px-2 py-1 bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs font-bold rounded-full shadow-lg">
                    {action.badge}
                  </div>
                )}
                
                <div className="flex flex-col items-center text-center">
                  <div className="relative mb-4">
                    <div className={`absolute inset-0 bg-gradient-to-r ${colors.icon} rounded-2xl blur opacity-30 group-hover:opacity-50 transition-opacity duration-300`}></div>
                    <div className={`relative p-4 bg-gradient-to-br ${colors.icon} rounded-2xl shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                      <span className="text-2xl text-white drop-shadow-sm">
                        {action.icon}
                      </span>
                    </div>
                  </div>
                  
                  <h4 className={`text-sm font-semibold ${colors.text} mb-2 group-hover:scale-105 transition-transform duration-300`}>
                    {action.title}
                  </h4>
                  
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {action.description}
                  </p>
                </div>
                
                <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${colors.icon} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 rounded-b-2xl`}></div>
              </button>
            );
          })}
        </div>

        <div className="mt-6 pt-4 border-t border-slate-200/50 dark:border-slate-700/50">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-500 dark:text-slate-400">
              {displayActions.length} actions available
            </span>
            <button className="text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors duration-200">
              Customize →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuickActions;