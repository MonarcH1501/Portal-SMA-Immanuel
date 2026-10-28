import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate, Navigate } from 'react-router-dom';
import type { LeggerData } from '../types/gradebook';
import { fetchLegger } from '../services/leggerService';
import { fetchSetupData } from '../services/academicService';
import { useAuth } from '../hooks/useAuth';
import { useApp } from '../hooks/useApp';
import { LeggerView } from '../features/legger';
import { RefreshCw, AlertCircle, ArrowLeft } from 'lucide-react';

export const LeggerPage: React.FC = () => {
  const { classId } = useParams<{ classId?: string }>();
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const { assignments } = useApp();

  const isPrivileged = ['super_admin', 'admin', 'waka_kurikulum', 'kurikulum', 'kepsek'].includes(currentUser?.role || '');
  const isWaliKelas = currentUser?.role === 'wali_kelas';

  // Guru mapel biasa tidak berhak mengakses halaman Legger
  if (currentUser && !isPrivileged && !isWaliKelas) {
    return <Navigate to="/dashboard" replace />;
  }

  const [leggerData, setLeggerData] = useState<LeggerData | null>(null);
  const [classesList, setClassesList] = useState<Array<{ id: number; name: string; academic_year?: string }>>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Load available classes list for rombel dropdown
  useEffect(() => {
    fetchSetupData()
      .then((res) => {
        if (res?.classes) {
          let filteredClasses = res.classes;
          if (currentUser && currentUser.role === 'wali_kelas') {
            filteredClasses = res.classes.filter(
              (c) =>
                (c.homeroom_teacher_id != null && Number(c.homeroom_teacher_id) === Number(currentUser.id)) ||
                (currentUser.class_id != null && Number(currentUser.class_id) === Number(c.id))
            );
          }
          setClassesList(filteredClasses.map((c) => ({ id: c.id, name: c.name, academic_year: c.academic_year })));
        }
      })
      .catch((err) => {
        console.error('Gagal memuat daftar kelas untuk Legger:', err);
      });
  }, [currentUser, assignments]);

  const loadData = useCallback(async (targetClassId: number) => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchLegger(targetClassId);
      setLeggerData(data);
    } catch (err: any) {
      setError(err.message || 'Gagal memuat Buku Legger Kelas');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (classesList.length === 0) return;

    let targetId: number | null = null;
    if (classId) {
      const parsed = parseInt(classId, 10);
      const isAllowed = currentUser?.role !== 'wali_kelas' || classesList.some((c) => c.id === parsed);
      targetId = isAllowed ? parsed : classesList[0]?.id;
      if (!isAllowed) {
        navigate(`/leger/${classesList[0]?.id}`, { replace: true });
      }
    } else {
      targetId = classesList[0]?.id;
    }

    if (targetId) {
      loadData(targetId);
    }
  }, [classId, classesList, loadData, currentUser, navigate]);

  if (loading && !leggerData) {
    return (
      <div className="flex flex-col items-center justify-center py-20 space-y-3">
        <RefreshCw className="w-8 h-8 text-blue-600 animate-spin" />
        <div className="text-sm font-semibold text-slate-700">
          Memuat Buku Legger Kelas...
        </div>
      </div>
    );
  }

  if (error && !leggerData) {
    return (
      <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 flex items-start space-x-3">
        <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
        <div>
          <div className="font-bold text-sm">Gagal Memuat Legger</div>
          <div className="text-xs mt-0.5">{error}</div>
          <div className="flex items-center gap-2 mt-3">
            <button
              type="button"
              onClick={() => loadData(classId ? parseInt(classId, 10) : 1)}
              className="px-3 py-1.5 bg-rose-600 text-white rounded-md text-xs font-semibold hover:bg-rose-700 transition-colors cursor-pointer"
            >
              Coba Lagi
            </button>
            <button
              type="button"
              onClick={() => navigate('/dashboard')}
              className="px-3 py-1.5 bg-white border border-slate-300 text-slate-700 hover:bg-slate-100 rounded-md text-xs font-semibold transition-colors cursor-pointer flex items-center gap-1"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Kembali</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!leggerData) return null;

  return (
    <div className="relative">
      {loading && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900/90 backdrop-blur-xs text-white px-3.5 py-2 rounded-lg text-xs font-medium flex items-center gap-2 shadow-lg border border-slate-700">
          <RefreshCw className="w-3.5 h-3.5 text-blue-400 animate-spin" />
          <span>Memuat data kelas...</span>
        </div>
      )}
      <LeggerView
        leggerData={leggerData}
        classes={classesList}
        selectedClassId={leggerData.class.id}
        onSelectClass={(newClassId) => navigate(`/leger/${newClassId}`)}
      />
    </div>
  );
};

export default LeggerPage;
