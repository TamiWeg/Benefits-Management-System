import React, { useState, useEffect, useMemo } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useUsers } from '../contexts/UserContext';
import { User, UserRole } from '../types/user';
import UserList from '../components/users/UserList';
import UserForm from '../components/users/UserForm';
import DeleteUserModal from '../components/users/DeleteUserModal';
import SearchInput from '../components/common/SearchInput';
import { getRoleLabel } from '../utils/constants';

const UsersPage: React.FC = () => {
  const { user: currentUser, logout } = useAuth();
  const { users, fetchUsers, searchUsers, searchTerm, setSearchTerm } = useUsers();
  
  const [showUserForm, setShowUserForm] = useState(false);
  const [editingUser, setEditingUser] = useState<User | undefined>();
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deletingUser, setDeletingUser] = useState<User | null>(null);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const userStatistics = useMemo(() => {
    const totalUsers = users.length;
    const administrators = users.filter(user => user.role === UserRole.Manager).length;
    return {
      totalUsers,
      administrators
    };
  }, [users]);

  const handleSearch = (term: string) => {
    setSearchTerm(term);
    searchUsers(term);
  };

  const handleAddUser = () => {
    setEditingUser(undefined);
    setShowUserForm(true);
  };

  const handleEditUser = (user: User) => {
    setEditingUser(user);
    setShowUserForm(true);
  };

  const handleDeleteUser = (user: User) => {
    setDeletingUser(user);
    setShowDeleteModal(true);
  };

  const handleFormSuccess = () => {
    // Refresh the user list by searching with current term
    searchUsers(searchTerm);
  };

  const handleDeleteSuccess = () => {
    // If user deleted themselves, logout
    if (deletingUser?.id === currentUser?.id) {
      logout();
    }
  };

  if (!currentUser) return null;

  return (
    <div style={{ minHeight: '100vh' }}>
      {/* Header Section */}
      <div className="card" style={{ marginBottom: 'var(--spacing-xl)' }}>
        <div className="card-body">
          <div className="flex justify-between items-start" style={{ marginBottom: 'var(--spacing-lg)' }}>
            <div>
              <h1 style={{
                fontSize: 'var(--font-size-4xl)',
                fontWeight: 700,
                color: 'var(--text-primary)',
                margin: 0,
                marginBottom: 'var(--spacing-sm)'
              }}>
                User Management
              </h1>
              <p style={{
                color: 'var(--text-secondary)',
                margin: 0,
                fontSize: 'var(--font-size-base)'
              }}>
                Manage system users and their permissions
              </p>
            </div>

            <div className="flex items-center gap-4">
              <button
                onClick={handleAddUser}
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
                Add User
              </button>
            </div>
          </div>

          {/* Search and Stats */}
          <div className="flex justify-between items-center">
            <div style={{ maxWidth: '400px', flex: 1 }}>
              <SearchInput
                value={searchTerm}
                onChange={handleSearch}
                placeholder="Search users by name, email, or role..."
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
                  {userStatistics.totalUsers}
                </div>
                <div style={{
                  fontSize: 'var(--font-size-sm)',
                  color: 'var(--text-secondary)'
                }}>
                  Total Users
                </div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{
                  fontSize: 'var(--font-size-3xl)',
                  fontWeight: 700,
                  color: 'var(--color-accent)',
                  lineHeight: 1
                }}>
                  {userStatistics.administrators}
                </div>
                <div style={{
                  fontSize: 'var(--font-size-sm)',
                  color: 'var(--text-secondary)'
                }}>
                  Administrators
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Users Table */}
      <div className="card">
        <div className="card-header">
          <div className="flex justify-between items-center">
            <h2 style={{
              fontSize: 'var(--font-size-xl)',
              fontWeight: 600,
              color: 'var(--text-primary)',
              margin: 0
            }}>
              System Users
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

        <div className="card-body" style={{ padding: 0 }}>
          <UserList
            onEditUser={handleEditUser}
            onDeleteUser={handleDeleteUser}
          />
        </div>
      </div>

      {/* User Form Modal */}
      <UserForm
        user={editingUser}
        isOpen={showUserForm}
        onClose={() => setShowUserForm(false)}
        onSuccess={handleFormSuccess}
      />

      {/* Delete Confirmation Modal */}
      <DeleteUserModal
        user={deletingUser}
        isOpen={showDeleteModal}
        onClose={() => {
          setShowDeleteModal(false);
          setDeletingUser(null);
        }}
        onSuccess={handleDeleteSuccess}
      />
    </div>
  );
};

export default UsersPage;