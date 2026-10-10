import { apiFetch, API_BASE_URL } from './api';
import type { RaporMiniData } from '../types/gradebook';

export async function fetchRaporMiniData(classId: number): Promise<RaporMiniData> {
  return apiFetch<RaporMiniData>(`/rapor-mini/${classId}`);
}

export async function saveAttendance(
  classId: number,
  attendances: Array<{
    student_id: number;
    sakit: number;
    izin: number;
    alpa: number;
    notes?: string | null;
  }>
): Promise<{ status: string; message: string }> {
  return apiFetch<{ status: string; message: string }>(`/rapor-mini/${classId}/attendance`, {
    method: 'POST',
    body: JSON.stringify({ attendances }),
  });
}

export function getRaporDocxDownloadUrl(classId: number, studentId?: number): string {
  const query = studentId ? `?student_id=${studentId}` : '';
  return `${API_BASE_URL}/rapor-mini/${classId}/export-docx${query}`;
}

export async function syncRekapDafnil(classId: number): Promise<{ status: string; message: string }> {
  return apiFetch<{ status: string; message: string }>(`/rapor-mini/${classId}/sync-rekap`, {
    method: 'POST',
  });
}
