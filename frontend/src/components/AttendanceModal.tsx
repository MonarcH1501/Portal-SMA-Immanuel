import React, { useState } from 'react';
import { X, Save, AlertCircle, CheckCircle } from 'lucide-react';
import type { RaporMiniStudent } from '../types/gradebook';

interface AttendanceModalProps {
  isOpen: boolean;
  onClose: () => void;
  classNameTitle: string;
  students: RaporMiniStudent[];
  onSave: (
    updated: Array<{
      student_id: number;
      sakit: number;
      izin: number;
      alpa: number;
      notes?: string | null;
    }>
  ) => Promise<void>;
}

export const AttendanceModal: React.FC<AttendanceModalProps> = ({
  isOpen,
  onClose,
  classNameTitle,
  students,
  onSave,
}) => {
  const [data, setData] = useState<
    Record<
      number,
      { sakit: number; izin: number; alpa: number; notes: string }
    >
  >(() => {
    const initial: Record<
      number,
      { sakit: number; izin: number; alpa: number; notes: string }
    > = {};
    students.forEach((st) => {
      initial[st.student_id] = {
        sakit: st.attendance?.sakit ?? 0,
        izin: st.attendance?.izin ?? 0,
        alpa: st.attendance?.alpa ?? 0,
        notes: st.attendance?.notes ?? '',
      };
    });
    return initial;
  });

  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  if (!isOpen) return null;

  const handleChange = (
    studentId: number,
    field: 'sakit' | 'izin' | 'alpa' | 'notes',
    val: string
  ) => {
    setData((prev) => ({
      ...prev,
      [studentId]: {
        ...prev[studentId],
        [field]: field === 'notes' ? val : Math.max(0, parseInt(val, 10) || 0),
      },
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMessage(null);
    try {
      const payload = students.map((st) => ({
        student_id: st.student_id,
        sakit: data[st.student_id]?.sakit ?? 0,
        izin: data[st.student_id]?.izin ?? 0,
        alpa: data[st.student_id]?.alpa ?? 0,
        notes: data[st.student_id]?.notes || null,
      }));
      await onSave(payload);
      setMessage({ type: 'success', text: 'Data kehadiran berhasil disimpan!' });
      setTimeout(() => {
        onClose();
      }, 1000);
    } catch (err: any) {
      setMessage({ type: 'error', text: err.message || 'Gagal menyimpan data kehadiran' });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col border border-slate-200 animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between bg-slate-50 rounded-t-2xl">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              Presensi Kehadiran • {classNameTitle}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Rekap ketidakhadiran siswa (Sakit, Izin, Alpha)
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-200 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Status Message */}
        {message && (
          <div
            className={`mx-6 mt-4 p-3 rounded-xl flex items-center gap-2 text-xs font-semibold ${
              message.type === 'success'
                ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                : 'bg-rose-50 text-rose-800 border border-rose-200'
            }`}
          >
            {message.type === 'success' ? (
              <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
            )}
            <span>{message.text}</span>
          </div>
        )}

        {/* Body Table */}
        <div className="p-6 overflow-y-auto flex-1">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="bg-slate-100 border-b border-slate-200 text-slate-700 font-bold sticky top-0">
                <th className="px-3 py-2 w-12 text-center">No</th>
                <th className="px-3 py-2 w-28">NIS</th>
                <th className="px-3 py-2">Nama Siswa</th>
                <th className="px-3 py-2 w-20 text-center">Sakit</th>
                <th className="px-3 py-2 w-20 text-center">Izin</th>
                <th className="px-3 py-2 w-24 text-center">Alpa</th>
                <th className="px-3 py-2">Catatan Wali Kelas</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {students.map((st, idx) => {
                const current = data[st.student_id] || { sakit: 0, izin: 0, alpa: 0, notes: '' };
                return (
                  <tr key={st.student_id} className="hover:bg-blue-50/30">
                    <td className="px-3 py-2 text-center font-mono text-slate-500">
                      {st.roll_number || idx + 1}
                    </td>
                    <td className="px-3 py-2 font-mono text-slate-700">{st.nis}</td>
                    <td className="px-3 py-2 font-medium text-slate-900">{st.full_name}</td>
                    <td className="px-2 py-1 text-center">
                      <input
                        type="number"
                        min="0"
                        value={current.sakit}
                        onChange={(e) => handleChange(st.student_id, 'sakit', e.target.value)}
                        className="w-14 h-8 text-center font-mono text-xs border border-slate-300 rounded-md bg-white focus:border-blue-600 focus:outline-hidden"
                      />
                    </td>
                    <td className="px-2 py-1 text-center">
                      <input
                        type="number"
                        min="0"
                        value={current.izin}
                        onChange={(e) => handleChange(st.student_id, 'izin', e.target.value)}
                        className="w-14 h-8 text-center font-mono text-xs border border-slate-300 rounded-md bg-white focus:border-blue-600 focus:outline-hidden"
                      />
                    </td>
                    <td className="px-2 py-1 text-center">
                      <input
                        type="number"
                        min="0"
                        value={current.alpa}
                        onChange={(e) => handleChange(st.student_id, 'alpa', e.target.value)}
                        className="w-14 h-8 text-center font-mono text-xs border border-slate-300 rounded-md bg-white focus:border-blue-600 focus:outline-hidden"
                      />
                    </td>
                    <td className="px-2 py-1">
                      <input
                        type="text"
                        placeholder="Catatan..."
                        value={current.notes}
                        onChange={(e) => handleChange(st.student_id, 'notes', e.target.value)}
                        className="w-full h-8 px-2 text-xs border border-slate-300 rounded-md bg-white focus:border-blue-600 focus:outline-hidden"
                      />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-slate-200 flex items-center justify-between bg-slate-50 rounded-b-2xl">
          <div className="text-xs text-slate-500">
            Total {students.length} Siswa
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border border-slate-300 rounded-xl text-xs font-semibold text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
            >
              Batal
            </button>
            <button
              type="button"
              onClick={handleSubmit}
              disabled={saving}
              className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition-colors cursor-pointer flex items-center gap-1.5 shadow-xs disabled:opacity-50"
            >
              <Save className="w-4 h-4" />
              <span>{saving ? 'Menyimpan...' : 'Simpan Kehadiran'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
