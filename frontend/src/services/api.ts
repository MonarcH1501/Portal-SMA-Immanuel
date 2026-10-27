export const API_BASE_URL = import.meta.env.VITE_API_URL || '/api/v1';

export interface ApiResponse<T = any> {
  status: 'success' | 'error';
  message?: string;
  data: T;
}

/**
 * Base fetch wrapper with authorization header and error handling
 */
export async function apiFetch<T = any>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const token = localStorage.getItem('portal_ski_token');

  const headers: Record<string, string> = {
    Accept: 'application/json',
    ...(options.headers as Record<string, string>),
  };

  if (!(options.body instanceof FormData)) {
    headers['Content-Type'] = 'application/json';
  }

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const userStr = localStorage.getItem('portal_ski_user');
  if (userStr) {
    try {
      const u = JSON.parse(userStr);
      if (u.id) headers['X-User-Id'] = String(u.id);
      if (u.role) headers['X-User-Role'] = String(u.role);
    } catch {
      // Ignore parse error
    }
  }

  const url = endpoint.startsWith('http') ? endpoint : `${API_BASE_URL}${endpoint}`;
  const response = await fetch(url, {
    ...options,
    headers,
  });

  const json = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(json.message || `Terjadi kesalahan (HTTP ${response.status})`);
  }

  return json.data !== undefined ? json.data : json;
}

// Re-export granular domain services for backward compatibility
export * from './authService';
export * from './gradebookService';
export * from './leggerService';
export * from './supervisionService';
export * from './academicService';
export * from './masterService';
export * from './studentService';
