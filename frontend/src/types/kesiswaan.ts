export type AttendanceStatus = 'H' | 'S' | 'I' | 'A' | 'B' | 'T';

export interface StudentAttendanceItem {
  student_id: number;
  nis: string;
  full_name: string;
  gender: 'L' | 'P' | null;
  roll_number: number;
  status: AttendanceStatus;
  late_minutes: number;
  late_type: 'TP' | 'TM' | null;
  notes: string | null;
  is_saved?: boolean;
}

export interface AttendanceClassInfo {
  id: number;
  name: string;
  level: string;
  homeroom_teacher_name: string | null;
  secretary_name?: string | null;
}

export interface AttendanceRosterData {
  class: AttendanceClassInfo;
  date: string;
  summary: {
    total: number;
    H: number;
    S: number;
    I: number;
    A: number;
    B: number;
    T: number;
  };
  roster: StudentAttendanceItem[];
  is_already_saved?: boolean;
  can_edit?: boolean;
  can_input?: boolean;
  user_role?: string;
}

export interface LateArrivalPayload {
  student_id: number;
  class_id: number;
  date: string;
  late_minutes: number;
  late_type: 'TP' | 'TM';
  notes?: string;
}

export interface MonthlyRecapItem {
  student_id: number;
  nis: string;
  full_name: string;
  gender: 'L' | 'P' | null;
  roll_number: number;
  hadir: number;
  sakit: number;
  izin: number;
  alpa: number;
  bolos: number;
  terlambat: number;
  total_days: number;
  attendance_rate: number;
}

export interface ViolationRule {
  id: number;
  code: string;
  category: string;
  name: string;
  points: number;
  is_active: boolean;
}

export type FollowUpAction =
  | 'nasihat'
  | 'kerja_sosial'
  | 'guru_bk'
  | 'panggilan_ortu'
  | 'sp1'
  | 'sp2'
  | 'sp3';

export interface StudentViolation {
  id: number;
  student_id: number;
  class_id: number;
  academic_year_id: number;
  date: string;
  violation_code: string | null;
  violation_category: string;
  violation_name: string;
  points: number;
  follow_up: FollowUpAction;
  notes: string | null;
  status: 'pending' | 'pembinaan' | 'selesai';
  student_name: string;
  nis: string;
  class_name: string;
  recorded_by_name: string | null;
}

export interface KesiswaanOverviewData {
  date: string;
  academic_year: string;
  stats: {
    total_students: number;
    total_recorded_today: number;
    hadir: number;
    sakit: number;
    izin: number;
    alpa: number;
    bolos: number;
    terlambat: number;
    attendance_rate: number;
    violations_this_month: number;
    students_needing_counseling: number;
  };
  classes: Array<{
    id: number;
    name: string;
    level: string;
    homeroom_teacher_name: string | null;
    total_students: number;
    recorded_today: number;
  }>;
  top_violations: Array<{
    student_id: number;
    nis: string;
    full_name: string;
    class_name: string;
    total_points: number | string;
    total_cases: number;
    last_violation_date: string;
  }>;
}
