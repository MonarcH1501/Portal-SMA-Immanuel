import { apiFetch } from './api';
import type {
  AttendanceRosterData,
  AttendanceStatus,
  KesiswaanOverviewData,
  MonthlyRecapItem,
  StudentViolation,
  ViolationRule,
  FollowUpAction,
  LateArrivalPayload,
} from '../types/kesiswaan';

export interface ClassOption {
  id: number;
  name: string;
  level: string;
  homeroom_teacher_name: string | null;
  student_count: number;
}

export async function fetchKesiswaanOverview(date?: string): Promise<KesiswaanOverviewData> {
  const query = date ? `?date=${date}` : '';
  return apiFetch<KesiswaanOverviewData>(`/kesiswaan/overview${query}`);
}

export async function fetchKesiswaanClasses(): Promise<ClassOption[]> {
  return apiFetch<ClassOption[]>('/kesiswaan/classes');
}

export async function fetchAttendanceRoster(classId: number, date: string): Promise<AttendanceRosterData> {
  return apiFetch<AttendanceRosterData>(`/kesiswaan/attendance?class_id=${classId}&date=${date}`);
}

export interface SaveAttendancePayload {
  class_id: number;
  date: string;
  roster: Array<{
    student_id: number;
    status: AttendanceStatus;
    late_minutes?: number;
    late_type?: 'TP' | 'TM' | null;
    notes?: string | null;
  }>;
  trigger_auto_violation?: boolean;
}

export async function saveAttendanceBatch(payload: SaveAttendancePayload): Promise<{ message: string }> {
  return apiFetch<{ message: string }>('/kesiswaan/attendance/batch', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function recordLateArrival(payload: LateArrivalPayload): Promise<{ message: string; data: any }> {
  return apiFetch<{ message: string; data: any }>('/kesiswaan/attendance/record-late', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function fetchMonthlyRecap(
  classId: number,
  month: number,
  year: number
): Promise<{ class: any; month: number; year: number; recap: MonthlyRecapItem[] }> {
  return apiFetch<{ class: any; month: number; year: number; recap: MonthlyRecapItem[] }>(
    `/kesiswaan/attendance/monthly?class_id=${classId}&month=${month}&year=${year}`
  );
}

export async function fetchViolationRules(category?: string, search?: string): Promise<{ categories: string[]; rules: ViolationRule[] }> {
  const params = new URLSearchParams();
  if (category && category !== 'all') params.append('category', category);
  if (search) params.append('search', search);
  return apiFetch<{ categories: string[]; rules: ViolationRule[] }>(`/kesiswaan/rules?${params.toString()}`);
}

export async function createViolationRule(payload: {
  code: string;
  category: string;
  name: string;
  points: number;
}): Promise<ViolationRule> {
  return apiFetch<ViolationRule>('/kesiswaan/rules', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export interface FetchViolationsParams {
  class_id?: number | 'all';
  student_id?: number;
  category?: string;
  search?: string;
  page?: number;
  per_page?: number;
}

export interface PaginatedViolations {
  data: StudentViolation[];
  current_page: number;
  last_page: number;
  total: number;
  per_page: number;
}

export async function fetchViolations(params: FetchViolationsParams = {}): Promise<PaginatedViolations> {
  const query = new URLSearchParams();
  if (params.class_id && params.class_id !== 'all') query.append('class_id', String(params.class_id));
  if (params.student_id) query.append('student_id', String(params.student_id));
  if (params.category && params.category !== 'all') query.append('category', params.category);
  if (params.search) query.append('search', params.search);
  if (params.page) query.append('page', String(params.page));
  if (params.per_page) query.append('per_page', String(params.per_page));

  return apiFetch<PaginatedViolations>(`/kesiswaan/violations?${query.toString()}`);
}

export interface CreateViolationPayload {
  student_id: number;
  class_id: number;
  date: string;
  violation_rule_id?: number;
  violation_code?: string;
  violation_category: string;
  violation_name: string;
  points: number;
  follow_up: FollowUpAction;
  notes?: string;
  status?: 'pending' | 'pembinaan' | 'selesai';
}

export async function createViolation(payload: CreateViolationPayload): Promise<{ id: number; cumulative_points: number }> {
  return apiFetch<{ id: number; cumulative_points: number }>('/kesiswaan/violations', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function updateViolation(
  id: number,
  payload: {
    follow_up?: FollowUpAction;
    notes?: string;
    status?: 'pending' | 'pembinaan' | 'selesai';
    points?: number;
  }
): Promise<{ message: string }> {
  return apiFetch<{ message: string }>(`/kesiswaan/violations/${id}`, {
    method: 'PUT',
    body: JSON.stringify(payload),
  });
}

export async function deleteViolation(id: number): Promise<{ message: string }> {
  return apiFetch<{ message: string }>(`/kesiswaan/violations/${id}`, {
    method: 'DELETE',
  });
}

export async function fetchStudentKesiswaanSummary(studentId: number): Promise<{
  student: any;
  attendance: { hadir: number; sakit: number; izin: number; alpa: number; bolos: number; terlambat: number };
  violations: StudentViolation[];
  total_points: number;
  counseling_level: string;
  badge_color: string;
}> {
  return apiFetch<any>(`/kesiswaan/students/${studentId}/summary`);
}
