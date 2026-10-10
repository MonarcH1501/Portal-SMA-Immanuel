import { apiFetch } from './api';

export interface RoleDefinition {
  id: string;
  name: string;
  badge: string;
  color: string;
  description: string;
  user_count?: number;
}

export interface PermissionItem {
  key: string;
  label: string;
  description: string;
}

export interface PermissionGroup {
  category: string;
  description: string;
  permissions: PermissionItem[];
}

export interface RoleMatrixData {
  roles: RoleDefinition[];
  permission_groups: PermissionGroup[];
  matrix: Record<string, Record<string, boolean>>;
}

export async function fetchRoleMatrix(): Promise<RoleMatrixData> {
  return apiFetch<RoleMatrixData>('/roles/matrix');
}

export async function updateRoleMatrix(matrix: Record<string, Record<string, boolean>>): Promise<any> {
  return apiFetch<any>('/roles/matrix', {
    method: 'POST',
    body: JSON.stringify({ matrix }),
  });
}

export async function resetRoleMatrix(): Promise<any> {
  return apiFetch<any>('/roles/matrix/reset', {
    method: 'POST',
  });
}

export async function updateUserRoleApi(userId: number, role: string): Promise<any> {
  return apiFetch<any>(`/roles/users/${userId}/role`, {
    method: 'PUT',
    body: JSON.stringify({ role }),
  });
}
