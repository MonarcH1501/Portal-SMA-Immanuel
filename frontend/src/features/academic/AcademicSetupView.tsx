import React, { useState, useEffect, useCallback } from 'react';
import type { SetupMasterData } from '../../services/academicService';
import {
  fetchSetupData,
  createStudent,
  importBatchStudents,
  createTeacher,
  assignCourse,
  deleteAssignment,
} from '../../services/academicService';
import { StudentSetupTab } from './StudentSetupTab';
import { TeacherSetupTab } from './TeacherSetupTab';
import { CourseAssignmentTab } from './CourseAssignmentTab';
import { HomeroomAssignmentTab } from './HomeroomAssignmentTab';
import { SubjectSetupTab } from './SubjectSetupTab';
import {
  createMasterSubject,
  updateMasterSubject,
  deleteMasterSubject,
} from '../../services/masterService';
import {
  UserPlus,
  Users,
  BookOpen,
  BookMarked,
  UserCheck,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';

interface AcademicSetupViewProps {
  onSuccessRefresh?: () => void;
  initialTab?: 'student' | 'teacher' | 'assign' | 'subject' | 'homeroom';
}

export const AcademicSetupView: React.FC<AcademicSetupViewProps> = ({
  onSuccessRefresh,
  initialTab = 'student',
}) => {
  const [data, setData] = useState<SetupMasterData | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeSubTab, setActiveSubTab] = useState<'student' | 'teacher' | 'assign' | 'subject' | 'homeroom'>(initialTab);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  useEffect(() => {
    if (initialTab) {
      setActiveSubTab(initialTab);
    }
  }, [initialTab]);

  const loadMaster = useCallback(async () => {
    try {
      setLoading(true);
      const res = await fetchSetupData();
      setData(res);
    } catch (err: any) {
      setMessage({ type: 'error', text: err.message || 'Gagal memuat master data' });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadMaster();
  }, [loadMaster]);

  // Handlers
  const handleSingleStudent = async (studentForm: any) => {
    try {
      setMessage(null);
      await createStudent(studentForm);
      setMessage({ type: 'success', text: `Siswa ${studentForm.full_name} berhasil ditambahkan!` });
      loadMaster();
      if (onSuccessRefresh) onSuccessRefresh();
    } catch (err: any) {
      setMessage({ type: 'error', text: err.message });
    }
  };

  const handleBatchStudent = async (batchClassId: number, batchText: string) => {
    try {
      setMessage(null);
      const lines = batchText.trim().split('\n');
      const parsed = lines
        .map((line) => {
          const parts = line.split(/[\t,;]/).map((p) => p.trim());
          if (parts.length >= 3) {
            return {
              nis: parts[0],
              nisn: parts[1],
              full_name: parts[2],
              gender: parts[3] ? (parts[3].toUpperCase() === 'P' ? 'P' : 'L') : 'L',
            };
          }
          return null;
        })
        .filter(Boolean) as Array<{ nis: string; nisn: string; full_name: string; gender: string }>;

      if (parsed.length === 0) {
        throw new Error('Format data tidak sesuai. Pastikan ada NIS, NISN, dan Nama Siswa.');
      }

      await importBatchStudents({
        class_id: batchClassId,
        students: parsed,
      });

      setMessage({ type: 'success', text: `Berhasil mengimpor ${parsed.length} siswa ke dalam kelas!` });
      loadMaster();
      if (onSuccessRefresh) onSuccessRefresh();
    } catch (err: any) {
      setMessage({ type: 'error', text: err.message });
    }
  };

  const handleTeacher = async (teacherForm: any) => {
    try {
      setMessage(null);
      await createTeacher(teacherForm);
      setMessage({ type: 'success', text: `Guru ${teacherForm.name} berhasil didaftarkan!` });
      loadMaster();
      if (onSuccessRefresh) onSuccessRefresh();
    } catch (err: any) {
      setMessage({ type: 'error', text: err.message });
    }
  };

  const handleAssign = async (assignForm: any) => {
    if (!data || data.academic_years.length === 0) return;
    try {
      setMessage(null);
      await assignCourse({
        academic_year_id: data.academic_years[0].id,
        class_id: assignForm.class_id,
        subject_id: assignForm.subject_id,
        teacher_id: assignForm.teacher_id,
        kktp: assignForm.kktp,
      });
      setMessage({ type: 'success', text: 'Penugasan mengajar guru berhasil disimpan!' });
      loadMaster();
      if (onSuccessRefresh) onSuccessRefresh();
    } catch (err: any) {
      setMessage({ type: 'error', text: err.message });
    }
  };

  const handleDeleteAssignment = async (id: number) => {
    if (!window.confirm('Yakin ingin menghapus penugasan mengajar ini?')) return;
    try {
      await deleteAssignment(id);
      setMessage({ type: 'success', text: 'Penugasan mengajar berhasil dihapus!' });
      loadMaster();
      if (onSuccessRefresh) onSuccessRefresh();
    } catch (err: any) {
      setMessage({ type: 'error', text: err.message || 'Gagal menghapus penugasan' });
    }
  };

  const handleCreateSubject = async (subForm: { code: string; name: string; default_kktp: number }) => {
    try {
      setMessage(null);
      await createMasterSubject(subForm);
      setMessage({ type: 'success', text: `Mata pelajaran ${subForm.name} (${subForm.code}) berhasil ditambahkan!` });
      loadMaster();
      if (onSuccessRefresh) onSuccessRefresh();
    } catch (err: any) {
      setMessage({ type: 'error', text: err.message || 'Gagal menambahkan mata pelajaran' });
    }
  };

  const handleUpdateSubject = async (id: number, subForm: { code: string; name: string; default_kktp: number }) => {
    try {
      setMessage(null);
      await updateMasterSubject(id, subForm);
      setMessage({ type: 'success', text: 'Mata pelajaran berhasil diperbarui!' });
      loadMaster();
      if (onSuccessRefresh) onSuccessRefresh();
    } catch (err: any) {
      setMessage({ type: 'error', text: err.message || 'Gagal memperbarui mata pelajaran' });
    }
  };

  const handleDeleteSubject = async (id: number) => {
    try {
      setMessage(null);
      await deleteMasterSubject(id);
      setMessage({ type: 'success', text: 'Mata pelajaran berhasil dihapus!' });
      loadMaster();
      if (onSuccessRefresh) onSuccessRefresh();
    } catch (err: any) {
      setMessage({ type: 'error', text: err.message || 'Gagal menghapus mata pelajaran' });
    }
  };

  if (loading && !data) {
    return <div className="py-12 text-center text-sm font-medium text-slate-500">Memuat modul setup awal tahun ajaran...</div>;
  }

  if (!data) return null;

  return (
    <div className="space-y-4">
      {/* Header (Clean, Flat, IBM Carbon Style) */}
      <div className="bg-white border border-slate-200 p-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
            Kurikulum &bull; Tahun Ajaran {data.academic_years[0]?.code || '2026/2027'}
          </div>
          <h1 className="text-xl font-bold text-slate-900 mt-0.5">
            Penugasan & Kurikulum Akademik
          </h1>
          <p className="text-xs text-slate-600 mt-1">
            Pengaturan siswa rombel, guru pengampu, mata pelajaran, dan wali kelas.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="border border-slate-200 px-3 py-2 text-center bg-slate-50">
            <div className="text-[10px] font-semibold text-slate-500 uppercase">Total Siswa</div>
            <div className="text-base font-bold font-mono text-slate-900">{data.total_students || 0}</div>
          </div>
          <div className="border border-slate-200 px-3 py-2 text-center bg-slate-50">
            <div className="text-[10px] font-semibold text-slate-500 uppercase">Total Guru</div>
            <div className="text-base font-bold font-mono text-slate-900">{data.teachers.length || 0}</div>
          </div>
          <div className="border border-slate-200 px-3 py-2 text-center bg-slate-50">
            <div className="text-[10px] font-semibold text-slate-500 uppercase">Rombel Kelas</div>
            <div className="text-base font-bold font-mono text-slate-900">{data.classes.length || 0}</div>
          </div>
        </div>
      </div>

      {/* Sub-tab selection */}
      <div className="flex items-center gap-1 border-b border-slate-200 overflow-x-auto">
        <button
          type="button"
          onClick={() => setActiveSubTab('student')}
          className={`flex items-center gap-2 px-4 py-2.5 text-xs font-semibold border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
            activeSubTab === 'student'
              ? 'border-blue-600 text-blue-600 bg-white'
              : 'border-transparent text-slate-600 hover:text-slate-900'
          }`}
        >
          <UserPlus className="w-3.5 h-3.5" />
          <span>Pendaftaran Siswa</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveSubTab('teacher')}
          className={`flex items-center gap-2 px-4 py-2.5 text-xs font-semibold border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
            activeSubTab === 'teacher'
              ? 'border-blue-600 text-blue-600 bg-white'
              : 'border-transparent text-slate-600 hover:text-slate-900'
          }`}
        >
          <Users className="w-3.5 h-3.5" />
          <span>Data Guru</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveSubTab('assign')}
          className={`flex items-center gap-2 px-4 py-2.5 text-xs font-semibold border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
            activeSubTab === 'assign'
              ? 'border-blue-600 text-blue-600 bg-white'
              : 'border-transparent text-slate-600 hover:text-slate-900'
          }`}
        >
          <BookOpen className="w-3.5 h-3.5" />
          <span>Penugasan Mengajar</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveSubTab('subject')}
          className={`flex items-center gap-2 px-4 py-2.5 text-xs font-semibold border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
            activeSubTab === 'subject'
              ? 'border-blue-600 text-blue-600 bg-white'
              : 'border-transparent text-slate-600 hover:text-slate-900'
          }`}
        >
          <BookMarked className="w-3.5 h-3.5" />
          <span>Mata Pelajaran</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveSubTab('homeroom')}
          className={`flex items-center gap-2 px-4 py-2.5 text-xs font-semibold border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
            activeSubTab === 'homeroom'
              ? 'border-blue-600 text-blue-600 bg-white'
              : 'border-transparent text-slate-600 hover:text-slate-900'
          }`}
        >
          <UserCheck className="w-3.5 h-3.5" />
          <span>Wali Kelas</span>
        </button>
      </div>

      {/* Notification Message */}
      {message && (
        <div
          className={`p-3 text-xs font-medium flex items-center space-x-2 border ${
            message.type === 'success'
              ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
              : 'bg-rose-50 text-rose-800 border-rose-300'
          }`}
        >
          {message.type === 'success' ? (
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          ) : (
            <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
          )}
          <span>{message.text}</span>
        </div>
      )}

      {/* Tab Panels */}
      {activeSubTab === 'student' && (
        <StudentSetupTab
          data={data}
          onSingleSubmit={handleSingleStudent}
          onBatchSubmit={handleBatchStudent}
        />
      )}

      {activeSubTab === 'teacher' && (
        <TeacherSetupTab
          data={data}
          onSubmit={handleTeacher}
        />
      )}

      {activeSubTab === 'assign' && (
        <CourseAssignmentTab
          data={data}
          onSubmit={handleAssign}
          onDelete={handleDeleteAssignment}
        />
      )}

      {activeSubTab === 'homeroom' && (
        <HomeroomAssignmentTab
          classes={data.classes as any}
          teachers={data.teachers}
          academicYears={data.academic_years}
          onRefresh={loadMaster}
        />
      )}

      {activeSubTab === 'subject' && (
        <SubjectSetupTab
          data={data}
          onSubmit={handleCreateSubject}
          onUpdate={handleUpdateSubject}
          onDelete={handleDeleteSubject}
        />
      )}
    </div>
  );
};

export default AcademicSetupView;
