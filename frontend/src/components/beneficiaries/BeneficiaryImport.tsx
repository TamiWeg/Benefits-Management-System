import React, { useState, useRef } from 'react';
import { ImportResult } from '../../types/beneficiary';

interface BeneficiaryImportProps {
  onImport: (file: File) => Promise<ImportResult>;
  onDownloadTemplate: () => Promise<void>;
  onClose: () => void;
}

export const BeneficiaryImport: React.FC<BeneficiaryImportProps> = ({
  onImport,
  onDownloadTemplate,
  onClose
}) => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [importing, setImporting] = useState(false);
  const [result, setResult] = useState<ImportResult | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const validateAndSetFile = (file: File) => {
    const allowedTypes = [
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', // .xlsx
      'application/vnd.ms-excel', // .xls
      'text/csv' // .csv
    ];
    
    const allowedExtensions = ['.xlsx', '.xls', '.csv'];
    const fileExtension = file.name.toLowerCase().substring(file.name.lastIndexOf('.'));
    
    if (allowedTypes.includes(file.type) || allowedExtensions.includes(fileExtension)) {
      setSelectedFile(file);
      setResult(null);
      return true;
    } else {
      alert('Please select a valid Excel file (.xlsx, .xls) or CSV file (.csv)');
      return false;
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (!validateAndSetFile(file)) {
        e.target.value = '';
      }
    }
  };

  const handleDragEnter = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) {
      validateAndSetFile(files[0]);
    }
  };

  const handleImport = async () => {
    if (!selectedFile) return;

    try {
      setImporting(true);
      const importResult = await onImport(selectedFile);
      setResult(importResult);
      
      if (importResult.success) {
        setTimeout(() => {
          onClose();
        }, 2000);
      }
    } catch (error) {
      console.error('Import error:', error);
    } finally {
      setImporting(false);
    }
  };

  const handleDownloadTemplate = async () => {
    try {
      await onDownloadTemplate();
    } catch (error) {
      console.error('Template download error:', error);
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
      padding: 'var(--spacing-lg)'
    }}>
      <div className="card animate-fadeIn" style={{
        width: '100%',
        maxWidth: '600px',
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
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
              </svg>
              Import Beneficiaries
            </h3>
            <button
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
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-xl)' }}>
            {/* Template Download */}
            <div style={{
              background: `linear-gradient(135deg, var(--color-primary-50) 0%, var(--color-primary-100) 100%)`,
              padding: 'var(--spacing-lg)',
              borderRadius: 'var(--border-radius-lg)',
              border: '1px solid var(--color-primary-200)'
            }}>
              <h4 style={{
                fontSize: 'var(--font-size-base)',
                fontWeight: 600,
                color: 'var(--color-primary-800)',
                margin: '0 0 var(--spacing-sm)',
                display: 'flex',
                alignItems: 'center',
                gap: 'var(--spacing-sm)'
              }}>
                <svg style={{ height: '20px', width: '20px' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Download Template
              </h4>
              <p style={{
                fontSize: 'var(--font-size-sm)',
                color: 'var(--color-primary-700)',
                margin: '0 0 var(--spacing-md)'
              }}>
                Download the Excel template with proper headers and required field markings.
              </p>
              <button
                onClick={handleDownloadTemplate}
                className="btn btn-secondary btn-sm"
              >
                Download Template
              </button>
            </div>

            {/* File Selection */}
            <div className="form-group">
              <label className="form-label">
                Select File (.xlsx, .xls, .csv)
              </label>
              <div style={{
                width: '100%',
                padding: 'var(--spacing-md)',
                border: `2px dashed ${dragActive ? 'var(--color-primary)' : 'var(--color-gray-300)'}`,
                borderRadius: 'var(--border-radius-lg)',
                background: dragActive ? 'var(--color-primary-50)' : 'var(--color-gray-50)',
                textAlign: 'center',
                cursor: 'pointer',
                transition: 'all var(--transition-fast)',
                position: 'relative'
              }}
              onMouseEnter={(e) => {
                if (!dragActive) {
                  e.currentTarget.style.borderColor = 'var(--color-primary)';
                  e.currentTarget.style.backgroundColor = 'var(--color-primary-50)';
                }
              }}
              onMouseLeave={(e) => {
                if (!dragActive) {
                  e.currentTarget.style.borderColor = 'var(--color-gray-300)';
                  e.currentTarget.style.backgroundColor = 'var(--color-gray-50)';
                }
              }}
              onClick={() => fileInputRef.current?.click()}
              onDragEnter={handleDragEnter}
              onDragLeave={handleDragLeave}
              onDragOver={handleDragOver}
              onDrop={handleDrop}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".xlsx,.xls,.csv"
                  onChange={handleFileSelect}
                  style={{
                    display: 'none'
                  }}
                />
                <div style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 'var(--spacing-sm)'
                }}>
                  <svg style={{ 
                    height: '32px', 
                    width: '32px', 
                    color: 'var(--color-primary)' 
                  }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                  </svg>
                  <div>
                    <p style={{ 
                      margin: 0, 
                      fontSize: 'var(--font-size-base)', 
                      fontWeight: 600, 
                      color: 'var(--text-primary)' 
                    }}>
                      Click to choose file
                    </p>
                    <p style={{ 
                      margin: 0, 
                      fontSize: 'var(--font-size-sm)', 
                      color: 'var(--text-secondary)' 
                    }}>
                      or drag and drop your Excel/CSV file here
                    </p>
                  </div>
                </div>
              </div>
              {selectedFile && (
                <p style={{
                  marginTop: 'var(--spacing-sm)',
                  fontSize: 'var(--font-size-sm)',
                  color: 'var(--color-accent)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 'var(--spacing-xs)'
                }}>
                  <svg style={{ height: '16px', width: '16px' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Selected: {selectedFile.name}
                </p>
              )}
            </div>

            {/* Import Result */}
            {result && (
              <div style={{
                padding: 'var(--spacing-lg)',
                borderRadius: 'var(--border-radius-lg)',
                background: result.success 
                  ? `linear-gradient(135deg, var(--color-accent-50) 0%, var(--color-accent-100) 100%)`
                  : `rgba(239, 68, 68, 0.1)`,
                border: result.success 
                  ? '1px solid var(--color-accent-200)'
                  : '1px solid rgba(239, 68, 68, 0.2)'
              }}>
                <div style={{
                  fontSize: 'var(--font-size-sm)',
                  color: result.success ? 'var(--color-accent-800)' : 'var(--color-error)'
                }}>
                  <h4 style={{
                    fontWeight: 600,
                    margin: '0 0 var(--spacing-sm)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 'var(--spacing-sm)'
                  }}>
                    {result.success ? (
                      <svg style={{ height: '20px', width: '20px' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    ) : (
                      <svg style={{ height: '20px', width: '20px' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    )}
                    Import Result
                  </h4>
                  <p style={{ margin: '0 0 var(--spacing-sm)' }}>{result.message}</p>
                  
                  {result.totalRows > 0 && (
                    <p style={{ margin: '0 0 var(--spacing-sm)' }}>
                      Total rows: {result.totalRows}, 
                      Successful: {result.successfulRows}
                    </p>
                  )}
                  
                  {result.errors && result.errors.length > 0 && (
                    <div style={{ marginTop: 'var(--spacing-md)' }}>
                      <h5 style={{ fontWeight: 600, margin: '0 0 var(--spacing-sm)' }}>Errors:</h5>
                      <div style={{ maxHeight: '120px', overflowY: 'auto' }}>
                        {result.errors.map((error, index) => (
                          <div key={index} style={{
                            fontSize: 'var(--font-size-xs)',
                            margin: '0 0 var(--spacing-xs)',
                            padding: 'var(--spacing-xs)',
                            background: 'rgba(239, 68, 68, 0.1)',
                            borderRadius: 'var(--border-radius-sm)'
                          }}>
                            Row {error.rowNumber}: {error.errorMessage}
                            {error.nationalId && ` (ID: ${error.nationalId})`}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Instructions */}
            <div style={{
              background: `linear-gradient(135deg, var(--color-gray-50) 0%, var(--color-gray-100) 100%)`,
              padding: 'var(--spacing-lg)',
              borderRadius: 'var(--border-radius-lg)',
              border: '1px solid var(--color-gray-200)'
            }}>
              <h4 style={{
                fontSize: 'var(--font-size-base)',
                fontWeight: 600,
                color: 'var(--text-primary)',
                margin: '0 0 var(--spacing-md)',
                display: 'flex',
                alignItems: 'center',
                gap: 'var(--spacing-sm)'
              }}>
                <svg style={{ height: '20px', width: '20px', color: 'var(--color-primary)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Import Instructions
              </h4>
              <ul style={{
                fontSize: 'var(--font-size-sm)',
                color: 'var(--text-secondary)',
                margin: 0,
                paddingLeft: 'var(--spacing-lg)',
                display: 'flex',
                flexDirection: 'column',
                gap: 'var(--spacing-xs)'
              }}>
                <li>National ID and Number of People are required fields</li>
                <li>The system will check for duplicate IDs</li>
                <li>If errors are found, the import will be rejected</li>
                <li>All data will be added to existing beneficiaries</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="card-footer">
          <div className="flex justify-end gap-4">
            <button
              onClick={onClose}
              className="btn btn-ghost"
              disabled={importing}
            >
              Cancel
            </button>
            <button
              onClick={handleImport}
              disabled={!selectedFile || importing}
              className="btn btn-primary"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 'var(--spacing-sm)'
              }}
            >
              {importing ? (
                <>
                  <div className="animate-pulse" style={{
                    height: '16px',
                    width: '16px',
                    borderRadius: 'var(--border-radius-full)',
                    background: 'rgba(255, 255, 255, 0.3)'
                  }}></div>
                  Importing...
                </>
              ) : (
                <>
                  <svg style={{ height: '16px', width: '16px' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                  </svg>
                  Import File
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};