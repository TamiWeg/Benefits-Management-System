import React, { useState, useEffect } from 'react';
import { Beneficiary, CreateBeneficiaryDto, UpdateBeneficiaryDto } from '../../types/beneficiary';
import { EntitlementType } from '../../types/entitlementType';
import { entitlementTypeService } from '../../services/entitlementTypeService';
import { EntitlementTypeModal } from './EntitlementTypeModal';

interface BeneficiaryFormProps {
  beneficiary?: Beneficiary;
  onSave: (data: CreateBeneficiaryDto | UpdateBeneficiaryDto) => Promise<void>;
  onCancel: () => void;
  loading?: boolean;
}

export const BeneficiaryForm: React.FC<BeneficiaryFormProps> = ({
  beneficiary,
  onSave,
  onCancel,
  loading = false
}) => {
  const [formData, setFormData] = useState({
    lastName: '',
    firstName: '',
    phone: '',
    email: '',
    nationalId: '',
    address: '',
    numberOfPeople: 1,
    cardNumber: '',
    entitlementTypeId: undefined as number | undefined
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [entitlementTypes, setEntitlementTypes] = useState<EntitlementType[]>([]);
  const [loadingTypes, setLoadingTypes] = useState(false);
  const [showEntitlementModal, setShowEntitlementModal] = useState(false);

  useEffect(() => {
    if (beneficiary) {
      setFormData({
        lastName: beneficiary.lastName || '',
        firstName: beneficiary.firstName || '',
        phone: beneficiary.phone || '',
        email: beneficiary.email || '',
        nationalId: beneficiary.nationalId,
        address: beneficiary.address || '',
        numberOfPeople: beneficiary.numberOfPeople,
        cardNumber: beneficiary.cardNumber || '',
        entitlementTypeId: beneficiary.entitlementTypeId
      });
    }
  }, [beneficiary]);

  useEffect(() => {
    loadEntitlementTypes();
  }, []);

  const loadEntitlementTypes = async () => {
    setLoadingTypes(true);
    try {
      const types = await entitlementTypeService.getActive();
      setEntitlementTypes(types);
    } catch (error) {
      console.error('Failed to load entitlement types:', error);
    } finally {
      setLoadingTypes(false);
    }
  };

  const handleCreateEntitlementType = async (data: { name: string; description?: string }) => {
    try {
      const newType = await entitlementTypeService.create(data);
      await loadEntitlementTypes();
      setFormData(prev => ({ ...prev, entitlementTypeId: newType.id }));
    } catch (error) {
      console.error('Failed to create entitlement type:', error);
      throw error;
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.nationalId.trim()) {
      newErrors.nationalId = 'National ID is required';
    }

    if (formData.numberOfPeople < 1) {
      newErrors.numberOfPeople = 'Number of people must be at least 1';
    }

    if (formData.email && !/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    try {
      await onSave(formData);
    } catch (error) {
      console.error('Form submission error:', error);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'number' ? parseInt(value) || 0 : 
              name === 'entitlementTypeId' ? (value ? parseInt(value) : undefined) : value
    }));
    
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      background: 'var(--bg-overlay)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 50,
      padding: 'var(--spacing-lg)',
      overflowY: 'auto'
    }}>
      <div className="card animate-fadeIn" style={{
        width: '100%',
        maxWidth: '800px',
        maxHeight: '90vh',
        overflowY: 'auto',
        background: 'var(--bg-surface)',
        boxShadow: 'var(--shadow-2xl)',
        border: '1px solid var(--color-gray-200)'
      }}>
        <div className="card-header" style={{
          borderBottom: '1px solid var(--color-gray-200)',
          background: `linear-gradient(135deg, var(--color-primary-50) 0%, var(--color-primary-100) 100%)`
        }}>
          <div className="flex justify-between items-center">
            <h3 style={{
              fontSize: 'var(--font-size-xl)',
              fontWeight: 600,
              color: 'var(--text-primary)',
              margin: 0,
              display: 'flex',
              alignItems: 'center',
              gap: 'var(--spacing-md)'
            }}>
              <svg style={{ height: '24px', width: '24px', color: 'var(--color-secondary)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              {beneficiary ? 'Edit Beneficiary' : 'Add New Beneficiary'}
            </h3>
            <button
              type="button"
              onClick={onCancel}
              style={{
                background: 'transparent',
                border: 'none',
                color: 'var(--text-tertiary)',
                cursor: 'pointer',
                padding: 'var(--spacing-sm)',
                borderRadius: 'var(--border-radius)',
                transition: 'all var(--transition-fast)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = 'var(--text-primary)';
                e.currentTarget.style.backgroundColor = 'var(--color-gray-100)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = 'var(--text-tertiary)';
                e.currentTarget.style.backgroundColor = 'transparent';
              }}
            >
              <svg style={{ height: '20px', width: '20px' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
        <div className="card-body">
          
          <form onSubmit={handleSubmit} style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 'var(--spacing-xl)'
          }}>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: 'var(--spacing-lg)'
            }}>
              <div className="form-group">
                <label className="form-label">
                  First Name
                </label>
                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  className="form-input"
                  disabled={loading}
                />
              </div>

              <div className="form-group">
                <label className="form-label">
                  Last Name
                </label>
                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  className="form-input"
                  disabled={loading}
                />
              </div>

              <div className="form-group">
                <label className="form-label">
                  National ID *
                </label>
                <input
                  type="text"
                  name="nationalId"
                  value={formData.nationalId}
                  onChange={handleChange}
                  className="form-input"
                  style={{
                    borderColor: errors.nationalId ? 'var(--color-error)' : undefined
                  }}
                  disabled={loading}
                  required
                />
                {errors.nationalId && (
                  <p style={{
                    fontSize: 'var(--font-size-sm)',
                    color: 'var(--color-error)',
                    margin: 'var(--spacing-xs) 0 0',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 'var(--spacing-xs)'
                  }}>
                    <svg style={{ height: '16px', width: '16px', flexShrink: 0 }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {errors.nationalId}
                  </p>
                )}
              </div>

              <div className="form-group">
                <label className="form-label">
                  Number of People *
                </label>
                <input
                  type="number"
                  name="numberOfPeople"
                  value={formData.numberOfPeople}
                  onChange={handleChange}
                  min="1"
                  className="form-input"
                  style={{
                    borderColor: errors.numberOfPeople ? 'var(--color-error)' : undefined
                  }}
                  disabled={loading}
                  required
                />
                {errors.numberOfPeople && (
                  <p style={{
                    fontSize: 'var(--font-size-sm)',
                    color: 'var(--color-error)',
                    margin: 'var(--spacing-xs) 0 0',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 'var(--spacing-xs)'
                  }}>
                    <svg style={{ height: '16px', width: '16px', flexShrink: 0 }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {errors.numberOfPeople}
                  </p>
                )}
              </div>

              <div className="form-group">
                <label className="form-label">
                  Entitlement Type
                </label>
                <div style={{ display: 'flex', gap: 'var(--spacing-sm)' }}>
                  <select
                    name="entitlementTypeId"
                    value={formData.entitlementTypeId || ''}
                    onChange={handleChange}
                    className="form-input"
                    style={{ flex: 1 }}
                    disabled={loading || loadingTypes}
                  >
                    <option value="">Select entitlement type</option>
                    {entitlementTypes.map(type => (
                      <option key={type.id} value={type.id}>
                        {type.name}
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    onClick={() => setShowEntitlementModal(true)}
                    className="btn btn-outline"
                    disabled={loading}
                    title="Add new entitlement type"
                    style={{
                      padding: 'var(--spacing-sm) var(--spacing-md)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 'var(--spacing-xs)'
                    }}
                  >
                    <svg style={{ height: '20px', width: '20px' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    Add New
                  </button>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">
                  Phone
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="form-input"
                  disabled={loading}
                />
              </div>

              <div className="form-group">
                <label className="form-label">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="form-input"
                  style={{
                    borderColor: errors.email ? 'var(--color-error)' : undefined
                  }}
                  disabled={loading}
                />
                {errors.email && (
                  <p style={{
                    fontSize: 'var(--font-size-sm)',
                    color: 'var(--color-error)',
                    margin: 'var(--spacing-xs) 0 0',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 'var(--spacing-xs)'
                  }}>
                    <svg style={{ height: '16px', width: '16px', flexShrink: 0 }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {errors.email}
                  </p>
                )}
              </div>

              <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                <label className="form-label">
                  Address
                </label>
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  className="form-input"
                  disabled={loading}
                />
              </div>

              <div className="form-group">
                <label className="form-label">
                  Card Number
                </label>
                <input
                  type="text"
                  name="cardNumber"
                  value={formData.cardNumber}
                  onChange={handleChange}
                  className="form-input"
                  disabled={loading}
                />
              </div>
            </div>
          </form>
        </div>

        {/* Actions */}
        <div className="card-footer">
          <div className="flex justify-end gap-4">
            <button
              type="button"
              onClick={onCancel}
              className="btn btn-ghost"
              disabled={loading}
            >
              Cancel
            </button>
            <button
              type="submit"
              onClick={handleSubmit}
              disabled={loading}
              className="btn btn-primary"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 'var(--spacing-sm)'
              }}
            >
              {loading ? (
                <>
                  <div className="animate-pulse" style={{
                    height: '16px',
                    width: '16px',
                    borderRadius: 'var(--border-radius-full)',
                    background: 'rgba(255, 255, 255, 0.3)'
                  }}></div>
                  Saving...
                </>
              ) : (
                <>
                  <svg style={{ height: '16px', width: '16px' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  {beneficiary ? 'Update Beneficiary' : 'Add Beneficiary'}
                </>
              )}
            </button>
          </div>
        </div>
      </div>
      
      <EntitlementTypeModal
        isOpen={showEntitlementModal}
        onClose={() => setShowEntitlementModal(false)}
        onSave={handleCreateEntitlementType}
      />
    </div>
  );
};