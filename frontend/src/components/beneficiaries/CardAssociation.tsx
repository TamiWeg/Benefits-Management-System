import React, { useState } from 'react';
import { beneficiaryService } from '../../services/beneficiaryService';

interface CardAssociationState {
  step: 'id_entry' | 'card_entry';
  idNumber: string;
  cardNumber: string;
  message: {
    text: string;
    type: 'error' | 'warning' | 'success';
  } | null;
  eligibilityChecked: boolean;
}

export const CardAssociation: React.FC = () => {
  const [state, setState] = useState<CardAssociationState>({
    step: 'id_entry',
    idNumber: '',
    cardNumber: '',
    message: null,
    eligibilityChecked: false
  });

  const [loading, setLoading] = useState(false);

  const handleIdChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, '').slice(0, 9);
    setState(prev => ({
      ...prev,
      idNumber: value,
      message: null,
      eligibilityChecked: false
    }));
  };

  const handleCardChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setState(prev => ({
      ...prev,
      cardNumber: e.target.value,
      message: null
    }));
  };

  const checkEligibility = async () => {
    if (state.idNumber.length !== 9) return;

    setLoading(true);
    try {
      const beneficiary = await beneficiaryService.getBeneficiaryByNationalId(state.idNumber);

      if (!beneficiary) {
        setState(prev => ({
          ...prev,
          message: {
            text: 'Not eligible for card',
            type: 'error'
          },
          eligibilityChecked: true
        }));
      } else if (beneficiary.cardNumber) {
        setState(prev => ({
          ...prev,
          message: {
            text: 'This eligible person already has a card',
            type: 'warning'
          },
          eligibilityChecked: true
        }));
      } else {
        setState(prev => ({
          ...prev,
          step: 'card_entry',
          message: {
            text: 'Eligible for card',
            type: 'success'
          },
          eligibilityChecked: true
        }));
      }
    } catch (error) {
      setState(prev => ({
        ...prev,
        message: {
          text: 'Error checking eligibility. Please try again.',
          type: 'error'
        }
      }));
    } finally {
      setLoading(false);
    }
  };

  const associateCard = async () => {
    if (!state.cardNumber.trim()) return;

    setLoading(true);
    try {
      // Check if card number already exists
      const cardExists = await beneficiaryService.checkCardExists(state.cardNumber);
      
      if (cardExists) {
        setState(prev => ({
          ...prev,
          message: {
            text: 'This card number already exists in the system',
            type: 'error'
          }
        }));
      } else {
        // Associate the card with the beneficiary
        await beneficiaryService.associateCard(state.idNumber, state.cardNumber);
        
        setState(prev => ({
          ...prev,
          message: {
            text: 'The card was associated successfully!',
            type: 'success'
          }
        }));
        
        // Auto-reset after 2 seconds
        setTimeout(resetForm, 2000);
      }
    } catch (error) {
      setState(prev => ({
        ...prev,
        message: {
          text: 'Error associating card. Please try again.',
          type: 'error'
        }
      }));
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setState({
      step: 'id_entry',
      idNumber: '',
      cardNumber: '',
      message: null,
      eligibilityChecked: false
    });
  };

  const clearId = () => {
    setState(prev => ({
      ...prev,
      idNumber: '',
      message: null,
      eligibilityChecked: false
    }));
  };

  const newSearch = () => {
    resetForm();
  };

  const getMessageStyles = (type: 'error' | 'warning' | 'success') => {
    const baseStyles = {
      padding: 'var(--spacing-md)',
      borderRadius: 'var(--border-radius)',
      margin: 'var(--spacing-md) 0',
      display: 'flex',
      alignItems: 'center',
      gap: 'var(--spacing-sm)',
      fontSize: 'var(--font-size-sm)',
      fontWeight: 500
    };

    switch (type) {
      case 'error':
        return {
          ...baseStyles,
          backgroundColor: 'var(--color-error-50)',
          color: 'var(--color-error-800)',
          border: '1px solid var(--color-error-200)'
        };
      case 'warning':
        return {
          ...baseStyles,
          backgroundColor: '#FEF3C7',
          color: '#92400E',
          border: '1px solid #FCD34D'
        };
      case 'success':
        return {
          ...baseStyles,
          backgroundColor: 'var(--color-success-50)',
          color: 'var(--color-success-800)',
          border: '1px solid var(--color-success-200)'
        };
    }
  };

  const getMessageIcon = (type: 'error' | 'warning' | 'success') => {
    switch (type) {
      case 'error':
        return (
          <svg style={{ height: '20px', width: '20px', flexShrink: 0 }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        );
      case 'warning':
        return (
          <svg style={{ height: '20px', width: '20px', flexShrink: 0 }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
          </svg>
        );
      case 'success':
        return (
          <svg style={{ height: '20px', width: '20px', flexShrink: 0 }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        );
    }
  };

  return (
    <div className="page-container">
      <div className="page-header">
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
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 9h3.75M15 12h3.75M15 15h3.75M4.5 19.5h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 19.5zm6-10.125a1.875 1.875 0 11-3.75 0 1.875 1.875 0 013.75 0z" />
            </svg>
          </div>
          <div>
            <h1 className="page-title">Card Association</h1>
            <p className="page-subtitle">Associate cards with eligible beneficiaries</p>
          </div>
        </div>
      </div>

      <div className="page-content">
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: '1fr 1fr', 
          gap: 'var(--spacing-xl)',
          alignItems: 'start'
        }}>
          {/* Left side - Form */}
          <div className="card">
            <div className="card-body">
            {/* ID Entry Section */}
            <div className="form-group">
              <label className="form-label">
                ID number
              </label>
              <input
                type="text"
                value={state.idNumber}
                onChange={handleIdChange}
                placeholder="Enter 9 digits"
                className="form-input"
                maxLength={9}
                disabled={loading}
                style={{
                  fontSize: 'var(--font-size-lg)',
                  textAlign: 'center',
                  letterSpacing: '0.1em'
                }}
              />
              <p style={{
                fontSize: 'var(--font-size-xs)',
                color: 'var(--text-tertiary)',
                margin: 'var(--spacing-xs) 0 0',
                textAlign: 'center'
              }}>
                {state.idNumber.length}/9 digits
              </p>
            </div>

            <div className="flex justify-center" style={{ margin: 'var(--spacing-xl) 0' }}>
              <button
                onClick={checkEligibility}
                disabled={state.idNumber.length !== 9 || loading}
                className="btn btn-primary"
                style={{
                  minWidth: '200px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 'var(--spacing-sm)'
                }}
              >
                {loading ? (
                  <>
                    <div className="animate-spin" style={{
                      height: '16px',
                      width: '16px',
                      border: '2px solid rgba(255, 255, 255, 0.3)',
                      borderTopColor: 'white',
                      borderRadius: '50%'
                    }}></div>
                    Checking...
                  </>
                ) : (
                  <>
                    <svg style={{ height: '16px', width: '16px' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Check eligibility
                  </>
                )}
              </button>
            </div>

            {/* Message Display */}
            {state.message && (
              <div style={getMessageStyles(state.message.type)}>
                {getMessageIcon(state.message.type)}
                <span>{state.message.text}</span>
              </div>
            )}

            {/* Action Buttons for ID scenarios */}
            {state.eligibilityChecked && state.message && state.step === 'id_entry' && (
              <div className="flex justify-center gap-4" style={{ margin: 'var(--spacing-lg) 0' }}>
                {state.message.type === 'error' && (
                  <button
                    onClick={clearId}
                    className="btn btn-ghost"
                    style={{
                      color: 'var(--color-error)',
                      borderColor: 'var(--color-error)'
                    }}
                  >
                    Clear
                  </button>
                )}
                {state.message.type === 'warning' && (
                  <button
                    onClick={newSearch}
                    className="btn btn-ghost"
                    style={{
                      color: '#92400E',
                      borderColor: '#FCD34D'
                    }}
                  >
                    New search
                  </button>
                )}
              </div>
            )}

            {/* Card Entry Section */}
            {state.step === 'card_entry' && (
              <>
                <div style={{
                  height: '1px',
                  background: 'var(--color-gray-200)',
                  margin: 'var(--spacing-xl) 0'
                }}></div>

                <div className="form-group">
                  <label className="form-label">
                    Card number
                  </label>
                  <input
                    type="text"
                    value={state.cardNumber}
                    onChange={handleCardChange}
                    placeholder="Enter card number (minimum 1 character)"
                    className="form-input"
                    disabled={loading}
                    style={{
                      fontSize: 'var(--font-size-lg)',
                      textAlign: 'center',
                      letterSpacing: '0.05em'
                    }}
                  />
                </div>

                <div className="flex justify-center" style={{ margin: 'var(--spacing-xl) 0' }}>
                  <button
                    onClick={associateCard}
                    disabled={!state.cardNumber.trim() || loading}
                    className="btn btn-success"
                    style={{
                      minWidth: '200px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: 'var(--spacing-sm)'
                    }}
                  >
                    {loading ? (
                      <>
                        <div className="animate-spin" style={{
                          height: '16px',
                          width: '16px',
                          border: '2px solid rgba(255, 255, 255, 0.3)',
                          borderTopColor: 'white',
                          borderRadius: '50%'
                        }}></div>
                        Associating...
                      </>
                    ) : (
                      <>
                        <svg style={{ height: '16px', width: '16px' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                        </svg>
                        Associate card
                      </>
                    )}
                  </button>
                </div>
              </>
            )}
            </div>
          </div>
          
          {/* Right side - Information or Status */}
          <div className="card" style={{ background: 'var(--color-gray-50)' }}>
            <div className="card-body">
              <h3 style={{ 
                fontSize: 'var(--font-size-lg)', 
                fontWeight: 600, 
                color: 'var(--text-primary)', 
                margin: '0 0 var(--spacing-lg)',
                display: 'flex',
                alignItems: 'center',
                gap: 'var(--spacing-sm)'
              }}>
                <svg style={{ height: '20px', width: '20px', color: 'var(--color-primary)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Instructions
              </h3>
              <div style={{ 
                display: 'flex', 
                flexDirection: 'column', 
                gap: 'var(--spacing-md)',
                color: 'var(--text-secondary)',
                fontSize: 'var(--font-size-sm)'
              }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--spacing-sm)' }}>
                  <span style={{ 
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '20px',
                    height: '20px',
                    borderRadius: '50%',
                    background: 'var(--color-primary)',
                    color: 'white',
                    fontSize: 'var(--font-size-xs)',
                    fontWeight: 600,
                    flexShrink: 0
                  }}>1</span>
                  <span>Enter the 9-digit National ID number</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--spacing-sm)' }}>
                  <span style={{ 
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '20px',
                    height: '20px',
                    borderRadius: '50%',
                    background: 'var(--color-primary)',
                    color: 'white',
                    fontSize: 'var(--font-size-xs)',
                    fontWeight: 600,
                    flexShrink: 0
                  }}>2</span>
                  <span>Click "Check eligibility" to verify the beneficiary</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--spacing-sm)' }}>
                  <span style={{ 
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '20px',
                    height: '20px',
                    borderRadius: '50%',
                    background: 'var(--color-primary)',
                    color: 'white',
                    fontSize: 'var(--font-size-xs)',
                    fontWeight: 600,
                    flexShrink: 0
                  }}>3</span>
                  <span>If eligible, enter the card number to associate</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--spacing-sm)' }}>
                  <span style={{ 
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '20px',
                    height: '20px',
                    borderRadius: '50%',
                    background: 'var(--color-primary)',
                    color: 'white',
                    fontSize: 'var(--font-size-xs)',
                    fontWeight: 600,
                    flexShrink: 0
                  }}>4</span>
                  <span>Click "Associate card" to complete the process</span>
                </div>
              </div>
              
              <div style={{ 
                marginTop: 'var(--spacing-xl)',
                padding: 'var(--spacing-md)',
                background: 'var(--color-primary-50)',
                borderRadius: 'var(--border-radius)',
                border: '1px solid var(--color-primary-200)'
              }}>
                <p style={{ 
                  margin: 0,
                  fontSize: 'var(--font-size-sm)',
                  color: 'var(--color-primary-800)',
                  fontWeight: 500
                }}>
                  💡 Only eligible beneficiaries without existing cards can receive new cards.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};