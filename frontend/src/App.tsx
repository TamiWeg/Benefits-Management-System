import './App.css';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { UserProvider } from './contexts/UserContext';
import ProtectedRoute from './components/auth/ProtectedRoute';
import AppLayout from './components/layout/AppLayout';
import UsersPage from './pages/UsersPage';
import BeneficiariesPage from './pages/BeneficiariesPage';
import CardAssociationPage from './pages/CardAssociationPage';
import DashboardPage from './pages/DashboardPage';
import LoginPage from './pages/LoginPage';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/dashboard" element={
            <AppLayout>
              <DashboardPage />
            </AppLayout>
          } />
          <Route path="/*" element={
            <ProtectedRoute>
              <AppLayout>
                <UserProvider>
                  <Routes>
                    <Route index element={<Navigate to="/beneficiaries" replace />} />
                    <Route path="users" element={<UsersPage />} />
                    <Route path="beneficiaries" element={<BeneficiariesPage />} />
                    <Route path="card-association" element={<CardAssociationPage />} />
                  </Routes>
                </UserProvider>
              </AppLayout>
            </ProtectedRoute>
          } />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;