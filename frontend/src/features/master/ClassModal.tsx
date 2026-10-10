import React, { useState, useEffect } from 'react';
import { X, Sparkles, Layers } from 'lucide-react';
import type { MasterClass, MasterUser } from '../../services/masterService';

interface AcademicYearOption {
  id: number;
  code: string;
  is_active?: boolean;
}

interface ClassModalProps {
  isOpen: boolean;
  editingItem: MasterClass | null;
  users: MasterUser[];
  academicYears?: AcademicYearOption[];
  onClose: () => void;
  onSave: (form: {
    name: string;
    level: string;
    academic_year_id?: number;
    unit: string;
    jurusan: string;
    homeroom_teacher_id: number | null;
  }) => Promise<void>;
}

const PRESET_JURUSAN = [
  { value: 'Umum / Kurnas', label: 'Umum' },
  { value: 'MIPA Murni', label: 'MIPA Murni' },
  { value: 'MIPA + TIK', label: 'MIPA + TIK' },
  { value: 'IPS + Bahasa/TIK', label: 'IPS + Bahasa / TIK' },
  { value: 'IPS Murni', label: 'IPS Murni' },
  { value: 'custom', label: 'Lainnya (Ketik Manual)' },
];

const DEFAULT_ACADEMIC_YEARS: AcademicYearOption[] = [];

