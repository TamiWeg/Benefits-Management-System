import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { UserRole } from '../../types/user';

const Navbar: React.FC = () => {
  const { user, logout } = useAuth();
  const [showUserMenu, setShowUserMenu] = useState(false);
  const location = useLocation();

  const handleLogout = () => {
    logout();
    setShowUserMenu(false);
  };

  const getPageInfo = () => {
    if (location.pathname.includes('beneficiaries')) {
      return { title: 'Beneficiary Management', subtitle: 'Manage and track all beneficiaries' };
    } else if (location.pathname.includes('users')) {
      return { title: 'User Management', subtitle: 'Manage system users and permissions' };
    }
    return { title: 'Dashboard', subtitle: 'Welcome to the management portal' };
  };

  const pageInfo = getPageInfo();

  return (
    <nav style={{
      background: 'var(--bg-surface)',
      borderBottom: '1px solid var(--color-gray-200)',
      boxShadow: 'var(--shadow-sm)',
      position: 'sticky',
      top: 0,
      zIndex: 30,
      backdropFilter: 'blur(8px)'
    }}>
      <div style={{ padding: 'var(--spacing-xl) var(--spacing-2xl)' }}>
        <div className="flex justify-between items-center">
          {/* Page Title */}
          <div>
            <h1 style={{
              fontSize: 'var(--font-size-3xl)',
              fontWeight: 700,
              color: 'var(--text-primary)',
              margin: 0,
              marginBottom: 'var(--spacing-xs)'
            }}>
              {pageInfo.title}
            </h1>
            <p style={{
              fontSize: 'var(--font-size-sm)',
              color: 'var(--text-secondary)',
              margin: 0
            }}>
              {pageInfo.subtitle}
            </p>
          </div>

          {/* Right Side - User Menu */}
          <div className="flex items-center gap-4">
            {/* Notifications */}
            <button style={{
              position: 'relative',
              padding: 'var(--spacing-sm)',
              color: 'var(--text-tertiary)',
              background: 'transparent',
              border: 'none',
              borderRadius: 'var(--border-radius)',
              cursor: 'pointer',
              transition: 'all var(--transition-fast)'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = 'var(--text-secondary)';
              e.currentTarget.style.backgroundColor = 'var(--color-gray-100)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = 'var(--text-tertiary)';
              e.currentTarget.style.backgroundColor = 'transparent';
            }}>
              <svg style={{ height: '24px', width: '24px' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-3-3h-2v-4a7 7 0 1 0-14 0v4H1l-3 3h5a7 7 0 0 0 14 0z" />
              </svg>
              <span style={{
                position: 'absolute',
                top: '-2px',
                right: '-2px',
                height: '16px',
                width: '16px',
                backgroundColor: 'var(--color-error)',
                borderRadius: 'var(--border-radius-full)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 'var(--font-size-xs)',
                fontWeight: 500,
                color: 'var(--text-inverse)'
              }}>
                3
              </span>
            </button>

            {/* User Menu */}
            <div style={{ position: 'relative' }}>
              <button
                onClick={() => setShowUserMenu(!showUserMenu)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 'var(--spacing-md)',
                  padding: 'var(--spacing-sm)',
                  background: 'transparent',
                  border: 'none',
                  borderRadius: 'var(--border-radius)',
                  cursor: 'pointer',
                  transition: 'all var(--transition-fast)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = 'var(--color-gray-100)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'transparent';
                }}
              >
                <div style={{ textAlign: 'right' }}>
                  <p style={{
                    fontSize: 'var(--font-size-sm)',
                    fontWeight: 600,
                    color: 'var(--text-primary)',
                    margin: 0
                  }}>
                    {user?.fullName || 'User'}
                  </p>
                  <p style={{
                    fontSize: 'var(--font-size-xs)',
                    color: 'var(--text-tertiary)',
                    margin: 0
                  }}>
                    {user?.role === UserRole.Manager ? 'Manager' : 
                     user?.role === UserRole.Coordinator ? 'Coordinator' : 'Clerk'}
                  </p>
                </div>
                <div style={{
                  height: '40px',
                  width: '40px',
                  background: 'linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-light) 100%)',
                  borderRadius: 'var(--border-radius-full)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--text-inverse)',
                  fontWeight: 600,
                  fontSize: 'var(--font-size-sm)',
                  boxShadow: 'var(--shadow-sm)'
                }}>
                  {user?.fullName?.charAt(0) || 'U'}
                </div>
                <svg style={{ 
                  height: '16px', 
                  width: '16px', 
                  color: 'var(--text-tertiary)' 
                }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {/* Dropdown Menu */}
              {showUserMenu && (
                <div style={{
                  position: 'absolute',
                  right: 0,
                  marginTop: 'var(--spacing-sm)',
                  width: '256px',
                  background: 'var(--bg-surface)',
                  borderRadius: 'var(--border-radius-lg)',
                  boxShadow: 'var(--shadow-xl)',
                  border: '1px solid var(--color-gray-200)',
                  padding: 'var(--spacing-sm) 0',
                  zIndex: 50,
                  animation: 'fadeIn 0.2s ease-out'
                }}>
                  {/* User Info */}
                  <div style={{
                    padding: 'var(--spacing-md) var(--spacing-lg)',
                    borderBottom: '1px solid var(--color-gray-200)'
                  }}>
                    <div className="flex items-center gap-4">
                      <div style={{
                        height: '48px',
                        width: '48px',
                        background: 'linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-light) 100%)',
                        borderRadius: 'var(--border-radius-full)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'var(--text-inverse)',
                        fontWeight: 600
                      }}>
                        {user?.fullName?.charAt(0) || 'U'}
                      </div>
                      <div style={{ flex: 1 }}>
                        <p style={{
                          fontSize: 'var(--font-size-sm)',
                          fontWeight: 600,
                          color: 'var(--text-primary)',
                          margin: 0
                        }}>
                          {user?.fullName}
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
                        <span style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          padding: 'var(--spacing-xs) var(--spacing-sm)',
                          borderRadius: 'var(--border-radius-full)',
                          fontSize: 'var(--font-size-xs)',
                          fontWeight: 500,
                          marginTop: 'var(--spacing-xs)',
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

                  {/* Menu Items */}
                  <div style={{ padding: 'var(--spacing-sm) 0' }}>
                    <button className="btn-ghost" style={{
                      width: '100%',
                      padding: 'var(--spacing-sm) var(--spacing-lg)',
                      textAlign: 'left',
                      fontSize: 'var(--font-size-sm)',
                      justifyContent: 'flex-start',
                      gap: 'var(--spacing-md)'
                    }}>
                      <svg style={{ height: '16px', width: '16px' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                      <span>Profile Settings</span>
                    </button>
                    <button className="btn-ghost" style={{
                      width: '100%',
                      padding: 'var(--spacing-sm) var(--spacing-lg)',
                      textAlign: 'left',
                      fontSize: 'var(--font-size-sm)',
                      justifyContent: 'flex-start',
                      gap: 'var(--spacing-md)'
                    }}>
                      <svg style={{ height: '16px', width: '16px' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      <span>Preferences</span>
                    </button>
                    <div style={{
                      borderTop: '1px solid var(--color-gray-200)',
                      margin: 'var(--spacing-sm) 0'
                    }}></div>
                    <button 
                      onClick={handleLogout}
                      style={{
                        width: '100%',
                        padding: 'var(--spacing-sm) var(--spacing-lg)',
                        background: 'transparent',
                        border: 'none',
                        textAlign: 'left',
                        fontSize: 'var(--font-size-sm)',
                        color: 'var(--color-error)',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 'var(--spacing-md)',
                        transition: 'all var(--transition-fast)'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = 'rgba(239, 68, 68, 0.1)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = 'transparent';
                      }}
                    >
                      <svg style={{ height: '16px', width: '16px' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                      </svg>
                      <span>Sign Out</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;