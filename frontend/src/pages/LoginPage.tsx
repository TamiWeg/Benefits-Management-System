import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { validateEmail } from '../utils/validation';

const LoginPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const { login } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Please enter both email and password');
      return;
    }

    if (!validateEmail(email)) {
      setError('Please enter a valid email address');
      return;
    }

    setLoading(true);
    try {
      await login({ email, password });
    } catch (err: any) {
      setError(err.response?.data?.message || 'Login failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  // Quick login function
  const quickLogin = () => {
    setEmail('admin@grantmanagement.com');
    setPassword('admin123');
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: `linear-gradient(135deg, var(--color-primary-50) 0%, var(--bg-primary) 50%, var(--color-primary-100) 100%)`,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 'var(--spacing-lg)',
      fontFamily: 'var(--font-family-primary)'
    }}>
      <div style={{ maxWidth: '480px', width: '100%' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 'var(--spacing-2xl)' }}>
          <div style={{
            margin: '0 auto var(--spacing-xl)',
            height: '80px',
            width: '80px',
            background: `linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-light) 100%)`,
            borderRadius: 'var(--border-radius-2xl)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: 'var(--shadow-xl)'
          }}>
            <svg style={{ height: '40px', width: '40px', color: 'var(--text-inverse)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          </div>
          <h1 style={{
            fontSize: 'var(--font-size-4xl)',
            fontWeight: 700,
            color: 'var(--text-primary)',
            margin: '0 0 var(--spacing-sm)'
          }}>
            Grant Management System
          </h1>
          <p style={{
            color: 'var(--text-secondary)',
            fontSize: 'var(--font-size-lg)',
            margin: 0
          }}>
            Secure access to manage beneficiaries and grants
          </p>
        </div>

        {/* Login Form */}
        <div className="card" style={{
          background: 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(10px)',
          borderRadius: 'var(--border-radius-2xl)',
          boxShadow: 'var(--shadow-2xl)',
          border: '1px solid rgba(255, 255, 255, 0.2)',
          padding: 'var(--spacing-2xl)'
        }}>
          <form style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-xl)' }} onSubmit={handleSubmit}>
            {error && (
              <div style={{
                background: 'rgba(239, 68, 68, 0.1)',
                color: 'var(--color-error)',
                padding: 'var(--spacing-lg)',
                borderRadius: 'var(--border-radius-lg)',
                border: '1px solid rgba(239, 68, 68, 0.2)',
                fontSize: 'var(--font-size-sm)',
                display: 'flex',
                alignItems: 'center',
                gap: 'var(--spacing-sm)'
              }}>
                <svg style={{ height: '20px', width: '20px', flexShrink: 0 }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {error}
              </div>
            )}
            
            <div className="form-group">
              <label htmlFor="email" className="form-label">
                Email Address
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={loading}
                className="form-input"
                placeholder="Enter your email"
                style={{ 
                  background: 'rgba(255, 255, 255, 0.8)'
                }}
              />
            </div>

            <div className="form-group">
              <label htmlFor="password" className="form-label">
                Password
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={loading}
                className="form-input"
                placeholder="Enter your password"
                style={{ 
                  background: 'rgba(255, 255, 255, 0.8)'
                }}
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary btn-lg"
              style={{
                width: '100%',
                transform: loading ? 'none' : undefined,
                boxShadow: loading ? 'var(--shadow-sm)' : 'var(--shadow-lg)'
              }}
            >
              {loading ? (
                <div className="flex items-center justify-center gap-2">
                  <div className="animate-pulse" style={{
                    height: '20px',
                    width: '20px',
                    borderRadius: 'var(--border-radius-full)',
                    border: '2px solid rgba(255, 255, 255, 0.3)',
                    borderTop: '2px solid white'
                  }}></div>
                  Signing in...
                </div>
              ) : (
                'Sign In'
              )}
            </button>
          </form>

          {/* Demo Credentials */}
          <div style={{
            marginTop: 'var(--spacing-2xl)',
            paddingTop: 'var(--spacing-xl)',
            borderTop: '1px solid var(--color-gray-200)'
          }}>
            <div style={{ textAlign: 'center', marginBottom: 'var(--spacing-lg)' }}>
              <span style={{
                fontSize: 'var(--font-size-sm)',
                fontWeight: 500,
                color: 'var(--text-tertiary)'
              }}>
                Demo Access
              </span>
            </div>
            <div style={{
              background: `linear-gradient(135deg, var(--color-gray-50) 0%, var(--color-primary-50) 100%)`,
              padding: 'var(--spacing-lg)',
              borderRadius: 'var(--border-radius-lg)',
              border: '1px solid var(--color-gray-200)'
            }}>
              <div style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 'var(--spacing-sm)',
                fontSize: 'var(--font-size-sm)'
              }}>
                <div className="flex justify-between items-center">
                  <span style={{ fontWeight: 500, color: 'var(--text-secondary)' }}>Email:</span>
                  <span style={{
                    color: 'var(--text-primary)',
                    fontFamily: 'monospace',
                    background: 'var(--bg-surface)',
                    padding: '2px 6px',
                    borderRadius: 'var(--border-radius-sm)',
                    fontSize: 'var(--font-size-xs)'
                  }}>
                    admin@grantmanagement.com
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span style={{ fontWeight: 500, color: 'var(--text-secondary)' }}>Password:</span>
                  <span style={{
                    color: 'var(--text-primary)',
                    fontFamily: 'monospace',
                    background: 'var(--bg-surface)',
                    padding: '2px 6px',
                    borderRadius: 'var(--border-radius-sm)',
                    fontSize: 'var(--font-size-xs)'
                  }}>
                    admin123
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span style={{ fontWeight: 500, color: 'var(--text-secondary)' }}>Role:</span>
                  <span style={{
                    padding: 'var(--spacing-xs) var(--spacing-sm)',
                    background: 'var(--color-primary-100)',
                    color: 'var(--color-primary-800)',
                    borderRadius: 'var(--border-radius-full)',
                    fontSize: 'var(--font-size-xs)',
                    fontWeight: 500
                  }}>
                    Manager
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={quickLogin}
                className="btn btn-ghost"
                style={{
                  width: '100%',
                  marginTop: 'var(--spacing-md)',
                  background: 'var(--bg-surface)',
                  border: '1px solid var(--color-gray-300)'
                }}
              >
                Auto-fill Credentials
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div style={{
          textAlign: 'center',
          fontSize: 'var(--font-size-sm)',
          color: 'var(--text-tertiary)',
          marginTop: 'var(--spacing-2xl)'
        }}>
          <p style={{ margin: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 'var(--spacing-sm)' }}>
            <svg style={{ height: '16px', width: '16px' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
            Secure access • Built with modern technology
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;