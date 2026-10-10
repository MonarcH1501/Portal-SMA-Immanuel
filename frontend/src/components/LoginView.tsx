import React, { useState } from 'react';
import logoImg from '../assets/logo.png';
import type { User } from '../types/gradebook';
import { loginApi } from '../services/api';
import {
  Lock,
  Mail,
  ArrowRight,
  AlertCircle,
  KeyRound,
} from 'lucide-react';

interface LoginViewProps {
  onLoginSuccess: (user: User, token: string) => void;
}

export const LoginView: React.FC<LoginViewProps> = ({ onLoginSuccess }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('password');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const demoAccounts = [
    {
      role: 'super_admin',
      name: 'Super Admin IT SKI',
      roleLabel: 'Super Admin',
      email: 'superadmin@ski.sch.id',
      description: 'Kontrol Penuh Master Data & Akun',
    },
    {
      role: 'waka_kurikulum',
      name: 'Drs. Stefanus Hartanto, M.Si.',
      roleLabel: 'Waka Kurikulum',
      email: 'waka.kurikulum@ski.sch.id',
      description: 'Monitoring Kurikulum & Supervisi Nilai',
    },
    {
      role: 'kurikulum',
      name: 'Bambang Irawan, S.Kom.',
      roleLabel: 'TU Admin',
      email: 'admin.kurikulum@ski.sch.id',
      description: 'Plotting Guru, Buat Mapel & Kelas',
    },
    {
      role: 'kepsek',
      name: 'Dr. Hendra Wijaya, M.Pd.',
      roleLabel: 'Kepala Sekolah',
      email: 'kepsek@ski.sch.id',
      description: 'Supervisi Nilai & Monitoring Legger',
    },
    {
      role: 'wali_kelas',
      name: 'Budi Santoso, S.Pd.',
      roleLabel: 'Wali Kelas X E',
      email: 'budi@ski.sch.id',
      description: 'Buku Legger & Rapor Kelas X E',
    },
    {
      role: 'guru',
      name: 'Anie, S.Th.',
      roleLabel: 'Guru Mapel (PAK)',
      email: 'anie@ski.sch.id',
      description: 'Input Nilai & Atur Poin TP',
    },
  ];

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      setError('Silakan masukkan alamat email');
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const res = await loginApi(email, password || 'password');
      onLoginSuccess(res.user, res.token);
    } catch (err: any) {
      setError(err.message || 'Gagal masuk. Periksa kembali email dan kata sandi Anda.');
    } finally {
      setLoading(false);
    }
  };

  const handleQuickLogin = async (accountEmail: string) => {
    try {
      setLoading(true);
      setError(null);
      setEmail(accountEmail);
      const res = await loginApi(accountEmail, 'password');
      onLoginSuccess(res.user, res.token);
    } catch (err: any) {
      setError(err.message || 'Gagal masuk dengan akun simulasi ini.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center items-center p-4 sm:p-6 text-slate-800">
      <div className="w-full max-w-4xl space-y-4">
        {/* Header Identitas Institusi */}
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 bg-white rounded-lg p-1.5 border border-slate-200 flex items-center justify-center shrink-0 shadow-2xs">
            <img src={logoImg} alt="Logo SMA Kristen Immanuel" className="w-full h-full object-contain" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-slate-900 tracking-tight leading-tight">
              Portal SKI Gradebook
            </h1>
            <p className="text-xs text-blue-700 font-medium">
              SMA Kristen Immanuel Pontianak &bull; Sistem Penilaian Kurikulum Merdeka
            </p>
          </div>
        </div>

        {/* Kotak Login Utama */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden grid grid-cols-1 md:grid-cols-12">
          {/* Kolom Kiri: Form Login Manual (5 Kolom) */}
          <div className="md:col-span-5 p-6 flex flex-col justify-between border-b md:border-b-0 md:border-r border-slate-200">
            <div>
              <div className="mb-5 flex items-center gap-3 pb-3 border-b border-slate-100">
                <div className="w-9 h-9 p-0.5 bg-slate-50 border border-slate-200 rounded flex items-center justify-center shrink-0">
                  <img src={logoImg} alt="Logo SKI" className="w-full h-full object-contain" />
                </div>
                <div>
                  <h2 className="text-sm font-bold text-slate-900 leading-tight">Masuk ke Sistem</h2>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    Gunakan akun email resmi sekolah
                  </p>
                </div>
              </div>

              {error && (
                <div className="mb-4 p-3 bg-rose-50 border border-rose-200 rounded-lg text-rose-800 text-xs flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                  <span>{error}</span>
                </div>
              )}

              <form onSubmit={handleLogin} className="space-y-3.5">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Email Pengguna
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="nama@ski.sch.id"
                      className="w-full pl-8 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-hidden focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="block text-xs font-semibold text-slate-700">Kata Sandi</label>
                    <span className="text-[10px] text-slate-400">Default: password</span>
                  </div>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full pl-8 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-hidden focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full mt-2 py-2.5 px-3 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white rounded-lg text-xs font-semibold transition-colors flex items-center justify-center gap-1.5 cursor-pointer shadow-xs"
                >
                  {loading ? (
                    <span>Memverifikasi Akun...</span>
                  ) : (
                    <>
                      <span>Masuk ke Dashboard</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              </form>
            </div>

            <div className="mt-6 pt-3 border-t border-slate-100 text-[11px] text-slate-400 flex items-center justify-between">
              <span>SMAK Immanuel</span>
              <span>T.A. 2026/2027 Ganjil</span>
            </div>
          </div>

          {/* Kolom Kanan: Simulasi Akses Cepat (7 Kolom) */}
          <div className="md:col-span-7 p-6 bg-blue-50/30 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <KeyRound className="w-4 h-4 text-blue-700" />
                <h3 className="text-xs font-bold text-slate-900">
                  Simulasi Pengujian Hak Akses (1-Klik)
                </h3>
              </div>
              <p className="text-xs text-slate-500 mb-3.5">
                Pilih salah satu peran untuk menguji adaptasi hak akses dan fitur:
              </p>

              {/* Grid Akun Demo */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {demoAccounts.map((acc) => (
                  <button
                    key={acc.email}
                    type="button"
                    onClick={() => handleQuickLogin(acc.email)}
                    disabled={loading}
                    className="p-2.5 bg-white hover:bg-blue-50/70 border border-slate-200 hover:border-blue-300 rounded-lg text-left transition-colors cursor-pointer group flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <span className="px-1.5 py-0.2 rounded text-[10px] font-semibold bg-blue-50 text-blue-800 border border-blue-200">
                          {acc.roleLabel}
                        </span>
                        <ArrowRight className="w-3 h-3 text-slate-300 group-hover:text-blue-600 transition-colors" />
                      </div>
                      <div className="font-semibold text-slate-900 text-xs truncate">
                        {acc.name}
                      </div>
                      <div className="text-[10px] text-slate-400 font-mono mt-0.5">{acc.email}</div>
                    </div>
                    <div className="text-[10px] text-slate-500 mt-2 pt-1 border-t border-slate-100 truncate">
                      {acc.description}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Info Kewenangan */}
            <div className="mt-4 p-2.5 bg-white rounded-lg border border-blue-100 text-slate-600 text-[11px] leading-relaxed">
              <strong className="text-blue-900">Prinsip Hak Akses:</strong> Guru hanya mengelola nilai kelas diampu, Wali Kelas mengakses leger kelas, Waka Kurikulum mengatur plotting & kenaikan kelas, dan Kepala Sekolah memantau supervisi.
            </div>
          </div>
        </div>

        {/* Footer Credit */}
        <div className="text-center text-[11px] text-slate-400">
          Hak Cipta &copy; 2026 SMA Kristen Immanuel Pontianak. Seluruh hak dilindungi.
        </div>
      </div>
    </div>
  );
};
