import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { AppProvider } from './context/AppContext';
import { AppLayout } from './layouts/AppLayout';
import {
  LoginPage,
  DashboardPage,
  GradebookPage,
  LeggerPage,
  SupervisionPage,
  PlottingPage,
  PpdbPage,
  PromotionsPage,
  MasterDataPage,
  RoleAuthorizationPage,
  RaporMiniPage,
  KesiswaanPage,
  StudentPortalPage,
} from './pages';

export function App() {
  return (
    <AuthProvider>
      <AppProvider>
        <Routes>
          {/* Public Auth Route */}
          <Route path="/login" element={<LoginPage />} />

          {/* Dedicated Student Portal Route */}
          <Route path="/portal-siswa" element={<StudentPortalPage />} />

          {/* Authenticated Workspace Layout */}
          <Route element={<AppLayout />}>
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/kesiswaan" element={<KesiswaanPage />} />
            <Route path="/gradebook" element={<GradebookPage />} />
            <Route path="/gradebook/:assignmentId" element={<GradebookPage />} />
            <Route path="/leger" element={<LeggerPage />} />
            <Route path="/leger/:classId" element={<LeggerPage />} />
            <Route path="/rapor-mini" element={<RaporMiniPage />} />
            <Route path="/rapor-mini/:classId" element={<RaporMiniPage />} />
            <Route path="/supervision" element={<SupervisionPage />} />
            <Route path="/plotting" element={<PlottingPage />} />
            <Route path="/promotions" element={<PromotionsPage />} />
            <Route path="/ppdb" element={<PpdbPage />} />
            <Route path="/master" element={<MasterDataPage />} />
            <Route path="/roles" element={<RoleAuthorizationPage />} />

            {/* Root and Fallback redirects */}
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Route>
        </Routes>
      </AppProvider>
    </AuthProvider>
  );
}

export default App;
