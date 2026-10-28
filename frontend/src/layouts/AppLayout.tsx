import React, { useState } from 'react';
import { Outlet, useNavigate, useLocation, Navigate } from 'react-router-dom';
import { AlertTriangle, X } from 'lucide-react';
import { Sidebar, type NavTab } from '../components/Sidebar';
import { Header } from '../components/Header';
import { ChangePasswordModal } from '../components/ChangePasswordModal';
import { useAuth } from '../hooks/useAuth';
import { useApp } from '../hooks/useApp';

export const AppLayout: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { currentUser, logout } = useAuth();
  const { assignments, activeAssignment, saveStatus, openKkmModal, fontSize } = useApp();

  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [changePasswordOpen, setChangePasswordOpen] = useState(false);
  const [dismissDefaultPasswordBanner, setDismissDefaultPasswordBanner] = useState(false);

  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }

  // Strict Role Route Boundaries (Khusus akun siswa terkunci ke portal-siswa)
  if (currentUser.role === 'siswa') {
    return <Navigate to="/portal-siswa" replace />;
  }

  // Strict Role Route Boundaries (Khusus akun sekretaris kelas terkunci ke kesiswaan)
  if (currentUser.role === 'sekretaris') {
    const forbiddenForSekretaris = ['/dashboard', '/gradebook', '/leger', '/rapor-mini', '/supervision', '/plotting', '/promotions', '/ppdb', '/master', '/roles'];
    if (forbiddenForSekretaris.some((path) => location.pathname.startsWith(path))) {
      return <Navigate to="/kesiswaan" replace />;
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
          onOpenChangePassword={() => setChangePasswordOpen(true)}
        />
      </div>

      {/* 2. Mobile Sidebar Drawer */}
      {mobileSidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex print:hidden">
          <div
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity"
            onClick={() => setMobileSidebarOpen(false)}
          />
          <div className="relative flex flex-col w-72 max-w-[85vw] h-full bg-blue-900 z-10 shadow-2xl overflow-hidden">
            <Sidebar
              currentUser={currentUser}
              activeNav={activeNav}
              onSelectNav={handleNavSelect}
              onLogout={logout}
              collapsed={false}
              onToggleCollapse={() => setMobileSidebarOpen(false)}
              onOpenChangePassword={() => {
                setMobileSidebarOpen(false);
                setChangePasswordOpen(true);
              }}
              isMobile={true}
              onCloseMobile={() => setMobileSidebarOpen(false)}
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
            onBackToDashboard={() => navigate('/dashboard')}
            onOpenKkmModal={openKkmModal}
            onOpenChangePassword={() => setChangePasswordOpen(true)}
          />

          {/* Optional Default Password Alert Banner */}
          {currentUser.is_default_password && !dismissDefaultPasswordBanner && (
            <div className="bg-amber-50 border-b border-amber-200 px-3 py-2 sm:px-6 flex items-center justify-between text-xs text-amber-900 gap-2">
              <div className="flex items-center gap-2 overflow-hidden">
                <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                <span className="truncate sm:whitespace-normal">Ganti kata sandi default demi keamanan akun.</span>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setChangePasswordOpen(true)}
                  className="font-bold text-amber-900 hover:text-amber-950 underline underline-offset-2 cursor-pointer whitespace-nowrap"
                >
                  Ganti
                </button>
                <button
                  type="button"
                  onClick={() => setDismissDefaultPasswordBanner(true)}
                  className="text-amber-600 hover:text-amber-900 p-0.5 rounded cursor-pointer"
                  title="Tutup pemberitahuan"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}
        </div>

        <main
          data-font-size={fontSize}
          className={`flex-1 overflow-y-auto p-3 sm:p-6 lg:p-8 space-y-4 sm:space-y-6 print:p-0 print:m-0 print:overflow-visible print:h-auto print:block print:space-y-0 ${
            fontSize === 'small'
              ? 'text-xs'
              : fontSize === 'large'
              ? 'text-base'
              : fontSize === 'xlarge'
              ? 'text-lg'
              : 'text-sm'
          }`}
        >
          <Outlet />
        </main>
      </div>

      {/* 4. Change Password Modal */}
      <ChangePasswordModal
        isOpen={changePasswordOpen}
        onClose={() => setChangePasswordOpen(false)}
      />
    </div>
  );
};

export default AppLayout;
