import { useNavigate, Navigate } from 'react-router-dom';
import { DashboardView } from '../features/dashboard';
import { useAuth } from '../hooks/useAuth';
import { useApp } from '../hooks/useApp';

export const DashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const { assignments } = useApp();

  if (!currentUser) return null;

  if (['waka_kesiswaan', 'guru_piket', 'sekretaris'].includes(currentUser.role)) {
    return <Navigate to="/kesiswaan" replace />;
  }

  return (
    <DashboardView
      currentUser={currentUser}
      assignments={assignments}
      onOpenGradebook={(assignmentId) => navigate(`/gradebook/${assignmentId}`)}
      onOpenLegger={(classId) => navigate(`/leger/${classId}`)}
      onOpenSupervision={() => navigate('/supervision')}
    />
  );
};

export default DashboardPage;
