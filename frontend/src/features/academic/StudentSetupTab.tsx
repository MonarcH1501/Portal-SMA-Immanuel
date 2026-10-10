import React, { useState } from 'react';
import type { SetupMasterData } from '../../services/academicService';
import { UserPlus, Upload, FileSpreadsheet } from 'lucide-react';

interface StudentSetupTabProps {
  data: SetupMasterData;
  onSingleSubmit: (form: {
    nis: string;
    nisn: string;
    full_name: string;
    gender: 'L' | 'P' | string;
    class_id: number;
  }) => Promise<void>;
  onBatchSubmit: (classId: number, text: string) => Promise<void>;
}

export const StudentSetupTab: React.FC<StudentSetupTabProps> = ({
  data,
  onSingleSubmit,
  onBatchSubmit,
}) => {
  const [isBatchMode, setIsBatchMode] = useState(false);
  const [studentForm, setStudentForm] = useState({
    nis: '',
    nisn: '',
    full_name: '',
    gender: 'L',
    class_id: data.classes[0]?.id || 1,
  });

  const [batchClassId, setBatchClassId] = useState(data.classes[0]?.id || 1);
  const [batchText, setBatchText] = useState(
    '26-6101\t0112345678\tBudi Pratama\tL\n26-6102\t0112345679\tClara Novita\tP\n26-6103\t0112345680\tDaniel Wijaya\tL'
  );

  const handleSingle = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSingleSubmit(studentForm);
    setStudentForm({
      nis: '',
      nisn: '',
      full_name: '',
      gender: 'L',
      class_id: studentForm.class_id,
    });
  };

  const handleBatch = async (e: React.FormEvent) => {
    e.preventDefault();
    await onBatchSubmit(batchClassId, batchText);
    setBatchText('');
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-6">
      <div className="flex items-center justify-between border-b border-slate-100 pb-4">
        <div>
          <h3 className="text-sm font-bold text-slate-900">
            {isBatchMode ? 'Impor Massal Data Siswa (Excel Copy-Paste)' : 'Input Data Siswa Satu per Satu'}
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            {isBatchMode
              ? 'Salin dan tempel kolom tabel dari lembar kerja Excel langsung ke kotak teks di bawah.'
              : 'Gunakan formulir ini untuk mendaftarkan siswa secara individual ke kelas.'}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsBatchMode(!isBatchMode)}
          className="flex items-center space-x-1.5 px-3 py-1.5 bg-blue-50 text-blue-700 hover:bg-blue-100 text-xs font-bold rounded-lg border border-blue-200 transition-colors cursor-pointer"
        >
          {isBatchMode ? (
            <>
              <UserPlus className="w-3.5 h-3.5" />
              <span>Beralih ke Input Manual</span>
            </>
          ) : (
            <>
              <FileSpreadsheet className="w-3.5 h-3.5" />
              <span>Beralih ke Impor Excel (Batch)</span>
            </>
          )}
        </button>
      </div>

      {!isBatchMode ? (
        <form onSubmit={handleSingle} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Pilih Kelas</label>
            <select
              value={studentForm.class_id}
              onChange={(e) => setStudentForm({ ...studentForm, class_id: Number(e.target.value) })}
              className="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs text-slate-900 font-semibold focus:outline-hidden focus:border-blue-500"
            >
              {data.classes.map((c) => (
                <option key={c.id} value={c.id}>
                  Kelas {c.name} ({c.level} - {c.unit})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">NIS Siswa</label>
            <input
              type="text"
              required
              value={studentForm.nis}
              onChange={(e) => setStudentForm({ ...studentForm, nis: e.target.value })}
              placeholder="26-6101"
              className="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs font-mono text-slate-900 focus:outline-hidden focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">NISN Siswa</label>
            <input
              type="text"
              required
              value={studentForm.nisn}
              onChange={(e) => setStudentForm({ ...studentForm, nisn: e.target.value })}
              placeholder="0112345678"
              className="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs font-mono text-slate-900 focus:outline-hidden focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Nama Lengkap</label>
            <input
              type="text"
              required
              value={studentForm.full_name}
              onChange={(e) => setStudentForm({ ...studentForm, full_name: e.target.value })}
              placeholder="Nama lengkap siswa..."
              className="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs text-slate-900 focus:outline-hidden focus:border-blue-500 font-semibold"
            />
          </div>

          <div className="flex items-end gap-2">
            <div className="w-24">
              <label className="block text-xs font-semibold text-slate-700 mb-1">Gender</label>
              <select
                value={studentForm.gender}
                onChange={(e) => setStudentForm({ ...studentForm, gender: e.target.value })}
                className="w-full px-2 py-2 border border-slate-300 rounded-xl text-xs text-slate-900 font-semibold focus:outline-hidden focus:border-blue-500"
              >
                <option value="L">L</option>
                <option value="P">P</option>
              </select>
            </div>
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition-all shadow-xs cursor-pointer"
            >
              Simpan
            </button>
          </div>
        </form>
      ) : (
        <form onSubmit={handleBatch} className="space-y-4">
          <div className="max-w-xs">
            <label className="block text-xs font-semibold text-slate-700 mb-1">Target Kelas</label>
            <select
              value={batchClassId}
              onChange={(e) => setBatchClassId(Number(e.target.value))}
              className="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs text-slate-900 font-semibold focus:outline-hidden focus:border-blue-500"
            >
              {data.classes.map((c) => (
                <option key={c.id} value={c.id}>
                  Kelas {c.name} ({c.level} - {c.unit})
                </option>
              ))}
            </select>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="block text-xs font-semibold text-slate-700">
                Tempel Data dari Excel (NIS | NISN | Nama Lengkap | Gender)
              </label>
              <span className="text-[11px] text-slate-400">Pemisah tab atau koma</span>
            </div>
            <textarea
              rows={6}
              value={batchText}
              onChange={(e) => setBatchText(e.target.value)}
              className="w-full p-3 font-mono text-xs border border-slate-300 rounded-xl text-slate-900 focus:outline-hidden focus:border-blue-500"
              placeholder="26-6101	0112345678	Budi Pratama	L"
            />
          </div>

          <button
            type="submit"
            className="flex items-center space-x-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition-all shadow-xs cursor-pointer"
          >
            <Upload className="w-4 h-4" />
            <span>Impor Data Siswa</span>
          </button>
        </form>
      )}
    </div>
  );
};
