import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { UserRole } from '../../types/user';

const Sidebar: React.FC = () => {
  const location = useLocation();
  const { user } = useAuth();

  const menuItems = [
    {
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
      label: 'Dashboard',
      path: 'dashboard',
      roles: null,
      description: 'View system statistics and reports',
    },
    {
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
      label: 'Beneficiary Management',
      path: 'beneficiaries',
      roles: [UserRole.Manager, UserRole.Coordinator, UserRole.Clerk],
      description: 'Manage beneficiaries and their information',
    },
    {
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 9h3.75M15 12h3.75M15 15h3.75M4.5 19.5h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 19.5zm6-10.125a1.875 1.875 0 11-3.75 0 1.875 1.875 0 013.75 0z" />
        </svg>
      ),
      label: 'Card Association',
      path: 'card-association',
      roles: [UserRole.Manager, UserRole.Coordinator, UserRole.Clerk],
      description: 'Associate cards with eligible beneficiaries',
    },
    {
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
        </svg>
      ),
      label: 'User Management',
      path: 'users',
      roles: [UserRole.Manager, UserRole.Coordinator, UserRole.Clerk],
      description: 'Manage system users and permissions',
    },
  ];

  // Filter menu items based on user role
  const filteredMenuItems = menuItems.filter(item => 
    !item.roles || item.roles.includes(user?.role as UserRole)
  );

  return (
    <div className="sidebar-fixed" style={{
      background: 'var(--bg-surface)',
      boxShadow: 'var(--shadow-xl)',
      borderRight: '1px solid var(--color-gray-200)',
      display: 'flex',
      flexDirection: 'column'
    }}>
      {/* Header */}
      <div style={{
        padding: 'var(--spacing-xl)',
        borderBottom: '1px solid var(--color-gray-200)',
        background: `linear-gradient(135deg, var(--color-primary-50) 0%, var(--color-primary-100) 100%)`
      }}>
        <div className="flex items-center gap-4">
          <div style={{
            height: '48px',
            width: '48px',
            background: `linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-light) 100%)`,
            borderRadius: 'var(--border-radius-lg)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: 'var(--shadow-lg)'
          }}>
            <svg style={{ height: '24px', width: '24px', color: 'var(--text-inverse)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
          </div>
          <div>
            <h1 style={{
              fontSize: 'var(--font-size-xl)',
              fontWeight: 700,
              color: 'var(--text-primary)',
              margin: 0,
              lineHeight: 1.2
            }}>
              Grant System
            </h1>
            <p style={{
              fontSize: 'var(--font-size-sm)',
              color: 'var(--text-secondary)',
              margin: 0
            }}>
              Management Portal
            </p>
          </div>
        </div>
      </div>

      {/* User Info */}
      <div style={{
        padding: 'var(--spacing-xl)',
        borderBottom: '1px solid var(--color-gray-200)'
      }}>
        <div className="flex items-center gap-4">
          <div style={{
            height: '40px',
            width: '40px',
            background: `linear-gradient(135deg, var(--color-accent) 0%, var(--color-accent-light) 100%)`,
            borderRadius: 'var(--border-radius-full)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--text-inverse)',
            fontWeight: 600,
            fontSize: 'var(--font-size-sm)'
          }}>
            {user?.fullName?.charAt(0) || 'U'}
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <p style={{
              fontSize: 'var(--font-size-sm)',
              fontWeight: 600,
              color: 'var(--text-primary)',
              margin: 0,
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap'
            }}>
              {user?.fullName || 'User'}
            </p>
            <p style={{
              fontSize: 'var(--font-size-xs)',
              color: 'var(--text-tertiary)',
              margin: 0,
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap'
            }}>
              {user?.email}
            </p>
            <div style={{ marginTop: 'var(--spacing-xs)' }}>
              <span style={{
                display: 'inline-flex',
                alignItems: 'center',
                padding: 'var(--spacing-xs) var(--spacing-sm)',
                borderRadius: 'var(--border-radius-full)',
                fontSize: 'var(--font-size-xs)',
                fontWeight: 500,
                background: user?.role === UserRole.Manager ? 'var(--color-primary-100)' :
                           user?.role === UserRole.Coordinator ? 'var(--color-accent-100)' : 'var(--color-gray-100)',
                color: user?.role === UserRole.Manager ? 'var(--color-primary-800)' :
                       user?.role === UserRole.Coordinator ? 'var(--color-accent-800)' : 'var(--color-gray-800)'
              }}>
                {user?.role === UserRole.Manager ? 'Manager' : 
                 user?.role === UserRole.Coordinator ? 'Coordinator' : 'Clerk'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav style={{
        flex: 1,
        padding: 'var(--spacing-xl)',
        display: 'flex',
        flexDirection: 'column',
        gap: 'var(--spacing-sm)'
      }}>
        <div style={{ marginBottom: 'var(--spacing-lg)' }}>
          <h2 style={{
            fontSize: 'var(--font-size-xs)',
            fontWeight: 600,
            color: 'var(--text-tertiary)',
            textTransform: 'uppercase',
            letterSpacing: '0.1em',
            margin: 0
          }}>
            Main Menu
          </h2>
        </div>
        
        {filteredMenuItems.map((item, index) => {
          const isActive = location.pathname === `/${item.path}`;
          return (
            <Link
              key={index}
              to={`/${item.path}`}
              style={{
                display: 'flex',
                alignItems: 'center',
                padding: 'var(--spacing-md) var(--spacing-lg)',
                borderRadius: 'var(--border-radius-lg)',
                textDecoration: 'none',
                transition: 'all var(--transition-base)',
                background: isActive 
                  ? `linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-light) 100%)` 
                  : 'transparent',
                color: isActive ? 'var(--text-inverse)' : 'var(--text-secondary)',
                boxShadow: isActive ? 'var(--shadow-lg)' : 'none'
              }}
              onMouseEnter={(e) => {
                if (!isActive) {
                  e.currentTarget.style.background = `linear-gradient(135deg, var(--color-gray-50) 0%, var(--color-primary-50) 100%)`;
                  e.currentTarget.style.color = 'var(--text-primary)';
                }
              }}
              onMouseLeave={(e) => {
                if (!isActive) {
                  e.currentTarget.style.background = 'transparent';
                  e.currentTarget.style.color = 'var(--text-secondary)';
                }
              }}
            >
              <span style={{
                flexShrink: 0,
                color: isActive ? 'var(--text-inverse)' : 'var(--text-tertiary)'
              }}>
                {item.icon}
              </span>
              <div style={{ marginLeft: 'var(--spacing-md)', flex: 1 }}>
                <p style={{
                  fontSize: 'var(--font-size-sm)',
                  fontWeight: 600,
                  color: 'inherit',
                  margin: 0,
                  marginBottom: 'var(--spacing-xs)'
                }}>
                  {item.label}
                </p>
                <p style={{
                  fontSize: 'var(--font-size-xs)',
                  color: isActive ? 'rgba(255, 255, 255, 0.8)' : 'var(--text-tertiary)',
                  margin: 0
                }}>
                  {item.description}
                </p>
              </div>
              {isActive && (
                <div style={{ marginLeft: 'var(--spacing-sm)' }}>
                  <div style={{
                    height: '8px',
                    width: '8px',
                    background: 'var(--text-inverse)',
                    borderRadius: 'var(--border-radius-full)'
                  }}></div>
                </div>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Stats Section - Only for Managers */}
      {user?.role === UserRole.Manager && (
        <div style={{
          padding: 'var(--spacing-xl)',
          borderTop: '1px solid var(--color-gray-200)'
        }}>
          <div className="card" style={{
            background: `linear-gradient(135deg, var(--color-gray-50) 0%, var(--color-primary-50) 100%)`,
            border: '1px solid var(--color-gray-200)',
            padding: 'var(--spacing-lg)'
          }}>
            <h3 style={{
              fontSize: 'var(--font-size-sm)',
              fontWeight: 600,
              color: 'var(--text-primary)',
              margin: '0 0 var(--spacing-md)',
              display: 'flex',
              alignItems: 'center',
              gap: 'var(--spacing-sm)'
            }}>
              <svg style={{ height: '16px', width: '16px', color: 'var(--color-primary)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
              Quick Stats
            </h3>
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 'var(--spacing-md)'
            }}>
              <div className="flex justify-between items-center">
                <span style={{
                  fontSize: 'var(--font-size-sm)',
                  color: 'var(--text-secondary)'
                }}>
                  System Users
                </span>
                <div className="flex items-center gap-2">
                  <span style={{
                    fontSize: 'var(--font-size-sm)',
                    fontWeight: 600,
                    color: 'var(--text-primary)'
                  }}>
                    3
                  </span>
                  <div style={{
                    height: '8px',
                    width: '8px',
                    background: 'var(--color-accent)',
                    borderRadius: 'var(--border-radius-full)'
                  }}></div>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <span style={{
                  fontSize: 'var(--font-size-sm)',
                  color: 'var(--text-secondary)'
                }}>
                  Active Beneficiaries
                </span>
                <div className="flex items-center gap-2">
                  <span style={{
                    fontSize: 'var(--font-size-sm)',
                    fontWeight: 600,
                    color: 'var(--color-primary)'
                  }}>
                    0
                  </span>
                  <div style={{
                    height: '8px',
                    width: '8px',
                    background: 'var(--color-primary)',
                    borderRadius: 'var(--border-radius-full)'
                  }}></div>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <span style={{
                  fontSize: 'var(--font-size-sm)',
                  color: 'var(--text-secondary)'
                }}>
                  Recent Imports
                </span>
                <div className="flex items-center gap-2">
                  <span style={{
                    fontSize: 'var(--font-size-sm)',
                    fontWeight: 600,
                    color: 'var(--text-tertiary)'
                  }}>
                    0
                  </span>
                  <div style={{
                    height: '8px',
                    width: '8px',
                    background: 'var(--color-gray-400)',
                    borderRadius: 'var(--border-radius-full)'
                  }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <div style={{
        padding: 'var(--spacing-xl)',
        borderTop: '1px solid var(--color-gray-200)',
        background: 'var(--bg-secondary)'
      }}>
        <div style={{ textAlign: 'center' }}>
          <p style={{
            fontSize: 'var(--font-size-xs)',
            color: 'var(--text-tertiary)',
            margin: 0
          }}>
            Version 1.0.0 • Secure System
          </p>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;