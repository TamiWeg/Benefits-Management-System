import React, { useState, useEffect } from 'react';
import { BeneficiaryProvider, useBeneficiaryContext } from '../contexts/BeneficiaryContext';
import { useAuth } from '../contexts/AuthContext';
import { BeneficiaryList } from '../components/beneficiaries/BeneficiaryList';
import { BeneficiaryForm } from '../components/beneficiaries/BeneficiaryForm';
import { BeneficiaryImport } from '../components/beneficiaries/BeneficiaryImport';
import { DeleteBeneficiaryModal } from '../components/beneficiaries/DeleteBeneficiaryModal';
import SearchInput from '../components/common/SearchInput';
import { Beneficiary, CreateBeneficiaryDto, UpdateBeneficiaryDto } from '../types/beneficiary';
import { UserRole } from '../types/user';

const BeneficiariesPageContent: React.FC = () => {
  const { user } = useAuth();
  const {
    beneficiaries,
    loading,
    error,
    searchTerm,
    setSearchTerm,
    loadBeneficiaries,
    searchBeneficiaries,
    createBeneficiary,
    updateBeneficiary,
    deleteBeneficiary,
    importBeneficiaries,
    downloadTemplate,
    clearError
  } = useBeneficiaryContext();

  const [showForm, setShowForm] = useState(false);
  const [showImport, setShowImport] = useState(false);
  const [editingBeneficiary, setEditingBeneficiary] = useState<Beneficiary | undefined>();
  const [deletingBeneficiary, setDeletingBeneficiary] = useState<Beneficiary | undefined>();
  const [formLoading, setFormLoading] = useState(false);

  const canManage = user?.role === UserRole.Manager || user?.role === UserRole.Coordinator;
  const canAdd = user?.role === UserRole.Manager;
  const canImport = user?.role === UserRole.Manager;

  useEffect(() => {
    loadBeneficiaries();
  }, [loadBeneficiaries]);

  const handleSearch = (term: string) => {
    setSearchTerm(term);
    searchBeneficiaries(term);
  };

  const handleAddNew = () => {
    setEditingBeneficiary(undefined);
    setShowForm(true);
  };

  const handleEdit = (beneficiary: Beneficiary) => {
    setEditingBeneficiary(beneficiary);
    setShowForm(true);
  };

  const handleDelete = (beneficiary: Beneficiary) => {
    setDeletingBeneficiary(beneficiary);
  };

  const handleFormSave = async (data: CreateBeneficiaryDto | UpdateBeneficiaryDto) => {
    try {
      setFormLoading(true);
      
      if (editingBeneficiary) {
        await updateBeneficiary(editingBeneficiary.id, data);
      } else {
        await createBeneficiary(data);
      }
      
      setShowForm(false);
      setEditingBeneficiary(undefined);
    } catch (error) {
      console.error('Save error:', error);
    } finally {
      setFormLoading(false);
    }
  };

  const handleFormCancel = () => {
    setShowForm(false);
    setEditingBeneficiary(undefined);
  };

  const handleDeleteConfirm = async () => {
    if (!deletingBeneficiary) return;

    try {
      await deleteBeneficiary(deletingBeneficiary.id);
      setDeletingBeneficiary(undefined);
    } catch (error) {
      console.error('Delete error:', error);
    }
  };

  const handleDeleteCancel = () => {
    setDeletingBeneficiary(undefined);
  };

  const handleImportClose = () => {
    setShowImport(false);
  };

  // No longer blocking clerk access - they can view

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-2xl)' }}>
      {/* Header Section */}
      <div className="card" style={{
        background: 'rgba(255, 255, 255, 0.95)',
        backdropFilter: 'blur(10px)',
        boxShadow: 'var(--shadow-lg)',
        border: '1px solid rgba(255, 255, 255, 0.2)'
      }}>
        <div className="card-body">
          <div className="flex justify-between items-start" style={{ marginBottom: 'var(--spacing-xl)' }}>
            <div>
              <h1 style={{
                fontSize: 'var(--font-size-4xl)',
                fontWeight: 700,
                color: 'var(--text-primary)',
                margin: '0 0 var(--spacing-sm)'
              }}>
                Beneficiaries
              </h1>
              <p style={{
                color: 'var(--text-secondary)',
                fontSize: 'var(--font-size-base)',
                margin: 0
              }}>
                Manage and track all registered beneficiaries
              </p>
            </div>
            
            <div className="flex items-center gap-4">
              {canImport && (
                <button
                  onClick={() => setShowImport(true)}
                  className="btn btn-secondary"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 'var(--spacing-sm)'
                  }}
                >
                  <svg style={{ height: '20px', width: '20px' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                  </svg>
                  Import Excel
                </button>
              )}
              {canAdd && (
                <button
                  onClick={handleAddNew}
                  className="btn btn-primary"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 'var(--spacing-sm)'
                  }}
                >
                  <svg style={{ height: '20px', width: '20px' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  </svg>
                  Add Beneficiary
                </button>
              )}
            </div>
          </div>

          {/* Search and Stats */}
          <div className="flex justify-between items-center">
            <div style={{ maxWidth: '400px', flex: 1 }}>
              <SearchInput
                value={searchTerm}
                onChange={handleSearch}
                placeholder="Search beneficiaries..."
              />
            </div>
            
            <div className="flex items-center gap-8">
              <div style={{ textAlign: 'center' }}>
                <div style={{
                  fontSize: 'var(--font-size-3xl)',
                  fontWeight: 700,
                  color: 'var(--color-primary)',
                  lineHeight: 1
                }}>
                  {beneficiaries.length}
                </div>
                <div style={{
                  fontSize: 'var(--font-size-sm)',
                  color: 'var(--text-secondary)'
                }}>
                  Total Beneficiaries
                </div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{
                  fontSize: 'var(--font-size-3xl)',
                  fontWeight: 700,
                  color: 'var(--color-accent)',
                  lineHeight: 1
                }}>
                  {beneficiaries.filter(b => b.cardNumber && b.cardNumber !== 'no card').length}
                </div>
                <div style={{
                  fontSize: 'var(--font-size-sm)',
                  color: 'var(--text-secondary)'
                }}>
                  With Cards
                </div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{
                  fontSize: 'var(--font-size-3xl)',
                  fontWeight: 700,
                  color: 'var(--color-secondary)',
                  lineHeight: 1
                }}>
                  {beneficiaries.filter(b => !b.cardNumber || b.cardNumber === 'no card').length}
                </div>
                <div style={{
                  fontSize: 'var(--font-size-sm)',
                  color: 'var(--text-secondary)'
                }}>
                  Pending Cards
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div style={{
          background: 'rgba(239, 68, 68, 0.1)',
          color: 'var(--color-error)',
          padding: 'var(--spacing-lg)',
          borderRadius: 'var(--border-radius-lg)',
          border: '1px solid rgba(239, 68, 68, 0.2)'
        }}>
          <div className="flex items-center">
            <svg style={{ height: '20px', width: '20px', marginRight: 'var(--spacing-md)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <div style={{ flex: 1 }}>
              <p style={{ fontSize: 'var(--font-size-sm)', margin: 0 }}>{error}</p>
            </div>
            <button
              onClick={clearError}
              style={{
                color: 'var(--color-error)',
                background: 'transparent',
                border: 'none',
                cursor: 'pointer',
                padding: 'var(--spacing-xs)',
                marginLeft: 'var(--spacing-lg)'
              }}
            >
              <svg style={{ height: '20px', width: '20px' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      )}

      {/* Beneficiaries Table */}
      <div className="card" style={{
        background: 'rgba(255, 255, 255, 0.95)',
        backdropFilter: 'blur(10px)',
        boxShadow: 'var(--shadow-lg)',
        border: '1px solid rgba(255, 255, 255, 0.2)',
        overflow: 'hidden'
      }}>
        <div className="card-header">
          <div className="flex justify-between items-center">
            <h2 style={{
              fontSize: 'var(--font-size-xl)',
              fontWeight: 600,
              color: 'var(--text-primary)',
              margin: 0
            }}>
              Beneficiaries List
            </h2>
            {searchTerm && (
              <p style={{
                fontSize: 'var(--font-size-sm)',
                color: 'var(--text-secondary)',
                margin: 0
              }}>
                Showing results for "<span style={{ fontWeight: 500 }}>{searchTerm}</span>"
              </p>
            )}
          </div>
        </div>
        
        <BeneficiaryList
          beneficiaries={beneficiaries}
          onEdit={handleEdit}
          onDelete={handleDelete}
          loading={loading}
        />
        
        {!loading && beneficiaries.length === 0 && (
          <div className="text-center py-12">
            <div className="mx-auto h-16 w-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
              <svg className="h-8 w-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No beneficiaries found</h3>
            <p className="text-gray-600 mb-6">
              {searchTerm ? 'Try adjusting your search terms' : 'Get started by adding your first beneficiary'}
            </p>
            {canAdd && !searchTerm && (
              <button
                onClick={handleAddNew}
                className="inline-flex items-center px-4 py-2 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
              >
                <svg className="h-4 w-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
                Add First Beneficiary
              </button>
            )}
          </div>
        )}
      </div>

      {/* Modals */}
      {showForm && (
        <BeneficiaryForm
          beneficiary={editingBeneficiary}
          onSave={handleFormSave}
          onCancel={handleFormCancel}
          loading={formLoading}
        />
      )}

      {showImport && canImport && (
        <BeneficiaryImport
          onImport={importBeneficiaries}
          onDownloadTemplate={downloadTemplate}
          onClose={handleImportClose}
        />
      )}

      <DeleteBeneficiaryModal
        beneficiary={deletingBeneficiary}
        isOpen={!!deletingBeneficiary}
        onClose={handleDeleteCancel}
        onConfirm={handleDeleteConfirm}
        loading={loading}
      />
    </div>
  );
};

const BeneficiariesPage: React.FC = () => {
  return (
    <BeneficiaryProvider>
      <BeneficiariesPageContent />
    </BeneficiaryProvider>
  );
};

export default BeneficiariesPage;