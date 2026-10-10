import React, { useState } from 'react';
import type { SetupMasterData } from '../../services/academicService';
import { UserPlus } from 'lucide-react';

interface TeacherSetupTabProps {
  data: SetupMasterData;
  onSubmit: (form: { name: string; email: string; nip: string; role: string }) => Promise<void>;
}

export const TeacherSetupTab: React.FC<TeacherSetupTabProps> = ({
  data,
  onSubmit,
}) => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    nip: '',
    role: 'guru',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSubmit(form);
    setForm({ name: '', email: '', nip: '', role: 'guru' });
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-6">
      <div className="border-b border-slate-100 pb-4">
        <h3 className="text-sm font-bold text-slate-900">Registrasi Akun Guru / Tenaga Pendidik Baru</h3>
        <p className="text-xs text-slate-500 mt-0.5">
          Guru yang didaftarkan di sini akan dapat dipilih pada tahapan Plotting Penugasan Mengajar. Password bawaan akun adalah <code>password</code>.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Nama Lengkap & Gelar</label>
          <input
            type="text"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Dra. Siti Rahayu, M.Pd."
            className="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs text-slate-900 focus:outline-hidden focus:border-blue-500 font-semibold"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Email Sekolah (@ski.sch.id)</label>
          <input
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="siti.rahayu@ski.sch.id"
            className="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs text-slate-900 focus:outline-hidden focus:border-blue-500"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">NIP / Kode Guru</label>
          <input
            type="text"
            value={form.nip}
            onChange={(e) => setForm({ ...form, nip: e.target.value })}
            placeholder="19820415..."
            className="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs font-mono text-slate-900 focus:outline-hidden focus:border-blue-500"
          />
        </div>

        <div className="flex items-end gap-2">
          <div className="flex-1">
            <label className="block text-xs font-semibold text-slate-700 mb-1">Hak Akses Role</label>
            <select
              value={form.role}
              onChange={(e) => setForm({ ...form, role: e.target.value })}
              className="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs text-slate-900 font-semibold focus:outline-hidden focus:border-blue-500"
            >
              <option value="guru">Guru Mata Pelajaran</option>
              <option value="wali_kelas">Wali Kelas</option>
              <option value="kurikulum">Waka Kurikulum</option>
              <option value="kepsek">Kepala Sekolah</option>
            </select>
          </div>
          <button
            type="submit"
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition-all shadow-xs cursor-pointer flex items-center space-x-1.5"
          >
            <UserPlus className="w-3.5 h-3.5" />
            <span>Daftarkan</span>
          </button>
        </div>
      </form>

      {/* Rangkuman Guru Terdaftar */}
      <div className="pt-4 border-t border-slate-100">
        <h4 className="text-xs font-bold text-slate-800 mb-2">Daftar Guru Terdaftar ({data.teachers.length})</h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5 max-h-48 overflow-y-auto">
          {data.teachers.map((t) => (
            <div key={t.id} className="p-2.5 rounded-lg border border-slate-100 bg-slate-50/50 flex flex-col justify-between">
              <div>
                <div className="font-semibold text-xs text-slate-900 line-clamp-1">{t.name}</div>
                <div className="text-[10px] text-slate-500 font-mono mt-0.5 line-clamp-1">{t.email}</div>
              </div>
              <div className="mt-2 flex items-center justify-between text-[10px]">
                <span className="text-slate-400 font-mono">{t.nip || '-'}</span>
                <span className="px-1.5 py-0.2 bg-blue-50 text-blue-700 font-semibold rounded uppercase">
                  {t.role.replace('_', ' ')}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
