import React, { useState } from 'react';
import { Beneficiary } from '../../types/beneficiary';

interface DeleteBeneficiaryModalProps {
  beneficiary: Beneficiary | null;
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => Promise<void>;
  loading?: boolean;
}

export const DeleteBeneficiaryModal: React.FC<DeleteBeneficiaryModalProps> = ({
  beneficiary,
  isOpen,
  onClose,
  onConfirm,
  loading = false
}) => {
  const [error, setError] = useState('');

  const handleConfirm = async () => {
    if (!beneficiary) return;

    setError('');
    try {
      await onConfirm();
      onClose();
    } catch (err: any) {
      setError(err.message);
    }
  };

  if (!isOpen || !beneficiary) return null;

  const displayName = [beneficiary.firstName, beneficiary.lastName]
    .filter(Boolean)
    .join(' ') || 'Unnamed Beneficiary';

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0,0,0,0.8)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000,
      padding: '40px'
    }}>
      <div style={{
        backgroundColor: '#ffffff',
        border: '1px solid #e5e5e5',
        padding: '60px',
        width: '100%',
        maxWidth: '600px',
        maxHeight: '80vh',
        overflowY: 'auto'
      }}>
        <div style={{ marginBottom: '40px' }}>
          <h2 style={{
            margin: 0,
            fontSize: '28px',
            fontWeight: '800',
            color: '#dc2626',
            letterSpacing: '-0.02em',
            textTransform: 'uppercase'
          }}>
            DELETE BENEFICIARY
          </h2>
          <p style={{
            margin: '8px 0 0 0',
            color: '#666666',
            fontSize: '14px',
            fontWeight: '400'
          }}>
            This action cannot be undone
          </p>
        </div>

        <div style={{
          backgroundColor: '#f8f8f8',
          padding: '30px',
          border: '1px solid #e5e5e5',
          marginBottom: '40px'
        }}>
          <h3 style={{
            margin: '0 0 20px 0',
            fontSize: '12px',
            fontWeight: '800',
            color: '#000000',
            textTransform: 'uppercase',
            letterSpacing: '0.5px'
          }}>
            BENEFICIARY DETAILS
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ fontSize: '14px', color: '#000000' }}>
              <span style={{ fontWeight: '700', textTransform: 'uppercase', fontSize: '12px', letterSpacing: '0.5px' }}>NAME:</span>
              <span style={{ marginLeft: '12px' }}>{displayName}</span>
            </div>
            <div style={{ fontSize: '14px', color: '#000000' }}>
              <span style={{ fontWeight: '700', textTransform: 'uppercase', fontSize: '12px', letterSpacing: '0.5px' }}>NATIONAL ID:</span>
              <span style={{ marginLeft: '12px' }}>{beneficiary.nationalId}</span>
            </div>
            {beneficiary.email && (
              <div style={{ fontSize: '14px', color: '#000000' }}>
                <span style={{ fontWeight: '700', textTransform: 'uppercase', fontSize: '12px', letterSpacing: '0.5px' }}>EMAIL:</span>
                <span style={{ marginLeft: '12px' }}>{beneficiary.email}</span>
              </div>
            )}
            {beneficiary.phone && (
              <div style={{ fontSize: '14px', color: '#000000' }}>
                <span style={{ fontWeight: '700', textTransform: 'uppercase', fontSize: '12px', letterSpacing: '0.5px' }}>PHONE:</span>
                <span style={{ marginLeft: '12px' }}>{beneficiary.phone}</span>
              </div>
            )}
            <div style={{ fontSize: '14px', color: '#000000' }}>
              <span style={{ fontWeight: '700', textTransform: 'uppercase', fontSize: '12px', letterSpacing: '0.5px' }}>PEOPLE COUNT:</span>
              <span style={{ marginLeft: '12px' }}>{beneficiary.numberOfPeople}</span>
            </div>
          </div>
        </div>

        <p style={{
          margin: '0 0 40px 0',
          fontSize: '16px',
          color: '#000000',
          lineHeight: '1.5',
          fontWeight: '400'
        }}>
          Are you sure you want to delete this beneficiary? This will permanently remove their record and cannot be undone.
        </p>

        {error && (
          <div style={{
            backgroundColor: '#fff5f5',
            color: '#dc2626',
            padding: '16px 20px',
            borderLeft: '4px solid #dc2626',
            marginBottom: '40px',
            fontSize: '14px',
            fontWeight: '400'
          }}>
            {error}
          </div>
        )}

        <div style={{
          display: 'flex',
          gap: '20px',
          justifyContent: 'flex-start'
        }}>
          <button
            onClick={handleConfirm}
            disabled={loading}
            style={{
              padding: '16px 40px',
              backgroundColor: loading ? '#cccccc' : '#dc2626',
              color: '#ffffff',
              border: 'none',
              cursor: loading ? 'not-allowed' : 'pointer',
              fontSize: '14px',
              fontWeight: '700',
              textTransform: 'uppercase',
              letterSpacing: '0.5px',
              transition: 'all 0.2s ease'
            }}
          >
            {loading ? 'DELETING...' : 'DELETE BENEFICIARY'}
          </button>
          <button
            onClick={onClose}
            disabled={loading}
            style={{
              padding: '16px 40px',
              backgroundColor: 'transparent',
              color: '#000000',
              border: '1px solid #000000',
              cursor: loading ? 'not-allowed' : 'pointer',
              fontSize: '14px',
              fontWeight: '700',
              textTransform: 'uppercase',
              letterSpacing: '0.5px',
              transition: 'all 0.2s ease'
            }}
          >
            CANCEL
          </button>
        </div>
      </div>
    </div>
  );
};