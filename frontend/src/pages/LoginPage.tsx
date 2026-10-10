import React from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { LoginView } from '../components/LoginView';
import { useAuth } from '../hooks/useAuth';
import type { User } from '../types/gradebook';

export const LoginPage: React.FC = () => {
  const { currentUser, login } = useAuth();
  const navigate = useNavigate();

  if (currentUser) {
    return <Navigate to="/dashboard" replace />;
  }

  const handleLoginSuccess = (user: User, token: string) => {
    login(user, token);
    navigate('/dashboard');
  };

  return <LoginView onLoginSuccess={handleLoginSuccess} />;
};

export default LoginPage;
