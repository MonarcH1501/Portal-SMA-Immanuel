import { apiFetch } from './api';

export interface StudentDashboardData {
  student: {
    id: number;
    nis: string;
    nisn: string;
    name: string;
    email?: string;
    gender: string;
    class_id: number;
    class_name: string;
    class_level: string;
    homeroom_teacher: string;
    academic_year: string;
  };
  academic_summary: {
    average_score: number | null;
    total_subjects: number;
    scored_subjects: number;
    passed_subjects: number;
    need_improvement_subjects: number;
  };
  subjects: Array<{
    assignment_id: number;
    subject_id: number;
    subject_name: string;
    subject_code: string;
    teacher_name: string;
    kktp: number;
    final_score: number | null;
    final_predicate: string | null;
    is_passed: boolean | null;
    narrative: string | null;
    tp_scores: Array<{
      order: number;
      code: string;
      name: string;
      score: number | null;
      predicate: string | null;
    }>;
  }>;
  conduct_and_attendance: {
    attendance: {
      sakit: number;
      izin: number;
      alpa: number;
      total_absent: number;
    };
    conduct: {
      total_points: number;
      predicate: string;
      violations_count: number;
      violations: Array<{
        id: number;
        date: string;
        violation_name: string;
        violation_category: string;
        points: number;
        follow_up: string;
        notes: string;
        status: string;
      }>;
    };
  };
  rapor_mini: {
    class: any;
    student: any;
  };
}

export async function fetchStudentDashboard(): Promise<StudentDashboardData> {
  return apiFetch<StudentDashboardData>('/student/dashboard');
}
