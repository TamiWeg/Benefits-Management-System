import React, { useState, useEffect } from 'react';
import { 
  StatsCard, 
  ChartWidget, 
  ActivityFeed, 
  QuickActions 
} from '../components/dashboard';
import { dashboardService, CardIssuanceStatistics, RepresentativeProduction, UserStatistics } from '../services/dashboardService';

const EnhancedDashboard: React.FC = () => {
  const [cardStats, setCardStats] = useState<CardIssuanceStatistics | null>(null);
  const [representativeProduction, setRepresentativeProduction] = useState<RepresentativeProduction[]>([]);
  const [userStats, setUserStats] = useState<UserStatistics | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isDarkMode, setIsDarkMode] = useState(() => {
    return localStorage.getItem('theme') === 'dark' || 
           (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches);
  });

  useEffect(() => {
    fetchDashboardData();
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDarkMode);
    localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
  }, [isDarkMode]);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const stats = await dashboardService.getDashboardStatistics();
      setCardStats(stats.cardIssuanceStats);
      setRepresentativeProduction(stats.representativeProduction);
      setUserStats(stats.userStats);
    } catch (err) {
      setError('Failed to load dashboard data');
      console.error('Dashboard error:', err);
    } finally {
      setLoading(false);
    }
  };

  const cardIssuanceData = {
    labels: ['Issued', 'Not Issued'],
    datasets: [
      {
        data: [cardStats?.issuedCount || 0, cardStats?.notIssuedCount || 0],
        backgroundColor: ['#10b981', '#ef4444'],
        borderColor: ['#059669', '#dc2626'],
        borderWidth: 2,
        hoverBackgroundColor: ['#059669', '#dc2626'],
        hoverBorderColor: ['#047857', '#b91c1c'],
        hoverBorderWidth: 3,
      },
    ],
  };

  const cardIssuanceOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom' as const,
      },
      title: {
        display: true,
        text: 'Card Issuance Status',
        font: {
          size: 16,
        },
      },
      tooltip: {
        callbacks: {
          label: function(context: any) {
            const label = context.label || '';
            const value = context.parsed || 0;
            const total = cardStats?.totalCount || 0;
            const percentage = total > 0 ? ((value / total) * 100).toFixed(1) : '0';
            return `${label}: ${value} (${percentage}%)`;
          }
        }
      }
    },
  };

  const filteredRepresentativeProduction = representativeProduction.filter(rep => rep.representativeName && rep.representativeName !== 'Unknown');
  
  const representativeProductionData = {
    labels: filteredRepresentativeProduction.map(rep => rep.representativeName),
    datasets: [
      {
        label: 'Cards Produced',
        data: filteredRepresentativeProduction.map(rep => rep.cardsProduced),
        backgroundColor: '#3b82f6',
        borderColor: '#2563eb',
        borderWidth: 2,
        borderRadius: 8,
        borderSkipped: false,
        hoverBackgroundColor: '#2563eb',
        hoverBorderColor: '#1d4ed8',
      },
    ],
  };

  const representativeProductionOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      title: {
        display: true,
        text: 'Cards Produced by Representative',
        font: {
          size: 16,
        },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          stepSize: 1,
        },
      },
    },
  };

  const quickActions = [
    {
      id: 'add-beneficiary',
      title: 'Add Beneficiary',
      description: 'Register new beneficiary',
      icon: '👥',
      color: 'blue' as const,
      onClick: () => window.location.href = '/beneficiaries',
    },
    {
      id: 'issue-card',
      title: 'Issue Card',
      description: 'Issue new card to beneficiary',
      icon: '💳',
      color: 'green' as const,
      onClick: () => window.location.href = '/card-association',
    },
    {
      id: 'manage-users',
      title: 'Manage Users',
      description: 'View and manage system users',
      icon: '👨‍💼',
      color: 'purple' as const,
      onClick: () => window.location.href = '/users',
    },
    {
      id: 'view-reports',
      title: 'View Reports',
      description: 'Generate and view reports',
      icon: '📊',
      color: 'orange' as const,
      onClick: () => console.log('View reports'),
    }
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-cyan-50 dark:from-slate-900 dark:via-indigo-950 dark:to-slate-900 p-8">
        <div className="max-w-8xl mx-auto">
          <div className="animate-pulse">
            <div className="h-12 bg-gray-200 dark:bg-gray-700 rounded w-64 mb-8"></div>
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-8 mb-8">
              {[...Array(4)].map((_, i) => (
                <StatsCard
                  key={i}
                  title=""
                  value=""
                  icon=""
                  color="blue"
                  loading={true}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-cyan-50 dark:from-slate-900 dark:via-indigo-950 dark:to-slate-900 p-8">
        <div className="max-w-8xl mx-auto">
          <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
            <div className="text-red-600 text-6xl mb-4">⚠️</div>
            <h2 className="text-xl font-semibold text-red-800 mb-2">Dashboard Error</h2>
            <p className="text-red-600 mb-4">{error}</p>
            <button
              onClick={fetchDashboardData}
              className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition-colors"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  const completionRate = cardStats?.totalCount ? Math.round((cardStats.issuedCount / cardStats.totalCount) * 100) : 0;
  const avgCardsPerRep = filteredRepresentativeProduction.length > 0 
    ? Math.round(filteredRepresentativeProduction.reduce((sum, rep) => sum + rep.cardsProduced, 0) / filteredRepresentativeProduction.length)
    : 0;

  return (
    <div className="min-h-screen relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 via-white to-cyan-50 dark:from-slate-900 dark:via-indigo-950 dark:to-slate-900"></div>
        <div className="absolute inset-0 bg-gradient-to-tr from-blue-50/40 via-transparent to-purple-50/40 dark:from-blue-900/20 dark:via-transparent dark:to-purple-900/20"></div>
        <div className="absolute top-20 left-20 w-72 h-72 bg-gradient-to-r from-blue-400/10 to-purple-400/10 rounded-full mix-blend-multiply filter blur-xl animate-pulse"></div>
        <div className="absolute top-40 right-20 w-72 h-72 bg-gradient-to-r from-purple-400/10 to-pink-400/10 rounded-full mix-blend-multiply filter blur-xl animate-pulse delay-700"></div>
        <div className="absolute -bottom-8 left-1/2 w-96 h-96 bg-gradient-to-r from-indigo-400/10 to-cyan-400/10 rounded-full mix-blend-multiply filter blur-xl animate-pulse delay-1000"></div>
      </div>
      
      <div className="relative z-10 p-8 max-w-8xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center mb-12 gap-8">
          <div className="flex items-center gap-6">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 rounded-3xl blur opacity-25 group-hover:opacity-40 transition duration-1000"></div>
              <div className="relative p-4 bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-600 rounded-3xl shadow-2xl">
                <div className="text-3xl text-white drop-shadow-lg">📊</div>
              </div>
            </div>
            <div>
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-5xl font-black bg-gradient-to-r from-slate-900 via-blue-900 to-indigo-900 dark:from-white dark:via-blue-100 dark:to-indigo-100 bg-clip-text text-transparent leading-tight">
                  Enhanced Dashboard
                </h1>
                <div className="px-3 py-1 bg-gradient-to-r from-emerald-500/10 to-teal-500/10 border border-emerald-500/20 rounded-full">
                  <div className="flex items-center gap-1.5">
                    <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                    <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-300">LIVE</span>
                  </div>
                </div>
              </div>
              <p className="text-lg text-slate-600 dark:text-slate-400 font-medium">
                Advanced analytics and performance insights
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="relative p-3 bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl rounded-2xl border border-white/30 dark:border-slate-700/50 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110 group overflow-hidden"
              title={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-yellow-400/20 to-orange-400/20 dark:from-blue-400/20 dark:to-indigo-400/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <span className="relative text-xl group-hover:scale-110 transition-transform duration-300">{isDarkMode ? '☀️' : '🌙'}</span>
            </button>
            
            <button
              onClick={fetchDashboardData}
              className="group relative px-6 py-2.5 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-600 hover:from-blue-600 hover:via-indigo-600 hover:to-purple-700 text-white font-semibold rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="relative flex items-center gap-2">
                <span className="text-lg group-hover:rotate-180 transition-transform duration-500">↻</span>
                <span>Refresh</span>
              </div>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-8 mb-12">
          <StatsCard
            title="Total Beneficiaries"
            value={cardStats?.totalCount || 0}
            icon="👥"
            color="blue"
            description="Registered users"
            change={5.2}
            changeType="increase"
          />
          
          <StatsCard
            title="Cards Issued"
            value={cardStats?.issuedCount || 0}
            icon="💳"
            color="green"
            description="Successfully issued"
            change={completionRate}
            changeType="increase"
          />
          
          <StatsCard
            title="Pending Cards"
            value={cardStats?.notIssuedCount || 0}
            icon="⚠️"
            color="orange"
            description="Awaiting issuance"
            change={-2.1}
            changeType="decrease"
          />
          
          <StatsCard
            title="Total Users"
            value={userStats?.totalUsers || 0}
            icon="👨‍💼"
            color="purple"
            description="System users"
            change={0}
            changeType="increase"
          />

          <StatsCard
            title="Administrators"
            value={userStats?.activeAdmins || 0}
            icon="👑"
            color="red"
            description="Active managers"
            change={0}
            changeType="increase"
          />
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 mb-8">
          <ChartWidget
            title="Card Issuance Distribution"
            subtitle="Current status breakdown"
            data={cardIssuanceData}
            options={cardIssuanceOptions}
            type="doughnut"
            height={320}
          />
          
          <ChartWidget
            title="Representative Performance"
            subtitle="Cards produced by representative"
            data={representativeProductionData}
            options={representativeProductionOptions}
            type="bar"
            height={320}
          />
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
          <ActivityFeed className="h-fit" />
          <QuickActions actions={quickActions} />
        </div>
      </div>
    </div>
  );
};

export default EnhancedDashboard;