import { apiFetch } from './api';

export interface SetupMasterData {
  academic_years: Array<{ id: number; code: string; semester: string; is_active: boolean }>;
  classes: Array<{
    id: number;
    name: string;
    level: string;
    unit: string;
    jurusan?: string;
    academic_year_id?: number;
    academic_year?: string;
    semester?: string;
    is_active_year?: boolean;
    homeroom_teacher_id?: number | null;
    homeroom_teacher_name?: string | null;
    total_students?: number;
  }>;
  subjects: Array<{ id: number; code: string; name: string; default_kktp: number }>;
  teachers: Array<{ id: number; name: string; email: string; role: string; nip: string | null }>;
  assignments: Array<{
    id: number;
    academic_year_id: number;
    class_id: number;
    class_name: string;
    subject_id: number;
    subject_name: string;
    subject_code: string;
    teacher_id: number;
    teacher_name: string;
    kktp: number;
  }>;
  total_students: number;
}

export async function fetchSetupData(): Promise<SetupMasterData> {
  return apiFetch<SetupMasterData>('/setup-data');
}

export async function storeStudent(payload: {
  nis: string;
  nisn: string;
  full_name: string;
  gender: 'L' | 'P' | string;
  class_id: number;
}): Promise<any> {
  return apiFetch<any>('/students', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function batchImportStudents(payload: {
  class_id: number;
  students: Array<{
    nis: string;
    nisn: string;
    full_name: string;
    gender?: string;
  }>;
}): Promise<any> {
  return apiFetch<any>('/students/batch-import', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function storeTeacher(payload: {
  name: string;
  email: string;
  nip?: string;
  role: string;
  password?: string;
}): Promise<any> {
  return apiFetch<any>('/teachers', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function storeAssignment(payload: {
  academic_year_id: number;
  class_id: number;
  subject_id: number;
  teacher_id: number;
  kktp?: number;
}): Promise<any> {
  return apiFetch<any>('/assignments/assign', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function deleteAssignment(id: number): Promise<any> {
  return apiFetch<any>(`/assignments/${id}`, {
    method: 'DELETE',
  });
}

export interface PromotionSummary {
  classes: Array<{
    id: number;
    name: string;
    level: string;
    unit: string;
    jurusan?: string;
    academic_year_id?: number;
    homeroom_teacher_id?: number | null;
    homeroom_teacher_name?: string | null;
    student_count: number;
    subject_count?: number;
    subject_codes?: string[];
    subject_names?: string[];
  }>;
  total_active: number;
  graduated_count: number;
}

export async function fetchPromotionSummary(): Promise<PromotionSummary> {
  return apiFetch<PromotionSummary>('/promotions/summary');
}

export async function fetchClassStudentsForPromotion(classId: number): Promise<any[]> {
  return apiFetch<any[]>(`/promotions/classes/${classId}/students`);
}

export async function graduateTwelfthGrade(): Promise<any> {
  return apiFetch<any>('/promotions/graduate-twelfth', {
    method: 'POST',
  });
}

export async function promoteClassStudents(payload: {
  source_class_id: number;
  target_class_id: number;
  student_ids: number[];
}): Promise<any> {
  return apiFetch<any>('/promotions/promote', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function distributeElectivesApi(payload: {
  source_class_id?: number;
  distributions: Array<{ student_id: number; target_class_id: number }>;
}): Promise<any> {
  return apiFetch<any>('/promotions/distribute-electives', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function rolloverBatchApi(payload: {
  pairs: Array<{ source_class_id: number; target_class_id: number }>;
}): Promise<any> {
  return apiFetch<any>('/promotions/rollover-batch', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function updateHomeroomTeacherApi(
  classId: number,
  homeroomTeacherId: number | null
): Promise<any> {
  return apiFetch<any>(`/classes/${classId}/homeroom`, {
    method: 'POST',
    body: JSON.stringify({ homeroom_teacher_id: homeroomTeacherId }),
  });
}

export async function batchUpdateHomeroomApi(
  assignments: Array<{ class_id: number; homeroom_teacher_id: number | null }>
): Promise<any> {
  return apiFetch<any>('/classes/batch-homeroom', {
    method: 'POST',
    body: JSON.stringify({ assignments }),
  });
}

export interface ClassCurriculumData {
  class: {
    id: number;
    name: string;
    level: string;
    unit: string;
    jurusan?: string;
    academic_year_id: number;
  };
  all_subjects: Array<{
    id: number;
    code: string;
    name: string;
    default_kktp: number;
  }>;
  all_teachers: Array<{
    id: number;
    name: string;
    nip: string | null;
    role: string;
  }>;
  assigned_subject_ids: number[];
  assignments: Array<{
    assignment_id: number;
    subject_id: number;
    subject_name: string;
    subject_code: string;
    default_kktp: number;
    teacher_id: number | null;
    teacher_name: string | null;
    kktp: number;
  }>;
}

export async function fetchClassCurriculum(classId: number): Promise<ClassCurriculumData> {
  return apiFetch<ClassCurriculumData>(`/classes/${classId}/curriculum`);
}

export async function syncClassSubjects(classId: number, subjectIds: number[]): Promise<any> {
  return apiFetch<any>(`/classes/${classId}/curriculum`, {
    method: 'POST',
    body: JSON.stringify({ subject_ids: subjectIds }),
  });
}

export async function batchAssignClassTeachers(
  classId: number,
  assignments: Array<{ subject_id: number; teacher_id: number | null; kktp?: number }>
): Promise<any> {
  return apiFetch<any>(`/classes/${classId}/teachers`, {
    method: 'POST',
    body: JSON.stringify({ assignments }),
  });
}

// Aliases for compatibility
export const createStudent = storeStudent;
export const importBatchStudents = batchImportStudents;
export const createTeacher = storeTeacher;
export const assignCourse = storeAssignment;
