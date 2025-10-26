import React, { useState } from 'react';
import { CreateEntitlementTypeDto } from '../../types/entitlementType';

interface EntitlementTypeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: CreateEntitlementTypeDto) => Promise<void>;
}

export const EntitlementTypeModal: React.FC<EntitlementTypeModalProps> = ({
  isOpen,
  onClose,
  onSave
}) => {
  const [formData, setFormData] = useState<CreateEntitlementTypeDto>({
    name: '',
    description: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name.trim()) {
      setError('Entitlement type name is required');
      return;
    }

    setLoading(true);
    setError('');
    
    try {
      await onSave(formData);
      setFormData({ name: '', description: '' });
      onClose();
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to create entitlement type');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (error) setError('');
  };

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      background: 'var(--bg-overlay)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 100,
      padding: 'var(--spacing-lg)'
    }}>
      <div style={{
        background: 'var(--bg-primary)',
        borderRadius: 'var(--border-radius-lg)',
        padding: 'var(--spacing-xl)',
        width: '100%',
        maxWidth: '500px',
        boxShadow: 'var(--shadow-xl)'
      }}>
        <h2 style={{
          fontSize: 'var(--font-size-xl)',
          fontWeight: 700,
          color: 'var(--text-primary)',
          marginBottom: 'var(--spacing-lg)'
        }}>
          Add New Entitlement Type
        </h2>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">
              Name *
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="form-input"
              placeholder="e.g., Welfare, National Insurance"
              disabled={loading}
              autoFocus
            />
          </div>

          <div className="form-group">
            <label className="form-label">
              Description
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              className="form-input"
              placeholder="Optional description of this entitlement type"
              rows={3}
              disabled={loading}
              style={{ resize: 'vertical' }}
            />
          </div>

          {error && (
            <div style={{
              padding: 'var(--spacing-sm) var(--spacing-md)',
              background: 'var(--color-error-100)',
              border: '1px solid var(--color-error-200)',
              borderRadius: 'var(--border-radius)',
              color: 'var(--color-error-800)',
              fontSize: 'var(--font-size-sm)',
              marginBottom: 'var(--spacing-md)',
              display: 'flex',
              alignItems: 'center',
              gap: 'var(--spacing-xs)'
            }}>
              <svg style={{ height: '16px', width: '16px', flexShrink: 0 }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {error}
            </div>
          )}

          <div style={{
            display: 'flex',
            justifyContent: 'flex-end',
            gap: 'var(--spacing-md)',
            marginTop: 'var(--spacing-lg)'
          }}>
            <button
              type="button"
              onClick={onClose}
              className="btn btn-outline"
              disabled={loading}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={loading || !formData.name.trim()}
            >
              {loading ? 'Creating...' : 'Create'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};