import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import type { MasterUser } from '../../services/masterService';

interface UserModalProps {
  isOpen: boolean;
  editingItem: MasterUser | null;
  onClose: () => void;
  onSave: (form: { name: string; email: string; nip: string; role: string; password?: string }) => Promise<void>;
}

export const UserModal: React.FC<UserModalProps> = ({
  isOpen,
  editingItem,
  onClose,
  onSave,
}) => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    nip: '',
    role: 'guru',
    password: '',
  });

  useEffect(() => {
    if (editingItem) {
      setForm({
        name: editingItem.name,
        email: editingItem.email,
        nip: editingItem.nip || '',
        role: editingItem.role,
        password: '',
      });
    } else {
      setForm({ name: '', email: '', nip: '', role: 'guru', password: 'password' });
    }
  }, [editingItem, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSave(form);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-2xs">
      <div className="bg-white rounded-xl max-w-md w-full shadow-xl border border-slate-200 overflow-hidden">
        <div className="px-5 py-4 bg-blue-900 text-white flex items-center justify-between">
          <h3 className="text-sm font-bold">
            {editingItem ? 'Edit Akun Pengguna' : 'Tambah Pengguna Baru'}
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="p-1 text-blue-200 hover:text-white rounded cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-3.5">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Nama Lengkap & Gelar</label>
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Contoh: Budi Santoso, S.Pd."
              className="w-full px-3 py-1.5 border border-slate-300 rounded-lg text-xs text-slate-900 focus:outline-hidden focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Email Login</label>
            <input
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="budi@ski.sch.id"
              className="w-full px-3 py-1.5 border border-slate-300 rounded-lg text-xs text-slate-900 focus:outline-hidden focus:border-blue-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">NIP / Kode Guru</label>
              <input
                type="text"
                value={form.nip}
                onChange={(e) => setForm({ ...form, nip: e.target.value })}
                placeholder="G-02 / 1980..."
                className="w-full px-3 py-1.5 border border-slate-300 rounded-lg text-xs text-slate-900 focus:outline-hidden focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Peran (Role)</label>
              <select
                value={form.role}
                onChange={(e) => setForm({ ...form, role: e.target.value })}
                className="w-full px-3 py-1.5 border border-slate-300 rounded-lg text-xs font-medium text-slate-900 cursor-pointer focus:outline-hidden focus:border-blue-500"
              >
                <option value="guru">Guru Mapel</option>
                <option value="wali_kelas">Wali Kelas</option>
                <option value="kurikulum">TU Admin</option>
                <option value="waka_kurikulum">Waka Kurikulum</option>
                <option value="waka_kesiswaan">Waka Kesiswaan</option>
                <option value="kepsek">Kepala Sekolah</option>
                <option value="admin">Super Admin</option>
                <option value="guru_piket">Guru Piket</option>
                <option value="sekretaris">Sekretaris</option>
                <option value="siswa">Siswa</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Password {editingItem ? '(Opsional)' : ''}
            </label>
            <input
              type="password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              placeholder="Minimal 6 karakter"
              className="w-full px-3 py-1.5 border border-slate-300 rounded-lg text-xs text-slate-900 focus:outline-hidden focus:border-blue-500"
            />
          </div>

          <div className="pt-2 flex items-center justify-end gap-2 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-md cursor-pointer"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-4 py-1.5 text-xs font-semibold bg-blue-600 hover:bg-blue-700 text-white rounded-md shadow-xs cursor-pointer"
            >
              Simpan Pengguna
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
