import { apiFetch } from './api';
import type {
  Assignment,
  GradebookData,
  TpAnalyticsItem,
} from '../types/gradebook';

export async function fetchAssignments(teacherId?: number): Promise<Assignment[]> {
  const endpoint = teacherId
    ? `/assignments?teacher_id=${teacherId}`
    : '/assignments';
  return apiFetch<Assignment[]>(endpoint);
}

export async function fetchGradebook(assignmentId: number): Promise<GradebookData> {
  return apiFetch<GradebookData>(`/assignments/${assignmentId}/gradebook`);
}

export async function updateGradeCell(payload: {
  course_assignment_id: number;
  learning_objective_id: number;
  student_id: number;
  field: string;
  value: number | null | string;
}): Promise<any> {
  return apiFetch<any>('/scores/update-cell', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function updateAssignmentKkm(assignmentId: number, kkm: number): Promise<any> {
  return apiFetch<any>(`/assignments/${assignmentId}/kkm`, {
    method: 'PATCH',
    body: JSON.stringify({ kkm }),
  });
}

export async function fetchAnalytics(assignmentId: number): Promise<{
  assignment: Assignment;
  tp_analytics: TpAnalyticsItem[];
}> {
  return apiFetch<{
    assignment: Assignment;
    tp_analytics: TpAnalyticsItem[];
  }>(`/assignments/${assignmentId}/analytics`);
}

export async function createLearningObjectiveApi(
  assignmentId: number,
  data: {
    short_name: string;
    description: string;
    material_scope?: string;
    code?: string;
    order_number?: number;
  }
): Promise<any> {
  return apiFetch<any>(`/assignments/${assignmentId}/tps`, {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

export async function updateLearningObjectiveApi(
  tpId: number,
  data: {
    short_name: string;
    description: string;
    material_scope?: string;
    code?: string;
    order_number?: number;
  }
): Promise<any> {
  return apiFetch<any>(`/tps/${tpId}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  });
}

export async function deleteLearningObjectiveApi(tpId: number): Promise<any> {
  return apiFetch<any>(`/tps/${tpId}`, {
    method: 'DELETE',
  });
}

export interface AvailableStudentItem {
  id: number;
  nis: string;
  nisn: string;
  full_name: string;
  gender: 'L' | 'P';
  current_class_name?: string | null;
  current_class_id?: number | null;
}

export async function fetchAvailableStudents(
  classId: number,
  search?: string
): Promise<AvailableStudentItem[]> {
  const query = search ? `?search=${encodeURIComponent(search)}` : '';
  const res = await apiFetch<any>(
    `/classes/${classId}/available-students${query}`
  );
  return Array.isArray(res) ? res : (Array.isArray(res?.data) ? res.data : []);
}

export async function addStudentToClassApi(
  classId: number,
  payload: {
    student_id?: number;
    nis?: string;
    nisn?: string;
    full_name?: string;
    gender?: string;
    transfer?: boolean;
  }
): Promise<{ status: string; message: string; data?: any }> {
  return apiFetch<any>(`/classes/${classId}/students`, {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function removeStudentFromClassApi(
  classId: number,
  studentId: number
): Promise<{ status: string; message: string; data?: any }> {
  return apiFetch<any>(`/classes/${classId}/students/${studentId}`, {
    method: 'DELETE',
  });
}

export async function bulkRemoveStudentsFromClassApi(
  classId: number,
  studentIds: number[]
): Promise<{ status: string; message: string; data?: any }> {
  return apiFetch<any>(`/classes/${classId}/students/bulk-remove`, {
    method: 'POST',
    body: JSON.stringify({ student_ids: studentIds }),
  });
}

export async function sortClassStudentsAlphabeticalApi(
  classId: number
): Promise<{ status: string; message: string }> {
  return apiFetch<any>(`/classes/${classId}/students/sort-alphabetical`, {
    method: 'POST',
  });
}

export interface ImportExcelResultItem {
  status: 'success' | 'error';
  file: string;
  class_name?: string;
  subject_name?: string;
  subject_code?: string;
  assignment_id?: number;
  students_imported?: number;
  tps_count?: number;
  kktp?: number;
  message?: string;
}

export interface ImportExcelResponse {
  status: 'success' | 'error';
  total_files: number;
  successful_count: number;
  failed_count: number;
  results: ImportExcelResultItem[];
  message?: string;
}

export async function importParsedExcelGrades(
  filesData: any[]
): Promise<ImportExcelResponse> {
  return apiFetch<ImportExcelResponse>('/gradebook/import-excel', {
    method: 'POST',
    body: JSON.stringify({ files_data: filesData }),
  });
}

export async function importExcelGrades(
  files: File[],
  assignmentId?: number
): Promise<ImportExcelResponse> {
  const formData = new FormData();
  files.forEach((f) => {
    formData.append('files[]', f);
  });
  if (assignmentId) {
    formData.append('assignment_id', String(assignmentId));
  }

  return apiFetch<ImportExcelResponse>('/gradebook/import-excel', {
    method: 'POST',
    body: formData,
  });
}
