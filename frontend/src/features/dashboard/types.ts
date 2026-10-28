import type { SupervisionData } from '../../services/api';

export interface ClassSummary {
  class_id: number;
  class_name: string;
  class_level: string;
  homeroom_teacher_id?: number | null;
  total_students: number;
  total_subjects: number;
  completed_subjects: number;
  in_progress_subjects: number;
  pending_subjects: number;
  avg_progress: number;
  avg_score: number | null;
  status: 'Lengkap' | 'Dalam Proses' | 'Belum Diisi';
  subjects: SupervisionData['progress_list'];
}
