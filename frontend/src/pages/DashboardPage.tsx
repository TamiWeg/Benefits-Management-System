import React, { useEffect, useState } from 'react';
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title } from 'chart.js';
import { Doughnut, Bar } from 'react-chartjs-2';
import { dashboardService, CardIssuanceStatistics, RepresentativeProduction, UserStatistics } from '../services/dashboardService';
import { useAuth } from '../contexts/AuthContext';

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title);

const DashboardPage: React.FC = () => {
  const { user } = useAuth();
  const [cardStats, setCardStats] = useState<CardIssuanceStatistics | null>(null);
  const [representativeProduction, setRepresentativeProduction] = useState<RepresentativeProduction[]>([]);
  const [userStats, setUserStats] = useState<UserStatistics | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  useEffect(() => {
    fetchDashboardData();
    const interval = setInterval(fetchDashboardData, 300000); // Refresh every 5 minutes
    return () => clearInterval(interval);
  }, []);

  const fetchDashboardData = async () => {
    try {
      setError(null);
      const stats = await dashboardService.getDashboardStatistics();
      setCardStats(stats.cardIssuanceStats);
      setRepresentativeProduction(stats.representativeProduction);
      setUserStats(stats.userStats);
      setLastUpdated(new Date());
    } catch (err) {
      setError('Failed to load dashboard data');
      console.error('Dashboard error:', err);
    } finally {
      setLoading(false);
    }
  };

  const clearError = () => {
    setError(null);
  };

  const handleRefresh = () => {
    setLoading(true);
    fetchDashboardData();
  };

  // Chart configurations
  const cardIssuanceData = {
    labels: ['Cards Issued', 'Cards Pending'],
    datasets: [
      {
        data: [cardStats?.issuedCount || 0, cardStats?.notIssuedCount || 0],
        backgroundColor: ['#10b981', '#f59e0b'], // Green for issued, Orange for pending
        borderColor: ['#059669', '#d97706'],
        borderWidth: 2,
        hoverBackgroundColor: ['#059669', '#d97706'],
      },
    ],
  };

  const cardIssuanceOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom' as const,
        labels: {
          padding: 20,
          font: {
            size: 14,
            family: 'var(--font-family-primary)',
          },
        },
      },
      tooltip: {
        callbacks: {
          label: function(context: any) {
            const value = context.parsed || 0;
            const total = cardStats?.totalCount || 0;
            const percentage = total > 0 ? ((value / total) * 100).toFixed(1) : '0';
            return `${context.label}: ${value.toLocaleString()} (${percentage}%)`;
          }
        }
      }
    },
  };

  const filteredRepresentativeProduction = representativeProduction.filter(
    rep => rep.representativeName && rep.representativeName !== 'Unknown'
  );

  const representativeProductionData = {
    labels: filteredRepresentativeProduction.map(rep => rep.representativeName),
    datasets: [
      {
        label: 'Cards Produced',
        data: filteredRepresentativeProduction.map(rep => rep.cardsProduced),
        backgroundColor: filteredRepresentativeProduction.map((_, index) => {
          const colors = ['#1e40af', '#10b981', '#f59e0b', '#8b5cf6', '#ef4444', '#06b6d4', '#84cc16', '#f97316'];
          return colors[index % colors.length];
        }),
        borderColor: filteredRepresentativeProduction.map((_, index) => {
          const colors = ['#1e3a8a', '#059669', '#d97706', '#7c3aed', '#dc2626', '#0891b2', '#65a30d', '#ea580c'];
          return colors[index % colors.length];
        }),
        borderWidth: 2,
        borderRadius: 8,
        borderSkipped: false,
        hoverBackgroundColor: filteredRepresentativeProduction.map((_, index) => {
          const colors = ['#1e3a8a', '#059669', '#d97706', '#7c3aed', '#dc2626', '#0891b2', '#65a30d', '#ea580c'];
          return colors[index % colors.length];
        }),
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

  if (!user) return null;

  return (
    <div style={{ minHeight: '100vh' }}>
      {/* Header Section */}
      <div className="card" style={{
        background: 'rgba(255, 255, 255, 0.95)',
        backdropFilter: 'blur(10px)',
        boxShadow: 'var(--shadow-lg)',
        border: '1px solid rgba(255, 255, 255, 0.2)',
        marginBottom: 'var(--spacing-xl)'
      }}>
        <div className="card-body">
          <div className="flex justify-between items-start" style={{ marginBottom: 'var(--spacing-xl)' }}>
            <div>
              <h1 style={{
                fontSize: 'var(--font-size-4xl)',
                fontWeight: 700,
                color: 'var(--text-primary)',
                margin: '0 0 var(--spacing-sm)'
              }}>
                Dashboard
              </h1>
              <p style={{
                color: 'var(--text-secondary)',
                fontSize: 'var(--font-size-base)',
                margin: 0
              }}>
                Overview and analytics for the grant management system
              </p>
            </div>

            <div className="flex items-center gap-4">
              <button
                onClick={handleRefresh}
                disabled={loading}
                className="btn btn-primary"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 'var(--spacing-sm)'
                }}
              >
                <svg 
                  style={{ 
                    height: '20px', 
                    width: '20px',
                    animation: loading ? 'spin 1s linear infinite' : 'none'
                  }} 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                {loading ? 'Refreshing...' : 'Refresh'}
              </button>
            </div>
          </div>

          {/* Key Metrics */}
          <div className="flex flex-wrap justify-center gap-12">
            <div style={{ textAlign: 'center', minWidth: '150px' }}>
              <div style={{
                fontSize: 'var(--font-size-sm)',
                color: 'var(--text-secondary)',
                marginBottom: 'var(--spacing-xs)',
                fontWeight: 500
              }}>
                Total Beneficiaries
              </div>
              <div style={{
                fontSize: 'var(--font-size-3xl)',
                fontWeight: 700,
                color: 'var(--color-primary)',
                lineHeight: 1
              }}>
                {loading ? '---' : (cardStats?.totalCount?.toLocaleString() || 0)}
              </div>
            </div>
            
            <div style={{ textAlign: 'center', minWidth: '150px' }}>
              <div style={{
                fontSize: 'var(--font-size-sm)',
                color: 'var(--text-secondary)',
                marginBottom: 'var(--spacing-xs)',
                fontWeight: 500
              }}>
                Cards Issued
              </div>
              <div style={{
                fontSize: 'var(--font-size-3xl)',
                fontWeight: 700,
                color: 'var(--color-accent)',
                lineHeight: 1
              }}>
                {loading ? '---' : (cardStats?.issuedCount?.toLocaleString() || 0)}
              </div>
            </div>
            
            <div style={{ textAlign: 'center', minWidth: '150px' }}>
              <div style={{
                fontSize: 'var(--font-size-sm)',
                color: 'var(--text-secondary)',
                marginBottom: 'var(--spacing-xs)',
                fontWeight: 500
              }}>
                Pending Cards
              </div>
              <div style={{
                fontSize: 'var(--font-size-3xl)',
                fontWeight: 700,
                color: 'var(--color-secondary)',
                lineHeight: 1
              }}>
                {loading ? '---' : (cardStats?.notIssuedCount?.toLocaleString() || 0)}
              </div>
            </div>
            
            <div style={{ textAlign: 'center', minWidth: '150px' }}>
              <div style={{
                fontSize: 'var(--font-size-sm)',
                color: 'var(--text-secondary)',
                marginBottom: 'var(--spacing-xs)',
                fontWeight: 500
              }}>
                Total Users
              </div>
              <div style={{
                fontSize: 'var(--font-size-3xl)',
                fontWeight: 700,
                color: 'var(--color-primary-light)',
                lineHeight: 1
              }}>
                {loading ? '---' : (userStats?.totalUsers || 0)}
              </div>
            </div>
            
            <div style={{ textAlign: 'center', minWidth: '150px' }}>
              <div style={{
                fontSize: 'var(--font-size-sm)',
                color: 'var(--text-secondary)',
                marginBottom: 'var(--spacing-xs)',
                fontWeight: 500
              }}>
                Active Administrators
              </div>
              <div style={{
                fontSize: 'var(--font-size-3xl)',
                fontWeight: 700,
                color: 'var(--color-error)',
                lineHeight: 1
              }}>
                {loading ? '---' : (userStats?.activeAdmins || 0)}
              </div>
            </div>
          </div>

          {/* Last Updated Info */}
          {lastUpdated && (
            <div style={{ 
              textAlign: 'right', 
              marginTop: 'var(--spacing-lg)',
              fontSize: 'var(--font-size-sm)',
              color: 'var(--text-secondary)'
            }}>
              Last updated: {lastUpdated.toLocaleTimeString()}
            </div>
          )}
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div style={{
          background: 'rgba(239, 68, 68, 0.1)',
          color: 'var(--color-error)',
          padding: 'var(--spacing-lg)',
          borderRadius: 'var(--border-radius-lg)',
          border: '1px solid rgba(239, 68, 68, 0.2)',
          marginBottom: 'var(--spacing-xl)'
        }}>
          <div className="flex items-center">
            <svg style={{ height: '20px', width: '20px', marginRight: 'var(--spacing-md)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <div style={{ flex: 1 }}>
              <p style={{ fontSize: 'var(--font-size-sm)', margin: 0 }}>{error}</p>
            </div>
            <button
              onClick={clearError}
              style={{
                color: 'var(--color-error)',
                background: 'transparent',
                border: 'none',
                cursor: 'pointer',
                padding: 'var(--spacing-xs)',
                marginLeft: 'var(--spacing-lg)'
              }}
            >
              <svg style={{ height: '20px', width: '20px' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      )}

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Card Issuance Chart */}
        <div className="card" style={{
          background: 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(10px)',
          boxShadow: 'var(--shadow-lg)',
          border: '1px solid rgba(255, 255, 255, 0.2)'
        }}>
          <div className="card-header">
            <h2 style={{
              fontSize: 'var(--font-size-xl)',
              fontWeight: 600,
              color: 'var(--text-primary)',
              margin: 0
            }}>
              Card Issuance Status
            </h2>
          </div>
          <div className="card-body">
            {loading ? (
              <div style={{ 
                height: '300px', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                background: 'var(--color-gray-100)',
                borderRadius: 'var(--border-radius)',
                animation: 'pulse 2s infinite'
              }}>
                <span style={{ color: 'var(--text-secondary)' }}>Loading chart...</span>
              </div>
            ) : (
              <div style={{ height: '300px' }}>
                <Doughnut data={cardIssuanceData} options={cardIssuanceOptions} />
              </div>
            )}
          </div>
        </div>

        {/* Representative Performance Chart */}
        <div className="card" style={{
          background: 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(10px)',
          boxShadow: 'var(--shadow-lg)',
          border: '1px solid rgba(255, 255, 255, 0.2)'
        }}>
          <div className="card-header">
            <h2 style={{
              fontSize: 'var(--font-size-xl)',
              fontWeight: 600,
              color: 'var(--text-primary)',
              margin: 0
            }}>
              Representative Performance
            </h2>
          </div>
          <div className="card-body">
            {loading ? (
              <div style={{ 
                height: '300px', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                background: 'var(--color-gray-100)',
                borderRadius: 'var(--border-radius)',
                animation: 'pulse 2s infinite'
              }}>
                <span style={{ color: 'var(--text-secondary)' }}>Loading chart...</span>
              </div>
            ) : filteredRepresentativeProduction.length === 0 ? (
              <div style={{ 
                height: '300px', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                color: 'var(--text-secondary)'
              }}>
                No representative data available
              </div>
            ) : (
              <div style={{ height: '300px' }}>
                <Bar data={representativeProductionData} options={representativeProductionOptions} />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="card" style={{
        background: 'rgba(255, 255, 255, 0.95)',
        backdropFilter: 'blur(10px)',
        boxShadow: 'var(--shadow-lg)',
        border: '1px solid rgba(255, 255, 255, 0.2)',
        marginTop: 'var(--spacing-xl)'
      }}>
        <div className="card-header">
          <h2 style={{
            fontSize: 'var(--font-size-xl)',
            fontWeight: 600,
            color: 'var(--text-primary)',
            margin: 0
          }}>
            Quick Actions
          </h2>
        </div>
        <div className="card-body">
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="/beneficiaries"
              className="btn btn-outline"
              style={{
                textDecoration: 'none',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: 'var(--spacing-lg)',
                flexDirection: 'column',
                gap: 'var(--spacing-sm)',
                height: '120px',
                minWidth: '180px',
                flex: '1 1 180px',
                maxWidth: '220px'
              }}
            >
              <div style={{ fontSize: '2rem' }}>👥</div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontWeight: 600 }}>Manage Beneficiaries</div>
                <div style={{ fontSize: 'var(--font-size-sm)', opacity: 0.7 }}>
                  View and manage beneficiaries
                </div>
              </div>
            </a>

            <a
              href="/card-association"
              className="btn btn-outline"
              style={{
                textDecoration: 'none',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: 'var(--spacing-lg)',
                flexDirection: 'column',
                gap: 'var(--spacing-sm)',
                height: '120px',
                minWidth: '180px',
                flex: '1 1 180px',
                maxWidth: '220px'
              }}
            >
              <div style={{ fontSize: '2rem' }}>💳</div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontWeight: 600 }}>Card Association</div>
                <div style={{ fontSize: 'var(--font-size-sm)', opacity: 0.7 }}>
                  Associate cards with beneficiaries
                </div>
              </div>
            </a>

            <a
              href="/users"
              className="btn btn-outline"
              style={{
                textDecoration: 'none',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: 'var(--spacing-lg)',
                flexDirection: 'column',
                gap: 'var(--spacing-sm)',
                height: '120px',
                minWidth: '180px',
                flex: '1 1 180px',
                maxWidth: '220px'
              }}
            >
              <div style={{ fontSize: '2rem' }}>👨‍💼</div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontWeight: 600 }}>User Management</div>
                <div style={{ fontSize: 'var(--font-size-sm)', opacity: 0.7 }}>
                  Manage system users
                </div>
              </div>
            </a>

            <button
              onClick={handleRefresh}
              className="btn btn-outline"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: 'var(--spacing-lg)',
                flexDirection: 'column',
                gap: 'var(--spacing-sm)',
                height: '120px',
                minWidth: '180px',
                flex: '1 1 180px',
                maxWidth: '220px'
              }}
            >
              <div style={{ fontSize: '2rem' }}>📊</div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontWeight: 600 }}>Refresh Data</div>
                <div style={{ fontSize: 'var(--font-size-sm)', opacity: 0.7 }}>
                  Update dashboard statistics
                </div>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;