import React, { useEffect, useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useUsers } from '../../contexts/UserContext';
import { User } from '../../types/user';
import { getRoleLabel } from '../../utils/constants';

interface UserListProps {
  onEditUser: (user: User) => void;
  onDeleteUser: (user: User) => void;
}

const UserList: React.FC<UserListProps> = ({ onEditUser, onDeleteUser }) => {
  const { user: currentUser, canManageUser } = useAuth();
  const { users, loading, error, fetchUsers } = useUsers();

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  if (loading && users.length === 0) {
    return (
      <div style={{ 
        textAlign: 'center', 
        padding: 'var(--spacing-3xl)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 'var(--spacing-md)'
      }}>
        <div className="animate-pulse" style={{
          width: '20px',
          height: '20px',
          borderRadius: 'var(--border-radius-full)',
          background: 'var(--color-primary)'
        }}></div>
        <span style={{
          fontSize: 'var(--font-size-base)',
          fontWeight: 500,
          color: 'var(--text-secondary)'
        }}>
          Loading users...
        </span>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{
        background: 'rgba(239, 68, 68, 0.1)',
        color: 'var(--color-error)',
        padding: 'var(--spacing-xl)',
        borderRadius: 'var(--border-radius)',
        border: '1px solid rgba(239, 68, 68, 0.2)',
        margin: 'var(--spacing-xl)',
        fontSize: 'var(--font-size-base)',
        display: 'flex',
        alignItems: 'center',
        gap: 'var(--spacing-md)'
      }}>
        <svg style={{ height: '20px', width: '20px', flexShrink: 0 }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <span>Error loading users: {error}</span>
      </div>
    );
  }

  if (users.length === 0) {
    return (
      <div style={{
        textAlign: 'center',
        padding: 'var(--spacing-3xl)',
        color: 'var(--text-secondary)'
      }}>
        <div style={{
          width: '64px',
          height: '64px',
          borderRadius: 'var(--border-radius-full)',
          background: 'var(--color-gray-100)',
          margin: '0 auto var(--spacing-lg)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <svg style={{ height: '32px', width: '32px', color: 'var(--text-tertiary)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
          </svg>
        </div>
        <h3 style={{
          fontSize: 'var(--font-size-lg)',
          fontWeight: 600,
          color: 'var(--text-primary)',
          margin: '0 0 var(--spacing-sm)'
        }}>
          No users found
        </h3>
        <p style={{
          fontSize: 'var(--font-size-base)',
          color: 'var(--text-secondary)',
          margin: 0
        }}>
          No users match your search criteria
        </p>
      </div>
    );
  }

  return (
    <div style={{ 
      overflowX: 'auto'
    }}>
      <table style={{
        width: '100%',
        borderCollapse: 'collapse',
        background: 'var(--bg-surface)'
      }}>
        <thead style={{ 
          background: 'var(--bg-secondary)',
          borderBottom: '1px solid var(--color-gray-200)'
        }}>
          <tr>
            <th style={headerStyle}>User</th>
            <th style={headerStyle}>Role</th>
            <th style={headerStyle}>Contact</th>
            <th style={headerStyle}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user, index) => (
            <tr
              key={user.id}
              style={{
                borderBottom: '1px solid var(--color-gray-200)',
                transition: 'background-color var(--transition-fast)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'var(--bg-secondary)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
              }}
            >
              <td style={cellStyle}>
                <div className="flex items-center gap-4">
                  <div style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: 'var(--border-radius-full)',
                    background: `linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-light) 100%)`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--text-inverse)',
                    fontWeight: 600,
                    fontSize: 'var(--font-size-lg)'
                  }}>
                    {user.fullName.charAt(0)}
                  </div>
                  <div>
                    <div style={{ 
                      fontWeight: 600, 
                      color: 'var(--text-primary)', 
                      fontSize: 'var(--font-size-base)',
                      marginBottom: 'var(--spacing-xs)'
                    }}>
                      {user.fullName}
                      {user.id === currentUser?.id && (
                        <span style={{ 
                          marginLeft: 'var(--spacing-sm)',
                          fontSize: 'var(--font-size-xs)', 
                          color: 'var(--color-primary)', 
                          fontWeight: 500,
                          background: 'var(--color-primary-100)',
                          padding: '2px 6px',
                          borderRadius: 'var(--border-radius-sm)'
                        }}>
                          You
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </td>
              <td style={cellStyle}>
                <span style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  padding: 'var(--spacing-xs) var(--spacing-sm)',
                  borderRadius: 'var(--border-radius-full)',
                  fontSize: 'var(--font-size-xs)',
                  fontWeight: 500,
                  background: user.role === 1 ? 'var(--color-primary-100)' :
                             user.role === 2 ? 'var(--color-accent-100)' : 'var(--color-secondary-100)',
                  color: user.role === 1 ? 'var(--color-primary-800)' :
                         user.role === 2 ? 'var(--color-accent-800)' : 'var(--color-secondary-800)'
                }}>
                  {getRoleLabel(user.role)}
                </span>
              </td>
              <td style={cellStyle}>
                <div>
                  <div style={{
                    fontSize: 'var(--font-size-sm)',
                    color: 'var(--text-primary)',
                    marginBottom: 'var(--spacing-xs)',
                    fontWeight: 500
                  }}>
                    {user.email}
                  </div>
                  <div style={{
                    fontSize: 'var(--font-size-sm)',
                    color: 'var(--text-secondary)'
                  }}>
                    {user.phone}
                  </div>
                </div>
              </td>
              <td style={cellStyle}>
                {canManageUser(user) ? (
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onEditUser(user)}
                      className="btn btn-sm btn-outline"
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 'var(--spacing-xs)'
                      }}
                    >
                      <svg style={{ height: '16px', width: '16px' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                      </svg>
                      Edit
                    </button>
                    <button
                      onClick={() => onDeleteUser(user)}
                      style={{
                        padding: 'var(--spacing-xs) var(--spacing-sm)',
                        background: 'transparent',
                        color: 'var(--color-error)',
                        border: '1px solid var(--color-error)',
                        borderRadius: 'var(--border-radius)',
                        cursor: 'pointer',
                        fontSize: 'var(--font-size-sm)',
                        fontWeight: 500,
                        transition: 'all var(--transition-fast)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 'var(--spacing-xs)'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = 'rgba(239, 68, 68, 0.1)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = 'transparent';
                      }}
                    >
                      <svg style={{ height: '16px', width: '16px' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                      Delete
                    </button>
                  </div>
                ) : (
                  <span style={{ 
                    color: 'var(--text-tertiary)', 
                    fontSize: 'var(--font-size-sm)', 
                    fontStyle: 'italic' 
                  }}>
                    No access
                  </span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

const headerStyle: React.CSSProperties = {
  padding: 'var(--spacing-lg) var(--spacing-xl)',
  textAlign: 'left',
  fontWeight: 600,
  color: 'var(--text-primary)',
  fontSize: 'var(--font-size-sm)',
  borderBottom: 'none'
};

const cellStyle: React.CSSProperties = {
  padding: 'var(--spacing-lg) var(--spacing-xl)',
  verticalAlign: 'middle',
  borderBottom: 'none'
};

const getRoleColor = (role: number): string => {
  switch (role) {
    case 1: return '#28a745'; // Manager - Green
    case 2: return '#ffc107'; // Coordinator - Yellow
    case 3: return '#17a2b8'; // Clerk - Blue
    default: return '#6c757d'; // Default - Gray
  }
};

export default UserList;