export const ClassModal: React.FC<ClassModalProps> = ({
  isOpen,
  editingItem,
  users,
  academicYears = DEFAULT_ACADEMIC_YEARS,
  onClose,
  onSave,
}) => {
  const [form, setForm] = useState({
    name: '',
    level: 'X',
    academic_year_id: 1,
    unit: 'Reguler',
    jurusan: 'Umum / Kurnas',
    customJurusan: '',
    homeroom_teacher_id: '' as string | number,
  });

  const [isCustomJurusan, setIsCustomJurusan] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    if (editingItem) {
      const isKnownPreset = PRESET_JURUSAN.some(
        (p) => p.value !== 'custom' && p.value === editingItem.jurusan
      );
      setForm({
        name: editingItem.name,
        level: editingItem.level,
        academic_year_id: editingItem.academic_year_id || 1,
        unit: editingItem.unit,
        jurusan: isKnownPreset ? editingItem.jurusan : 'custom',
        customJurusan: isKnownPreset ? '' : editingItem.jurusan || '',
        homeroom_teacher_id: editingItem.homeroom_teacher_id || '',
      });
      setIsCustomJurusan(!isKnownPreset && Boolean(editingItem.jurusan));
    } else {
      const activeYear = academicYears.find((y) => y.is_active) || academicYears[0];
      setForm({
        name: '',
        level: 'X',
        academic_year_id: activeYear ? activeYear.id : 1,
        unit: 'Reguler',
        jurusan: 'Umum / Kurnas',
        customJurusan: '',
        homeroom_teacher_id: '',
      });
      setIsCustomJurusan(false);
    }
  }, [editingItem, isOpen, academicYears]);

  if (!isOpen) return null;

  const handleLevelChange = (newLevel: string) => {
    let newJurusan = form.jurusan;
    let custom = isCustomJurusan;
    if (newLevel === 'X') {
      newJurusan = 'Umum / Kurnas';
      custom = false;
    } else if ((newLevel === 'XI' || newLevel === 'XII') && newJurusan === 'Umum / Kurnas') {
      newJurusan = 'MIPA Murni';
    }
    setForm((prev) => ({
      ...prev,
      level: newLevel,
      jurusan: newJurusan,
    }));
    setIsCustomJurusan(custom);
  };

  const handleJurusanChange = (val: string) => {
    if (val === 'custom') {
      setIsCustomJurusan(true);
      setForm((prev) => ({ ...prev, jurusan: 'custom' }));
    } else {
      setIsCustomJurusan(false);
      setForm((prev) => ({ ...prev, jurusan: val, customJurusan: '' }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const resolvedJurusan = isCustomJurusan
      ? form.customJurusan.trim() || 'Kurnas'
      : form.jurusan;

    await onSave({
      name: form.name.trim(),
      level: form.level,
      academic_year_id: Number(form.academic_year_id),
      unit: form.unit,
      jurusan: resolvedJurusan,
      homeroom_teacher_id: form.homeroom_teacher_id ? Number(form.homeroom_teacher_id) : null,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-2xs">
      <div className="bg-white rounded-2xl max-w-md w-full shadow-2xl border border-slate-200 overflow-hidden">
        <div className="px-5 py-4 bg-gradient-to-r from-blue-900 to-indigo-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-blue-200" />
            <h3 className="text-sm font-bold">
              {editingItem ? 'Edit Data Kelas & Peminatan' : 'Tambah Rombel Kelas Baru'}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 text-blue-200 hover:text-white rounded-lg hover:bg-white/10 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-3.5">
          {/* Academic Year */}
          {academicYears.length > 0 && (
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Tahun Ajaran
              </label>
              <select
                value={form.academic_year_id}
                onChange={(e) => setForm({ ...form, academic_year_id: Number(e.target.value) })}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs font-semibold text-slate-900 cursor-pointer focus:outline-hidden focus:border-blue-500"
              >
                {academicYears.map((ay) => (
                  <option key={ay.id} value={ay.id}>
                    T.A. {ay.code} {ay.is_active ? '(Aktif Saat Ini)' : ''}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Nama Kelas <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="misal: X E / XI F"
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs font-bold text-slate-900 focus:outline-hidden focus:border-blue-500"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Tingkat Kelas <span className="text-rose-500">*</span>
              </label>
              <select
                value={form.level}
                onChange={(e) => handleLevelChange(e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs font-bold text-slate-900 cursor-pointer focus:outline-hidden focus:border-blue-500"
              >
                <option value="X">Kelas X</option>
                <option value="XI">Kelas XI</option>
                <option value="XII">Kelas XII</option>
              </select>
            </div>
          </div>

          {/* Jurusan / Peminatan */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Peminatan / Jurusan
            </label>
            <select
              value={isCustomJurusan ? 'custom' : form.jurusan}
              onChange={(e) => handleJurusanChange(e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs font-semibold text-slate-900 cursor-pointer focus:outline-hidden focus:border-blue-500"
            >
              {PRESET_JURUSAN.map((p) => (
                <option key={p.value} value={p.value}>
                  {p.label}
                </option>
              ))}
            </select>

            {isCustomJurusan && (
              <div className="mt-2">
                <input
                  type="text"
                  required
                  value={form.customJurusan}
                  onChange={(e) => setForm({ ...form, customJurusan: e.target.value })}
                  placeholder="Ketik nama jurusan/peminatan khusus..."
                  className="w-full px-3 py-1.5 border border-blue-400 bg-blue-50/40 rounded-lg text-xs font-bold text-slate-900 focus:outline-hidden focus:border-blue-600"
                />
              </div>
            )}
          </div>

          {/* Wali Kelas */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Wali Kelas
            </label>
            <select
              value={form.homeroom_teacher_id}
              onChange={(e) => setForm({ ...form, homeroom_teacher_id: e.target.value })}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs font-medium text-slate-900 cursor-pointer focus:outline-hidden focus:border-blue-500"
            >
              <option value="">-- Belum Ditentukan --</option>
              {users.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.name} {u.nip ? `(NIP: ${u.nip})` : ''}
                </option>
              ))}
            </select>
          </div>

          <div className="pt-3 flex items-center justify-end gap-2 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="px-3.5 py-2 text-xs font-bold text-slate-600 hover:bg-slate-100 rounded-lg cursor-pointer"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-xs font-bold bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow-xs cursor-pointer flex items-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Simpan Data Kelas</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
