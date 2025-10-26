import React, { useState, useEffect } from 'react';
import { User, CreateUser, UpdateUser, UserRole } from '../../types/user';
import { useUsers } from '../../contexts/UserContext';
import { validateCreateUser, validateUpdateUser } from '../../utils/validation';
import { getRoleLabel } from '../../utils/constants';

interface UserFormProps {
  user?: User;
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

const labelStyle: React.CSSProperties = {
  display: 'block',
  marginBottom: '12px',
  fontWeight: '800',
  color: '#000000',
  fontSize: '12px',
  textTransform: 'uppercase',
  letterSpacing: '0.5px'
};

const inputStyle: React.CSSProperties = {
  width: '100%',
  padding: '16px 15px',
  border: '2px solid #000000',
  borderRadius: '0',
  fontSize: '16px',
  color: '#000000',
  backgroundColor: '#ffffff',
  transition: 'all 0.2s ease',
  fontFamily: 'inherit'
};

const errorStyle: React.CSSProperties = {
  color: '#dc2626',
  fontSize: '12px',
  marginTop: '8px',
  fontWeight: '400'
};

const UserForm: React.FC<UserFormProps> = ({ user, isOpen, onClose, onSuccess }) => {
  const { createUser, updateUser, availableRoles, fetchAvailableRoles, loading } = useUsers();
  
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    role: UserRole.Clerk
  });
  
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  useEffect(() => {
    if (isOpen) {
      fetchAvailableRoles();
      if (user) {
        setFormData({
          fullName: user.fullName,
          email: user.email,
          phone: user.phone,
          password: '',
          confirmPassword: '',
          role: user.role
        });
      } else {
        setFormData({
          fullName: '',
          email: '',
          phone: '',
          password: '',
          confirmPassword: '',
          role: UserRole.Clerk
        });
      }
      setErrors({});
    }
  }, [isOpen, user, fetchAvailableRoles]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate form
    const validationErrors = user 
      ? validateUpdateUser(formData)
      : validateCreateUser(formData);

    if (validationErrors.length > 0) {
      const errorMap: Record<string, string> = {};
      validationErrors.forEach(error => {
        errorMap[error.field] = error.message;
      });
      setErrors(errorMap);
      return;
    }

    try {
      if (user) {
        const updateData: UpdateUser = {
          fullName: formData.fullName,
          email: formData.email,
          phone: formData.phone
        };
        
        if (formData.password) {
          updateData.password = formData.password;
          updateData.confirmPassword = formData.confirmPassword;
        }
        
        await updateUser(user.id, updateData);
      } else {
        const createData: CreateUser = {
          fullName: formData.fullName,
          email: formData.email,
          phone: formData.phone,
          password: formData.password,
          confirmPassword: formData.confirmPassword,
          role: formData.role
        };
        
        await createUser(createData);
      }
      
      onSuccess();
      onClose();
    } catch (error: any) {
      setErrors({ general: error.message });
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    const processedValue = name === 'role' ? parseInt(value) as UserRole : value;
    setFormData(prev => ({ ...prev, [name]: processedValue }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleFieldChange = (field: string, value: string | UserRole) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  if (!isOpen) return null;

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
              {user ? 'Edit User' : 'Add New User'}
            </h3>
            <button
              type="button"
              onClick={onClose}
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
          {errors.general && (
            <div style={{
              backgroundColor: '#fff5f5',
              color: '#dc2626',
              padding: '16px 20px',
              borderLeft: '4px solid #dc2626',
              marginBottom: '40px',
              fontSize: '14px',
              fontWeight: '400'
            }}>
              {errors.general}
            </div>
          )}

          <div style={{ marginBottom: '40px' }}>
            <label style={labelStyle}>FULL NAME *</label>
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleInputChange}
              style={{
                ...inputStyle,
                borderColor: errors.fullName ? '#dc2626' : '#000000'
              }}
              placeholder="Enter full name"
            />
            {errors.fullName && <div style={errorStyle}>{errors.fullName}</div>}
          </div>

          <div style={{ marginBottom: '40px' }}>
            <label style={labelStyle}>EMAIL *</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              style={{
                ...inputStyle,
                borderColor: errors.email ? '#dc2626' : '#000000'
              }}
              placeholder="Enter email address"
            />
            {errors.email && <div style={errorStyle}>{errors.email}</div>}
          </div>

          <div style={{ marginBottom: '40px' }}>
            <label style={labelStyle}>PHONE *</label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleInputChange}
              style={{
                ...inputStyle,
                borderColor: errors.phone ? '#dc2626' : '#000000'
              }}
              placeholder="050-1234567"
            />
            {errors.phone && <div style={errorStyle}>{errors.phone}</div>}
          </div>

          {!user && (
            <div style={{ marginBottom: '40px' }}>
              <label style={labelStyle}>ROLE *</label>
              <select
                name="role"
                value={formData.role}
                onChange={handleInputChange}
                style={{
                  ...inputStyle,
                  borderColor: errors.role ? '#dc2626' : '#000000'
                }}
              >
                {availableRoles.map(role => (
                  <option key={role} value={role}>
                    {getRoleLabel(role)}
                  </option>
                ))}
              </select>
              {errors.role && <div style={errorStyle}>{errors.role}</div>}
            </div>
          )}

          <div style={{ marginBottom: '40px' }}>
            <label style={labelStyle}>
              PASSWORD {!user && '*'}
              {user && <span style={{ fontSize: '12px', color: '#666', fontWeight: '400', textTransform: 'none' }}> (leave blank to keep current)</span>}
            </label>
            <div style={{ position: 'relative' }}>
              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                style={{
                  ...inputStyle,
                  paddingRight: '60px',
                  borderColor: errors.password ? '#dc2626' : '#000000'
                }}
                placeholder={user ? 'Enter new password' : 'Enter password'}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{
                  position: 'absolute',
                  right: '15px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  color: '#000000',
                  fontSize: '14px',
                  fontWeight: '700',
                  textTransform: 'uppercase'
                }}
              >
                {showPassword ? 'HIDE' : 'SHOW'}
              </button>
            </div>
            {errors.password && <div style={errorStyle}>{errors.password}</div>}
          </div>

          <div style={{ marginBottom: '60px' }}>
            <label style={labelStyle}>
              CONFIRM PASSWORD {!user && '*'}
            </label>
            <div style={{ position: 'relative' }}>
              <input
                type={showConfirmPassword ? 'text' : 'password'}
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleInputChange}
                style={{
                  ...inputStyle,
                  paddingRight: '60px',
                  borderColor: errors.confirmPassword ? '#dc2626' : '#000000'
                }}
                placeholder={user ? 'Confirm new password' : 'Confirm password'}
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                style={{
                  position: 'absolute',
                  right: '15px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  color: '#000000',
                  fontSize: '14px',
                  fontWeight: '700',
                  textTransform: 'uppercase'
                }}
              >
                {showConfirmPassword ? 'HIDE' : 'SHOW'}
              </button>
            </div>
            {errors.confirmPassword && <div style={errorStyle}>{errors.confirmPassword}</div>}
          </div>

          <div style={{ display: 'flex', gap: '20px', justifyContent: 'flex-start' }}>
            <button
              type="submit"
              disabled={loading}
              style={{
                padding: '16px 40px',
                backgroundColor: loading ? '#cccccc' : '#000000',
                color: '#ffffff',
                border: 'none',
                borderRadius: '0',
                cursor: loading ? 'not-allowed' : 'pointer',
                fontSize: '14px',
                fontWeight: '700',
                textTransform: 'uppercase',
                letterSpacing: '0.5px',
                transition: 'all 0.2s ease'
              }}
            >
              {loading ? 'SAVING...' : (user ? 'UPDATE USER' : 'CREATE USER')}
            </button>
            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              style={{
                padding: '16px 40px',
                backgroundColor: 'transparent',
                color: '#000000',
                border: '1px solid #000000',
                borderRadius: '0',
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
        </form>
        </div>
      </div>
    </div>
  );
};

export default UserForm;