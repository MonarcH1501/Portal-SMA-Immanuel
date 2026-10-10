import React from 'react';
import { useNavigate } from 'react-router-dom';
import { SupervisionView } from '../features/supervision';

export const SupervisionPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <SupervisionView
      onInspectAssignment={(assignmentId) => navigate(`/gradebook/${assignmentId}`)}
      onInspectLegger={(classId) => navigate(`/leger/${classId}`)}
    />
  );
};

export default SupervisionPage;
