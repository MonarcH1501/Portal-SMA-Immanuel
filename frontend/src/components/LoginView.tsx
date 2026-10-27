import React, { useState } from 'react';
import logoImg from '../assets/logo.png';
import type { User } from '../types/gradebook';
import { loginApi } from '../services/api';
import {
  Lock,
  Mail,
  ArrowRight,
  AlertCircle,
  GraduationCap,
  Users,
} from 'lucide-react';

interface LoginViewProps {
  onLoginSuccess: (user: User, token: string) => void;
}

export const LoginView: React.FC<LoginViewProps> = ({ onLoginSuccess }) => {
  const [activeTab, setActiveTab] = useState<'staff' | 'student'>('staff');
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!identifier.trim()) {
      setError(activeTab === 'staff' ? 'Silakan masukkan alamat email.' : 'Silakan masukkan username atau NIS.');
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const res = await loginApi(identifier.trim(), password || (activeTab === 'staff' ? 'Qwerty123' : identifier.trim()));
      onLoginSuccess(res.user, res.token);
    } catch (err: any) {
      setError(err.message || 'Gagal masuk. Periksa kembali identitas dan kata sandi Anda.');
    } finally {
      setLoading(false);
    }
  };

  const handleTabChange = (tab: 'staff' | 'student') => {
    setActiveTab(tab);
    setIdentifier('');
    setPassword('');
    setError(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center items-center p-4 sm:p-6 text-slate-800">
      <div className="w-full max-w-sm space-y-4">
        {/* Header Identitas Institusi */}
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 bg-white rounded-lg p-1.5 border border-slate-200 flex items-center justify-center shrink-0 shadow-2xs">
            <img src={logoImg} alt="Logo SMA Kristen Immanuel" className="w-full h-full object-contain" />
          </div>
          <div>
            <h1 className="text-base font-bold text-slate-900 tracking-tight leading-tight">
              Portal SKI Gradebook
            </h1>
            <p className="text-xs text-slate-600 font-medium">
              SMA Kristen Immanuel Pontianak
            </p>
          </div>
        </div>

        {/* Kotak Login Utama */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-xs p-6">
          {/* Tab Selector: Guru/Staf vs Siswa */}
          <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-lg mb-5 border border-slate-200">
            <button
              type="button"
              onClick={() => handleTabChange('staff')}
              className={`flex items-center justify-center gap-1.5 py-1.5 text-xs font-semibold rounded-md transition-all cursor-pointer ${
                activeTab === 'staff'
                  ? 'bg-white text-blue-900 shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Users className="w-3.5 h-3.5" />
              <span>Guru & Staf</span>
            </button>
            <button
              type="button"
              onClick={() => handleTabChange('student')}
              className={`flex items-center justify-center gap-1.5 py-1.5 text-xs font-semibold rounded-md transition-all cursor-pointer ${
                activeTab === 'student'
                  ? 'bg-white text-blue-900 shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <GraduationCap className="w-3.5 h-3.5" />
              <span>Siswa</span>
            </button>
          </div>

          <div className="mb-4 pb-3 border-b border-slate-100">
            <h2 className="text-sm font-bold text-slate-900 leading-tight">
              {activeTab === 'staff' ? 'Masuk Guru & Tenaga Pendidik' : 'Masuk Portal Siswa'}
            </h2>
            <p className="text-[11px] text-slate-500 mt-0.5">
              {activeTab === 'staff'
                ? 'Gunakan akun email resmi sekolah (@ski.sch.id)'
                : 'Pantau nilai akademik, kehadiran, dan rapor mini'}
            </p>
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
                {activeTab === 'staff' ? 'Email Pengguna' : 'Username atau NIS Siswa'}
              </label>
              <div className="relative">
                {activeTab === 'staff' ? (
                  <Mail className="w-4 h-4 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                ) : (
                  <GraduationCap className="w-4 h-4 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                )}
                <input
                  type={activeTab === 'staff' ? 'email' : 'text'}
                  required
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  placeholder={
                    activeTab === 'staff'
                      ? 'nama@ski.sch.id'
                      : 'namadepan_namatengah atau NIS'
                  }
                  className="w-full pl-8 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-hidden focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                />
              </div>
              {activeTab === 'student' && (
                <span className="text-[10px] text-slate-500 mt-1 block">
                  Contoh: <strong className="text-slate-700">agitha_barbara</strong> atau nomor NIS
                </span>
              )}
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-xs font-semibold text-slate-700">Kata Sandi</label>
                <span className="text-[10px] text-slate-400">
                  {activeTab === 'staff' ? 'Default: Qwerty123' : 'Default: NIS Siswa'}
                </span>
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
                <span>Memverifikasi...</span>
              ) : (
                <>
                  <span>{activeTab === 'staff' ? 'Masuk ke Dashboard' : 'Lihat Nilai & Rapor'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </>
              )}
            </button>
          </form>
        </div>

        {/* Footer info */}
        <div className="text-center text-[11px] text-slate-400">
          Portal SKI © 2026 SMA Kristen Immanuel Pontianak
        </div>
      </div>
    </div>
  );
};
