import React, { useState, useEffect, useCallback } from 'react';
import {
  Users2,
  BookOpen,
  GraduationCap,
  School,
  ShieldCheck,
  RefreshCw,
  CheckCircle2,
  AlertCircle,
  KeyRound,
} from 'lucide-react';
import { RoleAuthorizationView } from '../roles/RoleAuthorizationView';
import {
  fetchMasterOverview,
  fetchMasterStudents,
  createMasterUser,
  updateMasterUser,
  deleteMasterUser,
  createMasterSubject,
  updateMasterSubject,
  deleteMasterSubject,
  createMasterClass,
  updateMasterClass,
  deleteMasterClass,
  updateMasterStudent,
  deleteMasterStudent,
  restoreMasterStudent,
  forceDeleteMasterStudent,
  removeStudentFromClass,
  type MasterOverviewData,
  type MasterStudent,
} from '../../services/masterService';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../hooks/useApp';
import { MasterStatsCards } from './MasterStatsCards';
import { UsersTab } from './UsersTab';
import { SubjectsTab } from './SubjectsTab';
import { ClassesTab } from './ClassesTab';
import { StudentsTab } from './StudentsTab';

type MasterTab = 'users' | 'subjects' | 'classes' | 'students' | 'roles';

export const MasterDataView: React.FC = () => {
  const { currentUser } = useAuth();
  const { showAlert, showConfirm } = useApp();
  const isSuperAdmin = currentUser ? ['super_admin', 'admin'].includes(currentUser.role) : false;
  const [activeTab, setActiveTab] = useState<MasterTab>(isSuperAdmin ? 'users' : 'classes');
  const [data, setData] = useState<MasterOverviewData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  // Student specific filters & pagination
  const [studentSearch, setStudentSearch] = useState('');
  const [studentClassFilter, setStudentClassFilter] = useState<number | undefined>(undefined);
  const [studentTrashedFilter, setStudentTrashedFilter] = useState(false);
  const [studentPage, setStudentPage] = useState<number>(1);
  const [studentLimit, setStudentLimit] = useState<number>(10);
  const [studentTotal, setStudentTotal] = useState<number>(0);
  const [studentsList, setStudentsList] = useState<MasterStudent[]>([]);
  const [studentsLoading, setStudentsLoading] = useState<boolean>(false);

  const loadData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await fetchMasterOverview();
      setData(res);
    } catch (err: any) {
      setError(err.message || 'Gagal memuat master data');
    } finally {
      setLoading(false);
    }
  }, []);

  const loadStudents = useCallback(async () => {
    try {
      setStudentsLoading(true);
      const res = await fetchMasterStudents({
        search: studentSearch || undefined,
        class_id: studentTrashedFilter ? undefined : studentClassFilter,
        trashed: studentTrashedFilter,
        limit: studentLimit,
        page: studentPage,
      });
      setStudentsList(res.students);
      setStudentTotal(res.total);
    } catch (err: any) {
      console.error('Gagal memuat siswa:', err);
    } finally {
      setStudentsLoading(false);
    }
  }, [studentSearch, studentClassFilter, studentTrashedFilter, studentLimit, studentPage]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  useEffect(() => {
    if (activeTab === 'students') {
      loadStudents();
    }
  }, [activeTab, loadStudents]);

  const handleStudentSearchChange = (val: string) => {
    setStudentSearch(val);
    setStudentPage(1);
  };

  const handleStudentClassFilterChange = (classId: number | undefined) => {
    setStudentClassFilter(classId);
    setStudentPage(1);
  };

  const handleStudentTrashedFilterChange = (trashed: boolean) => {
    setStudentTrashedFilter(trashed);
    setStudentPage(1);
  };

  const showSuccess = (msg: string) => {
    setSuccessMsg(msg);
    setTimeout(() => setSuccessMsg(null), 3000);
  };

  // User Actions
  const handleSaveUser = async (id: number | null, form: any) => {
    try {
      if (id) {
        await updateMasterUser(id, form);
        showSuccess('Pengguna berhasil diperbarui!');
      } else {
        await createMasterUser(form);
        showSuccess('Pengguna baru berhasil ditambahkan!');
      }
      loadData();
    } catch (err: any) {
      showAlert(err.message || 'Gagal menyimpan pengguna', 'Gagal Simpan', 'error');
    }
  };

  const handleDeleteUser = async (id: number) => {
    const confirmed = await showConfirm('Apakah Anda yakin ingin menghapus akun pengguna ini?', {
      title: 'Hapus Pengguna',
      confirmLabel: 'Ya, Hapus',
      cancelLabel: 'Batal',
      type: 'error',
    });
    if (!confirmed) return;

    try {
      await deleteMasterUser(id);
      showSuccess('Pengguna berhasil dihapus.');
      loadData();
    } catch (err: any) {
      showAlert(err.message || 'Gagal menghapus pengguna', 'Gagal Hapus', 'error');
    }
  };

  // Subject Actions
  const handleSaveSubject = async (id: number | null, form: any) => {
    try {
      if (id) {
        await updateMasterSubject(id, form);
        showSuccess('Mata pelajaran berhasil diperbarui!');
      } else {
        await createMasterSubject(form);
        showSuccess('Mata pelajaran baru berhasil ditambahkan!');
      }
      loadData();
    } catch (err: any) {
      showAlert(err.message || 'Gagal menyimpan mata pelajaran', 'Gagal Simpan', 'error');
    }
  };

  const handleDeleteSubject = async (id: number) => {
    const confirmed = await showConfirm('Apakah Anda yakin ingin menghapus mata pelajaran ini?', {
      title: 'Hapus Mapel',
      confirmLabel: 'Ya, Hapus',
      cancelLabel: 'Batal',
      type: 'error',
    });
    if (!confirmed) return;

    try {
      await deleteMasterSubject(id);
      showSuccess('Mata pelajaran berhasil dihapus.');
      loadData();
    } catch (err: any) {
      showAlert(err.message || 'Gagal menghapus mata pelajaran', 'Gagal Hapus', 'error');
    }
  };

  // Class Actions
  const handleSaveClass = async (id: number | null, form: any) => {
    try {
      if (id) {
        await updateMasterClass(id, form);
        showSuccess('Data kelas berhasil diperbarui!');
      } else {
        await createMasterClass(form);
        showSuccess('Kelas baru berhasil ditambahkan!');
      }
      loadData();
    } catch (err: any) {
      showAlert(err.message || 'Gagal menyimpan kelas', 'Gagal Simpan', 'error');
    }
  };

  const handleDeleteClass = async (id: number) => {
    const confirmed = await showConfirm('Hapus kelas ini? Siswa di dalamnya tidak akan terhapus tetapi perlu dipindahkan.', {
      title: 'Hapus Kelas',
      confirmLabel: 'Ya, Hapus',
      cancelLabel: 'Batal',
      type: 'warning',
    });
    if (!confirmed) return;

    try {
      await deleteMasterClass(id);
      showSuccess('Kelas berhasil dihapus.');
      loadData();
    } catch (err: any) {
      showAlert(err.message || 'Gagal menghapus kelas', 'Gagal Hapus', 'error');
    }
  };

  // Student Actions
  const handleSaveStudent = async (id: number, form: any) => {
    try {
      await updateMasterStudent(id, form);
      showSuccess('Data siswa berhasil diperbarui!');
      loadStudents();
      loadData();
    } catch (err: any) {
      showAlert(err.message || 'Gagal menyimpan siswa', 'Gagal Simpan', 'error');
    }
  };

  const handleDeleteStudent = async (id: number) => {
    try {
      await deleteMasterStudent(id);
      showSuccess('Data siswa berhasil di-soft delete dan dipindahkan ke tong sampah.');
      loadStudents();
      loadData();
    } catch (err: any) {
      showAlert(err.message || 'Gagal menghapus siswa', 'Gagal Hapus', 'error');
    }
  };

  const handleRestoreStudent = async (id: number) => {
    try {
      await restoreMasterStudent(id);
      showSuccess('Data siswa berhasil dipulihkan dari tong sampah!');
      loadStudents();
      loadData();
    } catch (err: any) {
      showAlert(err.message || 'Gagal memulihkan data siswa', 'Gagal Pulihkan', 'error');
    }
  };

  const handleForceDeleteStudent = async (id: number) => {
    try {
      await forceDeleteMasterStudent(id);
      showSuccess('Data siswa telah dihapus secara permanen dari sistem.');
      loadStudents();
      loadData();
    } catch (err: any) {
      showAlert(err.message || 'Gagal menghapus siswa secara permanen', 'Gagal Hapus', 'error');
    }
  };

  const handleRemoveFromClass = async (classId: number, studentId: number) => {
    try {
      await removeStudentFromClass(classId, studentId);
      showSuccess('Siswa berhasil dikeluarkan dari kelas. Data master siswa tetap aman.');
      loadStudents();
      loadData();
    } catch (err: any) {
      showAlert(err.message || 'Gagal mengeluarkan siswa dari kelas', 'Gagal', 'error');
    }
  };

  const canAccessMaster = currentUser && ['super_admin', 'admin', 'waka_kurikulum', 'kurikulum'].includes(currentUser.role);
  if (currentUser && !canAccessMaster) {
    return (
      <div className="bg-white border border-slate-200 rounded-2xl p-8 max-w-lg mx-auto text-center space-y-4 my-12 shadow-xs">
        <div className="w-14 h-14 bg-amber-50 text-amber-600 rounded-2xl flex items-center justify-center mx-auto border border-amber-200">
          <ShieldCheck className="w-7 h-7" />
        </div>
        <div>
          <h2 className="text-base font-bold text-slate-800">Akses Dibatasi</h2>
          <p className="text-xs text-slate-500 mt-1 leading-relaxed">
            Halaman Master Data hanya dapat diakses oleh Super Admin, Waka Kurikulum, dan TU Admin.
          </p>
        </div>
      </div>
    );
  }

  if (loading && !data) {
    return (
      <div className="flex flex-col items-center justify-center py-24 space-y-3">
        <RefreshCw className="w-8 h-8 text-blue-600 animate-spin" />
        <p className="text-sm font-semibold text-slate-700">Memuat data...</p>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {/* 1. Header Banner & Stats */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-slate-100">
          <div>
            <h1 className="text-xl font-bold text-slate-900">
              Master Data Sekolah
            </h1>
          </div>

          <div className="flex items-center gap-2">
            <span className="px-3 py-1.5 bg-blue-50 text-blue-800 border border-blue-200 rounded-lg text-xs font-semibold">
              T.A. {data?.stats.active_academic_year}
            </span>
            <button
              type="button"
              onClick={loadData}
              className="p-2 text-slate-500 hover:text-blue-700 hover:bg-blue-50 border border-slate-200 rounded-lg transition-colors cursor-pointer"
              title="Muat Ulang"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 4 Stat Cards */}
        <MasterStatsCards stats={data?.stats} />
      </div>

      {/* Alerts */}
      {error && (
        <div className="p-3 bg-rose-50 border border-rose-200 rounded-lg text-rose-800 text-xs flex items-center gap-2">
          <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {successMsg && (
        <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-lg text-emerald-800 text-xs flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span className="font-semibold">{successMsg}</span>
        </div>
      )}

      {/* 2. Navigation Tabs */}
      <div className="flex items-center gap-1.5 bg-slate-100 p-1.5 rounded-xl border border-slate-200 overflow-x-auto">
        {isSuperAdmin && (
          <button
            type="button"
            onClick={() => setActiveTab('users')}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
              activeTab === 'users'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'bg-white text-slate-700 hover:bg-blue-50 hover:text-blue-700 border border-slate-200'
            }`}
          >
            <Users2 className="w-4 h-4" />
            <span>Pengguna & Guru ({data?.users.length || 0})</span>
          </button>
        )}

        <button
          type="button"
          onClick={() => setActiveTab('classes')}
          className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
            activeTab === 'classes'
              ? 'bg-blue-600 text-white shadow-xs'
              : 'bg-white text-slate-700 hover:bg-blue-50 hover:text-blue-700 border border-slate-200'
          }`}
        >
          <School className="w-4 h-4" />
          <span>Daftar Kelas ({data?.classes.length || 0})</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('subjects')}
          className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
            activeTab === 'subjects'
              ? 'bg-blue-600 text-white shadow-xs'
              : 'bg-white text-slate-700 hover:bg-blue-50 hover:text-blue-700 border border-slate-200'
          }`}
        >
          <BookOpen className="w-4 h-4" />
          <span>Mata Pelajaran ({data?.subjects.length || 0})</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('students')}
          className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
            activeTab === 'students'
              ? 'bg-blue-600 text-white shadow-xs'
              : 'bg-white text-slate-700 hover:bg-blue-50 hover:text-blue-700 border border-slate-200'
          }`}
        >
          <GraduationCap className="w-4 h-4" />
          <span>Direktori Siswa ({data?.stats.total_students || 0})</span>
        </button>

        {isSuperAdmin && (
          <button
            type="button"
            onClick={() => setActiveTab('roles')}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
              activeTab === 'roles'
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'bg-white text-indigo-700 hover:bg-indigo-50 border border-indigo-200'
            }`}
          >
            <KeyRound className="w-4 h-4 text-indigo-500" />
            <span>Otorisasi Hak Akses Role</span>
          </button>
        )}
      </div>

      {/* 3. Tab Contents */}
      {activeTab === 'roles' && isSuperAdmin && (
        <RoleAuthorizationView />
      )}

      {activeTab === 'users' && (
        <UsersTab
          users={data?.users || []}
          onSaveUser={handleSaveUser}
          onDeleteUser={handleDeleteUser}
        />
      )}

      {activeTab === 'classes' && (
        <ClassesTab
          classes={data?.classes || []}
          users={data?.users || []}
          onSaveClass={handleSaveClass}
          onDeleteClass={handleDeleteClass}
          onRefresh={loadData}
        />
      )}

      {activeTab === 'subjects' && (
        <SubjectsTab
          subjects={data?.subjects || []}
          onSaveSubject={handleSaveSubject}
          onDeleteSubject={handleDeleteSubject}
        />
      )}

      {activeTab === 'students' && (
        <StudentsTab
          students={studentsList}
          classes={data?.classes || []}
          loading={studentsLoading}
          search={studentSearch}
          classFilter={studentClassFilter}
          trashedFilter={studentTrashedFilter}
          trashedCount={data?.stats?.trashed_students || 0}
          userRole={currentUser?.role}
          totalStudents={studentTotal}
          currentPage={studentPage}
          pageSize={studentLimit}
          onPageChange={setStudentPage}
          onPageSizeChange={setStudentLimit}
          onSearchChange={handleStudentSearchChange}
          onClassFilterChange={handleStudentClassFilterChange}
          onTrashedFilterChange={handleStudentTrashedFilterChange}
          onSaveStudent={handleSaveStudent}
          onDeleteStudent={handleDeleteStudent}
          onRestoreStudent={handleRestoreStudent}
          onForceDeleteStudent={handleForceDeleteStudent}
          onRemoveFromClass={handleRemoveFromClass}
        />
      )}
    </div>
  );
};

export default MasterDataView;
