import React from 'react';
import Navbar from './Navbar';
import Sidebar from './Sidebar';

interface AppLayoutProps {
  children: React.ReactNode;
}

const AppLayout: React.FC<AppLayoutProps> = ({ children }) => {
  return (
    <div style={{
      minHeight: '100vh',
      background: `linear-gradient(135deg, var(--bg-secondary) 0%, var(--bg-primary) 50%, var(--color-primary-50) 100%)`,
      fontFamily: 'var(--font-family-primary)'
    }}>
      <div className="app-layout">
        <Sidebar />
        <div className="app-main">
          <Navbar />
          <main className="app-content">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
};

export default AppLayout;