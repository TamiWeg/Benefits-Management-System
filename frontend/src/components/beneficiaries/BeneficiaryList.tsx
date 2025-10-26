import React from 'react';
import { Beneficiary } from '../../types/beneficiary';
import { useAuth } from '../../contexts/AuthContext';
import { UserRole } from '../../types/user';

interface BeneficiaryListProps {
  beneficiaries: Beneficiary[];
  onEdit: (beneficiary: Beneficiary) => void;
  onDelete: (beneficiary: Beneficiary) => void;
  loading: boolean;
}

export const BeneficiaryList: React.FC<BeneficiaryListProps> = ({
  beneficiaries,
  onEdit,
  onDelete,
  loading
}) => {
  const { user } = useAuth();
  const canEdit = user?.role === UserRole.Manager || user?.role === UserRole.Coordinator;
  const canDelete = user?.role === UserRole.Manager || user?.role === UserRole.Coordinator;

  if (loading && beneficiaries.length === 0) {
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
          Loading beneficiaries...
        </span>
      </div>
    );
  }

  if (beneficiaries.length === 0) {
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
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
        </div>
        <h3 style={{
          fontSize: 'var(--font-size-lg)',
          fontWeight: 600,
          color: 'var(--text-primary)',
          margin: '0 0 var(--spacing-sm)'
        }}>
          No beneficiaries found
        </h3>
        <p style={{
          fontSize: 'var(--font-size-base)',
          color: 'var(--text-secondary)',
          margin: 0
        }}>
          No beneficiaries match your search criteria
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
            <th style={headerStyle}>Name</th>
            <th style={headerStyle}>Contact</th>
            <th style={headerStyle}>ID</th>
            <th style={headerStyle}>Address</th>
            <th style={{...headerStyle, textAlign: 'center'}}>Count</th>
            <th style={headerStyle}>Type</th>
            <th style={headerStyle}>Card</th>
            {(canEdit || canDelete) && (
              <th style={headerStyle}>Actions</th>
            )}
          </tr>
        </thead>
        <tbody>
          {beneficiaries.map((beneficiary) => (
            <tr
              key={beneficiary.id}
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
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}>
                  <div style={{
                    width: '28px',
                    height: '28px',
                    borderRadius: 'var(--border-radius-full)',
                    background: `linear-gradient(135deg, var(--color-accent) 0%, var(--color-accent-light) 100%)`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--text-inverse)',
                    fontWeight: 600,
                    fontSize: '12px',
                    flexShrink: 0
                  }}>
                    {(beneficiary.firstName || beneficiary.lastName || 'B').charAt(0).toUpperCase()}
                  </div>
                  <div style={{ 
                    fontWeight: 500, 
                    color: 'var(--text-primary)', 
                    fontSize: '13px',
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    maxWidth: '120px'
                  }}>
                    {`${beneficiary.firstName || ''} ${beneficiary.lastName || ''}`.trim() || 'No Name'}
                  </div>
                </div>
              </td>
              <td style={cellStyle}>
                <div style={{
                  fontSize: '11px',
                  lineHeight: '1.3'
                }}>
                  <div style={{ 
                    color: 'var(--text-primary)',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                    maxWidth: '140px'
                  }}>
                    {beneficiary.email || '-'}
                  </div>
                  <div style={{ color: 'var(--text-secondary)' }}>
                    {beneficiary.phone || '-'}
                  </div>
                </div>
              </td>
              <td style={cellStyle}>
                <div style={{
                  fontSize: '12px',
                  color: 'var(--text-primary)',
                  fontFamily: 'monospace'
                }}>
                  {beneficiary.nationalId}
                </div>
              </td>
              <td style={cellStyle}>
                <div style={{
                  fontSize: '11px',
                  color: 'var(--text-secondary)',
                  maxWidth: '120px',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap'
                }} title={beneficiary.address || '-'}>
                  {beneficiary.address || '-'}
                </div>
              </td>
              <td style={{...cellStyle, textAlign: 'center'}}>
                <div style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '22px',
                  height: '22px',
                  borderRadius: 'var(--border-radius-full)',
                  background: 'var(--color-primary-100)',
                  color: 'var(--color-primary-800)',
                  fontSize: '11px',
                  fontWeight: 600
                }}>
                  {beneficiary.numberOfPeople}
                </div>
              </td>
              <td style={cellStyle}>
                <span style={{
                  fontSize: '11px',
                  padding: '2px 6px',
                  borderRadius: '3px',
                  background: 'var(--bg-secondary)',
                  color: 'var(--text-primary)',
                  display: 'inline-block',
                  maxWidth: '100px',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap'
                }}>
                  {beneficiary.entitlementType?.name || '-'}
                </span>
              </td>
              <td style={cellStyle}>
                <span style={{
                  padding: '2px 6px',
                  borderRadius: '10px',
                  fontSize: '10px',
                  fontWeight: 500,
                  background: beneficiary.cardStatus === 'no card' 
                    ? 'var(--color-error-100)' 
                    : 'var(--color-success-100)',
                  color: beneficiary.cardStatus === 'no card' 
                    ? 'var(--color-error-800)' 
                    : 'var(--color-success-800)',
                  whiteSpace: 'nowrap'
                }}>
                  {beneficiary.cardStatus === 'no card' ? 'None' : beneficiary.cardStatus}
                </span>
              </td>
              {(canEdit || canDelete) && (
                <td style={cellStyle}>
                  <div className="flex items-center gap-2">
                    {canEdit && (
                      <button
                        onClick={() => onEdit(beneficiary)}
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
                    )}
                    {canDelete && (
                      <button
                        onClick={() => onDelete(beneficiary)}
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
                    )}
                  </div>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

const headerStyle: React.CSSProperties = {
  padding: '8px 12px',
  textAlign: 'left',
  fontWeight: 600,
  color: 'var(--text-primary)',
  fontSize: '12px',
  borderBottom: 'none',
  whiteSpace: 'nowrap'
};

const cellStyle: React.CSSProperties = {
  padding: '8px 12px',
  verticalAlign: 'middle',
  borderBottom: 'none'
};