import { apiFetch } from './api';
import type { User } from '../types/gradebook';

export interface LoginResponse {
  token: string;
  user: User;
}

export async function loginApi(email: string, password: string): Promise<LoginResponse> {
  return apiFetch<LoginResponse>('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });
}

export async function fetchUsers(): Promise<User[]> {
  return apiFetch<User[]>('/users');
}

export function getStoredUser(): User | null {
  try {
    const saved = localStorage.getItem('portal_ski_user');
    return saved ? JSON.parse(saved) : null;
  } catch {
    return null;
  }
}

export function setStoredUser(user: User, token?: string): void {
  localStorage.setItem('portal_ski_user', JSON.stringify(user));
  if (token) {
    localStorage.setItem('portal_ski_token', token);
  }
}

export interface ChangePasswordPayload {
  current_password: string;
  new_password: string;
  new_password_confirmation: string;
}

export async function changePasswordApi(payload: ChangePasswordPayload): Promise<{ is_default_password: boolean }> {
  return apiFetch<{ is_default_password: boolean }>('/auth/change-password', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function clearStoredUser(): void {
  localStorage.removeItem('portal_ski_user');
  localStorage.removeItem('portal_ski_token');
}
