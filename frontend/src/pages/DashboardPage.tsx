import React from 'react';
import { useNavigate } from 'react-router-dom';
import { DashboardView } from '../components/DashboardView';
import { useAuth } from '../hooks/useAuth';
import { useApp } from '../hooks/useApp';

export const DashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const { assignments } = useApp();

  if (!currentUser) return null;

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
