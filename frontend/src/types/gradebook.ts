export interface User {
  id: number;
  name: string;
  email: string;
  role: 'super_admin' | 'admin' | 'waka_kurikulum' | 'waka_kesiswaan' | 'kurikulum' | 'guru' | 'wali_kelas' | 'kepsek' | 'guru_piket' | 'sekretaris' | 'siswa';
  nip: string | null;
  class_id?: number | null;
  student_id?: number | null;
  is_default_password?: boolean;
}

export interface Assignment {
  id: number;
  academic_year_id: number;
  class_id: number;
  subject_id: number;
  teacher_id: number;
  kktp: number;
  weight_uh: number;
  weight_assignment: number;
  weight_tp_daily: number;
  weight_block: number;
  is_locked: number | boolean;
  class_name: string;
  class_level: string;
  class_unit: string;
  total_students?: number;
  homeroom_teacher_id?: number | null;
  homeroom_teacher_name?: string | null;
  subject_name: string;
  subject_code: string;
  teacher_name: string;
  academic_year: string;
  semester: string;
}

export interface LearningObjective {
  id: number;
  course_assignment_id: number;
  order_number: number;
  code: string;
  short_name: string;
  description: string;
  material_scope: string;
}

export interface UhScoreItem {
  orig: number | null;
  rem1: number | null;
  rem2: number | null;
}

export interface AssessmentScore {
  id: number | null;
  uh_scores: {
    A?: UhScoreItem;
    B?: UhScoreItem;
    C?: UhScoreItem;
    [key: string]: UhScoreItem | undefined;
  };
  assignment_scores: (number | null)[];
  avg_uh: number | null;
  avg_assignment: number | null;
  tp_daily_score: number | null;
  block_score: number | null;
  tp_final_score: number | null;
  predicate: string | null;
}

export interface StudentRow {
  student_id: number;
  roll_number: number;
  nis: string;
  nisn: string;
  full_name: string;
  gender: string;
  tp_scores: Record<number, AssessmentScore>;
  rapor_score: number | null;
  rapor_predicate: string | null;
  narrative: string | null;
}

export interface GradebookData {
  assignment: Assignment;
  learning_objectives: LearningObjective[];
  students: StudentRow[];
}

export interface TpAnalyticsItem {
  tp_id: number;
  code: string;
  short_name: string;
  description: string;
  total_students: number;
  passed_count: number;
  failed_count: number;
  pass_percentage: number;
}

export interface LeggerSubjectItem {
  assignment_id: number;
  kktp: number;
  subject_id: number;
  subject_code: string;
  subject_name: string;
  teacher_name: string;
}

export interface StudentLeggerRow {
  student_id: number;
  roll_number: number;
  nis: string;
  nisn: string;
  full_name: string;
  rank: number | null;
  overall_average: number | null;
  subject_scores: Record<
    string,
    {
      assignment_id: number;
      subject_name: string;
      kktp: number;
      score: number | null;
      predicate: string | null;
      is_passed: boolean | null;
    }
  >;
}

export interface LeggerData {
  class: {
    id: number;
    name: string;
    level: string;
    unit: string;
    homeroom_teacher_name: string;
    academic_year: string;
    semester: string;
  };
  subjects: LeggerSubjectItem[];
  students: StudentLeggerRow[];
}

export interface RaporMiniSubjectScore {
  kkm: number;
  tp: (number | string)[];
  rerata: number | string;
  is_post_block: boolean;
}

export interface RaporMiniSubjectItem {
  code: string;
  name: string;
  kkm: number;
  tp: (number | string)[];
  rerata: number | string;
  is_post_block?: boolean;
}

export interface RaporMiniAttendance {
  sakit: number;
  izin: number;
  alpa: number;
  notes: string | null;
}

export interface RaporMiniStudent {
  student_id: number;
  roll_number: number;
  nis: string;
  nisn: string;
  full_name: string;
  subject_scores: Record<string, RaporMiniSubjectScore>;
  kelompok_a?: RaporMiniSubjectItem[];
  kelompok_b?: RaporMiniSubjectItem[];
  ipa_rerata: number | string;
  ips_rerata: number | string;
  attendance: RaporMiniAttendance;
}

export interface RaporMiniClass {
  id: number;
  name: string;
  level: string;
  unit: string;
  academic_year: string;
  semester: string;
  homeroom_teacher: string;
  school_name: string;
  curriculum: string;
  city: string;
  date: string;
}

export interface RaporMiniData {
  class: RaporMiniClass;
  subjects: Array<{
    assignment_id: number;
    kktp: number;
    subject_id: number;
    subject_code: string;
    subject_name: string;
    order_number: number;
    parent_group: string | null;
    is_post_block: boolean;
    teacher_name: string | null;
  }>;
  students: RaporMiniStudent[];
}

