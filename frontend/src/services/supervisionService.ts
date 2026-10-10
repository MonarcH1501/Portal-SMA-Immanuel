import { apiFetch } from './api';

export interface SupervisionData {
  kpis: {
    total_classes: number;
    total_active_students: number;
    total_graduated: number;
    total_teachers: number;
    overall_completion: number;
  };
  classes?: Array<{
    id: number;
    name: string;
    level: string;
    unit: string;
    jurusan: string;
    total_students: number;
  }>;
  progress_list: Array<{
    assignment_id: number;
    class_id: number;
    class_name: string;
    class_level: string;
    subject_name: string;
    subject_code: string;
    teacher_name: string;
    kktp: number;
    total_students: number;
    graded_students: number;
    progress_percentage: number;
    average_score: number | null;
    status: string;
  }>;
}

export async function fetchSupervisionOverview(): Promise<SupervisionData> {
  return apiFetch<SupervisionData>('/supervision/overview');
}
