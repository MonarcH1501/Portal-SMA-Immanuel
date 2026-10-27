import React from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { LoginView } from '../components/LoginView';
import { useAuth } from '../hooks/useAuth';
import type { User } from '../types/gradebook';

export const LoginPage: React.FC = () => {
  const { currentUser, login } = useAuth();
  const navigate = useNavigate();

  if (currentUser) {
    if (currentUser.role === 'siswa') {
      return <Navigate to="/portal-siswa" replace />;
    }
    return <Navigate to="/dashboard" replace />;
  }

  const handleLoginSuccess = (user: User, token: string) => {
    login(user, token);
    if (user.role === 'siswa') {
      navigate('/portal-siswa');
    } else {
      navigate('/dashboard');
    }
  };

  return <LoginView onLoginSuccess={handleLoginSuccess} />;
};

export default LoginPage;
