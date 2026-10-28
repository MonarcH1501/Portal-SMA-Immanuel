import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import type { SupervisionData } from '../services/api';
import { fetchSupervisionOverview } from '../services/api';
import {
  ShieldAlert,
  CheckCircle2,
  Clock,
  AlertCircle,
  RefreshCw,
  Search,
  Filter,
  Upload,
  ArrowLeft,
} from 'lucide-react';
import { ImportGradesModal } from '../features/gradebook';

interface SupervisionViewProps {
  onInspectAssignment: (assignmentId: number) => void;
  onInspectLegger: (classId: number) => void;
}

export const SupervisionView: React.FC<SupervisionViewProps> = ({
  onInspectAssignment,
  onInspectLegger,
}) => {
  const navigate = useNavigate();
  const [data, setData] = useState<SupervisionData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [levelFilter, setLevelFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [isImportModalOpen, setIsImportModalOpen] = useState<boolean>(false);

  const loadData = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await fetchSupervisionOverview();
      setData(res);
    } catch (err: any) {
      setError(err.message || 'Gagal memuat data supervisi');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const filteredList = (data?.progress_list || []).filter((item) => {
    const matchesSearch =
      item.subject_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.class_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (item.teacher_name || '').toLowerCase().includes(searchQuery.toLowerCase());

    const matchesLevel = levelFilter === 'all' || item.class_level === levelFilter;
    const matchesStatus =
      statusFilter === 'all' ||
      (statusFilter === 'lengkap' && item.status === 'Lengkap') ||
      (statusFilter === 'sedang' && item.status === 'Sedang Diisi') ||
      (statusFilter === 'belum' && item.status === 'Belum Ada Nilai');

    return matchesSearch && matchesLevel && matchesStatus;
  });

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 space-y-2">
        <RefreshCw className="w-6 h-6 text-slate-500 animate-spin" />
        <div className="text-xs font-medium text-slate-600">
          Memuat data...
        </div>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="p-4 bg-rose-50 border border-rose-200 rounded-lg text-rose-800 flex items-start gap-3">
        <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
        <div>
          <div className="font-semibold text-xs">Gagal Memuat Supervisi</div>
          <p className="text-xs mt-0.5 text-rose-700">{error}</p>
          <div className="flex items-center gap-2 mt-3">
            <button
              type="button"
              onClick={loadData}
              className="px-2.5 py-1 bg-rose-600 text-white rounded text-xs font-medium hover:bg-rose-700 transition-colors cursor-pointer"
            >
              Coba Lagi
            </button>
            <button
              type="button"
              onClick={() => navigate('/dashboard')}
              className="px-2.5 py-1 bg-white border border-slate-300 text-slate-700 hover:bg-slate-100 rounded text-xs font-medium transition-colors cursor-pointer flex items-center gap-1"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Kembali</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Header Info Supervisi */}
      <div className="bg-white border border-slate-200 rounded-lg p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs text-slate-500 font-medium">
            <span>Panel Pimpinan Sekolah</span>
            <span>/</span>
            <span>Supervisi Kurikulum Merdeka</span>
          </div>
          <h2 className="text-xl font-bold text-slate-900 tracking-tight mt-1">
            Supervisi & Monitoring Penilaian
          </h2>
        </div>
        <div className="flex items-center gap-2 self-start md:self-center">
          <button
            type="button"
            onClick={() => setIsImportModalOpen(true)}
            className="flex items-center gap-1.5 px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-md text-xs font-semibold transition-colors cursor-pointer shadow-xs"
            title="Import Nilai Excel (Drag & Drop)"
          >
            <Upload className="w-3.5 h-3.5" />
            <span>Import Nilai Excel</span>
          </button>
          <button
            type="button"
            onClick={loadData}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 border border-slate-200 rounded-md text-xs font-medium text-slate-700 transition-colors cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5 text-slate-500" />
            <span>Segarkan Data</span>
          </button>
        </div>
      </div>

      {/* KPI Summary Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        <div className="bg-white p-3.5 rounded-lg border border-slate-200">
          <div className="text-[11px] font-medium text-slate-500">Total Kelas</div>
          <div className="text-xl font-bold text-slate-900 mt-1">{data.kpis.total_classes}</div>
        </div>

        <div className="bg-white p-3.5 rounded-lg border border-slate-200">
          <div className="text-[11px] font-medium text-slate-500">Siswa Aktif</div>
          <div className="text-xl font-bold text-slate-900 mt-1">
            {data.kpis.total_active_students.toLocaleString()}
          </div>
        </div>

        <div className="bg-white p-3.5 rounded-lg border border-slate-200">
          <div className="text-[11px] font-medium text-slate-500">Alumni Lulus</div>
          <div className="text-xl font-bold text-slate-900 mt-1">{data.kpis.total_graduated}</div>
        </div>

        <div className="bg-white p-3.5 rounded-lg border border-slate-200">
          <div className="text-[11px] font-medium text-slate-500">Guru Mapel</div>
          <div className="text-xl font-bold text-slate-900 mt-1">{data.kpis.total_teachers}</div>
        </div>

        <div className="col-span-2 sm:col-span-1 bg-white p-3.5 rounded-lg border border-slate-200">
          <div className="text-[11px] font-medium text-slate-500">Progres Nilai</div>
          <div className="text-xl font-bold text-slate-900 mt-1">
            {data.kpis.overall_completion}%
          </div>
          <div className="w-full bg-slate-100 rounded-full h-1 mt-1.5 overflow-hidden">
            <div
              className="bg-slate-800 h-1 rounded-full transition-all duration-300"
              style={{ width: `${data.kpis.overall_completion}%` }}
            />
          </div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-3 rounded-lg border border-slate-200 flex flex-col md:flex-row items-center justify-between gap-3">
        <div className="relative w-full md:w-72">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Cari mapel, kelas, atau guru..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-8 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-md text-xs text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-hidden focus:border-slate-400"
          />
        </div>

        <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto">
          <div className="flex items-center gap-1.5 text-xs text-slate-500">
            <Filter className="w-3.5 h-3.5" />
            <span className="font-medium">Tingkat:</span>
          </div>
          <select
            value={levelFilter}
            onChange={(e) => setLevelFilter(e.target.value)}
            className="px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-md text-xs font-medium text-slate-800 cursor-pointer focus:outline-hidden"
          >
            <option value="all">Semua Tingkat</option>
            <option value="X">Kelas X</option>
            <option value="XI">Kelas XI</option>
            <option value="XII">Kelas XII</option>
          </select>

          <div className="flex items-center gap-1.5 text-xs text-slate-500 ml-2">
            <span className="font-medium">Status:</span>
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-md text-xs font-medium text-slate-800 cursor-pointer focus:outline-hidden"
          >
            <option value="all">Semua Status</option>
            <option value="lengkap">Lengkap (100%)</option>
            <option value="sedang">Sedang Diisi</option>
            <option value="belum">Belum Ada Nilai</option>
          </select>
        </div>
      </div>

      {/* Progress Table */}
      <div className="bg-white rounded-lg border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-700 font-semibold">
              <tr>
                <th className="py-2.5 px-3">Kelas</th>
                <th className="py-2.5 px-3">Mata Pelajaran</th>
                <th className="py-2.5 px-3">Guru Mapel</th>
                <th className="py-2.5 px-3 text-center">KKM</th>
                <th className="py-2.5 px-3 text-center">Progres Input</th>
                <th className="py-2.5 px-3 text-center">Rata-Rata</th>
                <th className="py-2.5 px-3 text-center">Status</th>
                <th className="py-2.5 px-3 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {filteredList.map((item) => (
                <tr key={item.assignment_id} className="hover:bg-slate-50 transition-colors">
                  <td className="py-2 px-3 whitespace-nowrap">
                    <span className="px-2 py-0.5 bg-slate-900 text-white font-medium text-[11px] rounded">
                      Kelas {item.class_name}
                    </span>
                  </td>
                  <td className="py-2 px-3">
                    <div className="font-semibold text-slate-900">{item.subject_name}</div>
                    <div className="text-[10px] text-slate-400 font-mono">{item.subject_code}</div>
                  </td>
                  <td className="py-2 px-3 whitespace-nowrap text-slate-600 font-medium">
                    {item.teacher_name}
                  </td>
                  <td className="py-2 px-3 text-center font-mono text-slate-800 whitespace-nowrap">
                    {item.kktp}
                  </td>
                  <td className="py-2 px-3 text-center whitespace-nowrap min-w-[130px]">
                    <div className="flex items-center justify-center gap-2">
                      <div className="w-16 bg-slate-100 rounded-full h-1.5 overflow-hidden">
                        <div
                          className={`h-1.5 rounded-full ${
                            item.progress_percentage >= 100
                              ? 'bg-emerald-600'
                              : item.progress_percentage > 0
                              ? 'bg-slate-700'
                              : 'bg-slate-300'
                          }`}
                          style={{ width: `${Math.min(100, Math.max(0, item.progress_percentage))}%` }}
                        />
                      </div>
                      <span className="text-[11px] font-mono font-medium text-slate-700 w-7 text-right">
                        {Math.min(100, Math.max(0, item.progress_percentage))}%
                      </span>
                    </div>
                    <div className="text-[10px] text-slate-400 mt-0.5">
                      {item.graded_students}/{item.total_students} siswa
                    </div>
                  </td>
                  <td className="py-2 px-3 text-center whitespace-nowrap font-mono font-semibold">
                    {item.average_score !== null ? (
                      <span className={item.average_score >= item.kktp ? 'text-slate-800' : 'text-rose-600'}>
                        {item.average_score}
                      </span>
                    ) : (
                      <span className="text-slate-300">-</span>
                    )}
                  </td>
                  <td className="py-2 px-3 text-center whitespace-nowrap">
                    {item.status === 'Lengkap' ? (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-medium bg-emerald-50 text-emerald-800 border border-emerald-200">
                        <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                        <span>Lengkap</span>
                      </span>
                    ) : item.status === 'Sedang Diisi' ? (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-medium bg-slate-100 text-slate-700 border border-slate-200">
                        <Clock className="w-3 h-3 text-slate-500" />
                        <span>Sedang Diisi</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-medium bg-slate-50 text-slate-500 border border-slate-200">
                        <ShieldAlert className="w-3 h-3 text-slate-400" />
                        <span>Belum Ada</span>
                      </span>
                    )}
                  </td>
                  <td className="py-2 px-3 text-right whitespace-nowrap">
                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        type="button"
                        onClick={() => onInspectAssignment(item.assignment_id)}
                        className="px-2 py-1 bg-slate-900 hover:bg-slate-800 text-white rounded text-[11px] font-medium transition-colors cursor-pointer"
                        title="Buka Lembar Nilai"
                      >
                        Tinjau Nilai
                      </button>
                      <button
                        type="button"
                        onClick={() => onInspectLegger(item.class_id)}
                        className="px-2 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded text-[11px] font-medium transition-colors cursor-pointer"
                        title="Buka Legger Kelas"
                      >
                        Legger
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredList.length === 0 && (
                <tr>
                  <td colSpan={8} className="py-8 text-center text-slate-400 text-xs">
                    Tidak ada penugasan yang sesuai dengan filter pencarian.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Import Grades Modal */}
      {isImportModalOpen && (
        <ImportGradesModal
          isOpen={isImportModalOpen}
          onClose={() => setIsImportModalOpen(false)}
          onSuccess={() => {
            loadData();
          }}
        />
      )}
    </div>
  );
};
