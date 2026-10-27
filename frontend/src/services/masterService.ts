import { apiFetch } from './api';

export interface MasterOverviewData {
  stats: {
    total_students: number;
    male_students: number;
    female_students: number;
    trashed_students?: number;
    total_users: number;
    total_subjects: number;
    total_classes: number;
    total_assignments: number;
    active_academic_year: string;
  };
  users: Array<{
    id: number;
    name: string;
    email: string;
    nip: string | null;
    role: 'super_admin' | 'admin' | 'waka_kurikulum' | 'waka_kesiswaan' | 'kurikulum' | 'guru' | 'wali_kelas' | 'kepsek' | 'guru_piket' | 'sekretaris' | 'siswa';
    created_at: string;
  }>;
  subjects: Array<{
    id: number;
    code: string;
    name: string;
    default_kktp: number;
    total_assignments: number;
  }>;
  classes: Array<{
    id: number;
    academic_year_id: number;
    name: string;
    level: string;
    unit: string;
    jurusan: string;
    homeroom_teacher_id: number | null;
    homeroom_teacher_name: string | null;
    total_students: number;
  }>;
}

export type MasterUser = MasterOverviewData['users'][number];
export type MasterSubject = MasterOverviewData['subjects'][number];
export type MasterClass = MasterOverviewData['classes'][number];

export async function fetchMasterOverview(): Promise<MasterOverviewData> {
  return apiFetch<MasterOverviewData>('/master/overview');
}

export interface MasterStudent {
  id: number;
  nis: string;
  nisn: string;
  full_name: string;
  gender: string;
  status: string;
  deleted_at?: string | null;
  class_id: number | null;
  class_name: string | null;
  roll_number: number | null;
}

export async function fetchMasterStudents(params?: {
  search?: string;
  class_id?: number;
  trashed?: boolean;
  limit?: number;
  page?: number;
}): Promise<{ total: number; page?: number; limit?: number; students: MasterStudent[] }> {
  const q = new URLSearchParams();
  if (params?.search) q.append('search', params.search);
  if (params?.class_id) q.append('class_id', String(params.class_id));
  if (params?.trashed) q.append('trashed', 'true');
  if (params?.limit) q.append('limit', String(params.limit));
  if (params?.page) q.append('page', String(params.page));

  return apiFetch<{ total: number; page?: number; limit?: number; students: MasterStudent[] }>(
    `/master/students?${q.toString()}`
  );
}

export async function createMasterUser(data: {
  name: string;
  email: string;
  nip?: string;
  role: string;
  password?: string;
}): Promise<any> {
  return apiFetch<any>('/master/users', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

export async function updateMasterUser(
  id: number,
  data: { name: string; email: string; nip?: string; role: string; password?: string }
): Promise<any> {
  return apiFetch<any>(`/master/users/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  });
}

export async function deleteMasterUser(id: number): Promise<any> {
  return apiFetch<any>(`/master/users/${id}`, {
    method: 'DELETE',
  });
}

export async function createMasterSubject(data: {
  code: string;
  name: string;
  default_kktp: number;
}): Promise<any> {
  return apiFetch<any>('/master/subjects', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

export async function updateMasterSubject(
  id: number,
  data: { code: string; name: string; default_kktp: number }
): Promise<any> {
  return apiFetch<any>(`/master/subjects/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  });
}

export async function deleteMasterSubject(id: number): Promise<any> {
  return apiFetch<any>(`/master/subjects/${id}`, {
    method: 'DELETE',
  });
}

export async function createMasterClass(data: {
  name: string;
  level: string;
  academic_year_id?: number;
  unit?: string;
  jurusan?: string;
  homeroom_teacher_id?: number | null;
}): Promise<any> {
  return apiFetch<any>('/master/classes', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

export async function updateMasterClass(
  id: number,
  data: {
    name: string;
    level: string;
    academic_year_id?: number;
    unit?: string;
    jurusan?: string;
    homeroom_teacher_id?: number | null;
  }
): Promise<any> {
  return apiFetch<any>(`/master/classes/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  });
}

export async function deleteMasterClass(id: number): Promise<any> {
  return apiFetch<any>(`/master/classes/${id}`, {
    method: 'DELETE',
  });
}

export async function updateMasterStudent(
  id: number,
  data: { nis: string; nisn: string; full_name: string; gender: string; class_id?: number }
): Promise<any> {
  return apiFetch<any>(`/master/students/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  });
}

export async function deleteMasterStudent(id: number): Promise<any> {
  return apiFetch<any>(`/master/students/${id}`, {
    method: 'DELETE',
  });
}

export async function restoreMasterStudent(id: number): Promise<any> {
  return apiFetch<any>(`/master/students/${id}/restore`, {
    method: 'POST',
  });
}

export async function forceDeleteMasterStudent(id: number): Promise<any> {
  return apiFetch<any>(`/master/students/${id}/force`, {
    method: 'DELETE',
  });
}

export async function removeStudentFromClass(classId: number, studentId: number): Promise<any> {
  return apiFetch<any>(`/classes/${classId}/students/${studentId}`, {
    method: 'DELETE',
  });
}
