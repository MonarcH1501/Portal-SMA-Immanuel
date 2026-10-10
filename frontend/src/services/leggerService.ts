import { apiFetch } from './api';
import type { LeggerData } from '../types/gradebook';

export async function fetchLegger(classId: number): Promise<LeggerData> {
  return apiFetch<LeggerData>(`/classes/${classId}/legger`);
}
