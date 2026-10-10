import React, { useState } from 'react';
import { Target, CheckCircle2, AlertCircle, X, ShieldAlert } from 'lucide-react';
import type { Assignment } from '../types/gradebook';
import { updateAssignmentKkm } from '../services/api';

interface KkmSettingModalProps {
  assignment: Assignment;
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (newKkm: number) => void;
}

export const KkmSettingModal: React.FC<KkmSettingModalProps> = ({
  assignment,
  isOpen,
  onClose,
  onSuccess,
}) => {
  const defaultStandardKkm = 70; // Standar acuan umum kurikulum sekolah
  const [isCustom, setIsCustom] = useState<boolean>(assignment.kktp !== defaultStandardKkm);
  const [customKkm, setCustomKkm] = useState<number>(assignment.kktp);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const finalKkm = isCustom ? Number(customKkm) : defaultStandardKkm;

    if (finalKkm < 50 || finalKkm > 100) {
      setError('Nilai KKM harus berada di rentang 50 - 100.');
      return;
    }

    try {
      setLoading(true);
      setError(null);
      await updateAssignmentKkm(assignment.id, finalKkm);
      onSuccess(finalKkm);
      onClose();
    } catch (err: any) {
      setError(err.message || 'Gagal menyimpan kesepakatan KKM');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-2xs">
      <div className="bg-white rounded-xl max-w-md w-full shadow-xl border border-slate-200 overflow-hidden">
        {/* Header */}
        <div className="px-5 py-4 bg-blue-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-blue-800 rounded-lg">
              <Target className="w-5 h-5 text-blue-200" />
            </div>
            <div>
              <h3 className="text-sm font-bold tracking-tight">
                Atur KKM & Kesepakatan Belajar
              </h3>
              <p className="text-[11px] text-blue-200">
                Kelas {assignment.class_name} • {assignment.subject_name}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 text-blue-200 hover:text-white rounded-md cursor-pointer transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSave} className="p-5 space-y-4">
          {error && (
            <div className="p-3 bg-rose-50 border border-rose-200 rounded-lg text-rose-800 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Context Info */}
          <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg space-y-1.5 text-xs text-slate-600">
            <div className="flex justify-between">
              <span>Guru Mapel:</span>
              <strong className="text-slate-900">{assignment.teacher_name}</strong>
            </div>
            <div className="flex justify-between">
              <span>Standar Kurikulum Sekolah:</span>
              <span className="font-semibold text-slate-700">KKM {defaultStandardKkm}</span>
            </div>
            <div className="flex justify-between">
              <span>KKM Aktif Saat Ini:</span>
              <span className="font-bold text-blue-700">
                KKM {assignment.kktp} {assignment.kktp !== defaultStandardKkm ? '(Kesepakatan)' : '(Standar)'}
              </span>
            </div>
          </div>

          {/* Option Selector */}
          <div className="space-y-2.5">
            <label className="text-xs font-bold text-slate-800 block">
              Kebijakan Ketuntasan Minimal (KKM):
            </label>

            <div className="space-y-2">
              <label className={`flex items-start gap-3 p-3 rounded-lg border cursor-pointer transition-all ${
                !isCustom
                  ? 'bg-blue-50/50 border-blue-400 text-slate-900'
                  : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}>
                <input
                  type="radio"
                  name="kkmType"
                  checked={!isCustom}
                  onChange={() => {
                    setIsCustom(false);
                    setCustomKkm(defaultStandardKkm);
                  }}
                  className="mt-0.5 text-blue-600 focus:ring-blue-500 cursor-pointer"
                />
                <div className="text-xs">
                  <div className="font-semibold">Ikuti Standar Sekolah (KKM {defaultStandardKkm})</div>
                  <div className="text-slate-500 text-[11px] mt-0.5">
                    Gunakan batas kelulusan seragam sesuai ketetapan kurikulum sekolah.
                  </div>
                </div>
              </label>

              <label className={`flex items-start gap-3 p-3 rounded-lg border cursor-pointer transition-all ${
                isCustom
                  ? 'bg-blue-50/50 border-blue-400 text-slate-900'
                  : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}>
                <input
                  type="radio"
                  name="kkmType"
                  checked={isCustom}
                  onChange={() => setIsCustom(true)}
                  className="mt-0.5 text-blue-600 focus:ring-blue-500 cursor-pointer"
                />
                <div className="text-xs flex-1">
                  <div className="font-semibold">KKM Khusus / Kesepakatan Guru & Siswa</div>
                  <div className="text-slate-500 text-[11px] mt-0.5">
                    Opsional untuk kelas ini jika ada kesepakatan target ketuntasan tersendiri.
                  </div>

                  {isCustom && (
                    <div className="mt-3 flex items-center gap-2">
                      <span className="text-xs text-slate-600 font-medium">Nilai KKM:</span>
                      <input
                        type="number"
                        min="50"
                        max="100"
                        value={customKkm}
                        onChange={(e) => setCustomKkm(Number(e.target.value))}
                        className="w-20 px-2.5 py-1 text-center font-bold font-mono text-sm bg-white border border-blue-400 rounded-md focus:outline-hidden focus:ring-1 focus:ring-blue-500"
                        required
                      />
                      <span className="text-[11px] text-slate-400 font-mono">(Skala 50 - 100)</span>
                    </div>
                  )}
                </div>
              </label>
            </div>
          </div>

          <div className="p-2.5 bg-amber-50 border border-amber-200 rounded-md text-[11px] text-amber-900 flex items-start gap-2">
            <ShieldAlert className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <span>
              Perubahan KKM akan langsung memperbarui predikat rapor dan batas remedial siswa pada mata pelajaran ini.
            </span>
          </div>

          {/* Action Buttons */}
          <div className="pt-2 flex items-center justify-end gap-2 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              className="px-3.5 py-2 text-xs font-semibold text-slate-600 hover:text-slate-800 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-4 py-2 text-xs font-semibold bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white rounded-lg transition-all shadow-xs flex items-center gap-1.5 cursor-pointer disabled:opacity-70"
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>{loading ? 'Menyimpan...' : 'Simpan KKM'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
