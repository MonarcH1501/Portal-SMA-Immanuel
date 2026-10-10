import React from 'react';
import { AcademicSetupView } from '../features/academic';
import { useApp } from '../hooks/useApp';

export const PpdbPage: React.FC = () => {
  const { refreshAssignments } = useApp();

  return (
    <AcademicSetupView
      initialTab="student"
      onSuccessRefresh={refreshAssignments}
    />
  );
};

export default PpdbPage;
