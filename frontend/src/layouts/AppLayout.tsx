import React, { useState } from 'react';
import { Outlet, useNavigate, useLocation, Navigate } from 'react-router-dom';
import { Sidebar, type NavTab } from '../components/Sidebar';
import { Header } from '../components/Header';
import { SwitchAccountModal } from '../components/SwitchAccountModal';
import { useAuth } from '../hooks/useAuth';
import { useApp } from '../hooks/useApp';

export const AppLayout: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { currentUser, logout, openSwitchModal } = useAuth();
  const { assignments, activeAssignment, saveStatus, openKkmModal } = useApp();

  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }

  // Strict Role Route Boundaries
  if (['waka_kesiswaan', 'guru_piket', 'sekretaris'].includes(currentUser.role)) {
    const forbiddenForKesiswaan = ['/dashboard', '/gradebook', '/leger', '/rapor-mini', '/supervision', '/plotting', '/promotions', '/ppdb', '/master', '/roles'];
    if (forbiddenForKesiswaan.some((path) => location.pathname.startsWith(path))) {
      return <Navigate to="/kesiswaan" replace />;
    }
  }

  if (['waka_kurikulum', 'kurikulum'].includes(currentUser.role)) {
    if (location.pathname.startsWith('/kesiswaan')) {
      return <Navigate to="/dashboard" replace />;
    }
  }

  // Derive activeNav tab from current route path
  const getActiveNav = (pathname: string): NavTab => {
    if (pathname.startsWith('/kesiswaan')) return 'kesiswaan';
    if (pathname.startsWith('/gradebook')) return 'gradebook';
    if (pathname.startsWith('/leger')) return 'legger';
    if (pathname.startsWith('/rapor-mini')) return 'rapor-mini';
    if (pathname.startsWith('/supervision')) return 'supervision';
    if (pathname.startsWith('/plotting')) return 'plotting';
    if (pathname.startsWith('/promotions')) return 'promotions';
    if (pathname.startsWith('/ppdb')) return 'ppdb';
    if (pathname.startsWith('/master')) return 'master';
    if (pathname.startsWith('/roles')) return 'roles';
    return 'dashboard';
  };
  const activeNav = getActiveNav(location.pathname);

  const handleNavSelect = (nav: NavTab) => {
    setMobileSidebarOpen(false);
    switch (nav) {
      case 'dashboard':
        navigate('/dashboard');
        break;
      case 'kesiswaan':
        navigate('/kesiswaan');
        break;
      case 'gradebook': {
        const targetId = activeAssignment?.id || assignments[0]?.id || 1;
        navigate(`/gradebook/${targetId}`);
        break;
      }
      case 'legger':
        navigate('/leger');
        break;
      case 'rapor-mini':
        navigate('/rapor-mini');
        break;
      case 'supervision':
        navigate('/supervision');
        break;
      case 'plotting':
        navigate('/plotting');
        break;
      case 'promotions':
        navigate('/promotions');
        break;
      case 'ppdb':
        navigate('/ppdb');
        break;
      case 'master':
        navigate('/master');
        break;
      case 'roles':
        navigate('/roles');
        break;
    }
  };

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden font-sans print:h-auto print:overflow-visible print:bg-white print:block">
      {/* 1. Desktop Sidebar */}
      <div className="hidden lg:flex shrink-0 h-full print:hidden">
        <Sidebar
          currentUser={currentUser}
          activeNav={activeNav}
          onSelectNav={handleNavSelect}
          onLogout={logout}
          collapsed={sidebarCollapsed}
          onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
        />
      </div>

      {/* 2. Mobile Sidebar Drawer */}
      {mobileSidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex print:hidden">
          <div
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity"
            onClick={() => setMobileSidebarOpen(false)}
          />
          <div className="relative flex-1 flex flex-col max-w-xs w-full bg-slate-900 z-10">
            <Sidebar
              currentUser={currentUser}
              activeNav={activeNav}
              onSelectNav={handleNavSelect}
              onLogout={logout}
              collapsed={false}
              onToggleCollapse={() => setMobileSidebarOpen(false)}
            />
          </div>
        </div>
      )}

      {/* 3. Main Workspace Area */}
      <div className="flex-1 flex flex-col h-full overflow-hidden print:h-auto print:overflow-visible print:block">
        <div className="print:hidden">
          <Header
            currentUser={currentUser}
            activeNav={activeNav}
            assignment={activeNav === 'gradebook' ? activeAssignment : null}
            assignments={assignments}
            onSelectAssignment={(id) => navigate(`/gradebook/${id}`)}
            saveStatus={saveStatus}
            onOpenMobileSidebar={() => setMobileSidebarOpen(true)}
            onSwitchAccount={openSwitchModal}
            onBackToDashboard={() => navigate('/dashboard')}
            onOpenKkmModal={openKkmModal}
          />
        </div>

        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 space-y-6 print:p-0 print:m-0 print:overflow-visible print:h-auto print:block print:space-y-0">
          <Outlet />
        </main>
      </div>

      {/* 4. Switch Account Modal for Quick Role Testing */}
      <div className="print:hidden">
        <SwitchAccountModal />
      </div>
    </div>
  );
};

export default AppLayout;
