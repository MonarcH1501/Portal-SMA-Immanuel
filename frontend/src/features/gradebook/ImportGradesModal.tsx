import React, { useState, useRef } from 'react';
import type { Assignment } from '../../types/gradebook';
import {
  importParsedExcelGrades,
  type ImportExcelResponse,
} from '../../services/gradebookService';
import {
  parseExcelGradeFile,
  type ParsedGradebookFile,
} from '../../utils/excelGradeParser';
import {
  X,
  Upload,
  FileSpreadsheet,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Trash2,
  RefreshCw,
  ArrowLeft,
  Check,
} from 'lucide-react';

interface ImportGradesModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
  assignment?: Assignment | null;
}

export const ImportGradesModal: React.FC<ImportGradesModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
  assignment,
}) => {
  const [step, setStep] = useState<'select' | 'parsing' | 'preview' | 'importing' | 'result'>('select');
  const [files, setFiles] = useState<File[]>([]);
  const [parsedData, setParsedData] = useState<ParsedGradebookFile[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<ImportExcelResponse | null>(null);
  const [activePreviewIndex, setActivePreviewIndex] = useState(0);

  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const handleAddFiles = (newFiles: FileList | File[]) => {
    setError(null);
    const valid: File[] = [];
    const validExts = ['.xlsx', '.xls', '.xlsm'];

    Array.from(newFiles).forEach((f) => {
      const lower = f.name.toLowerCase();
      if (validExts.some((ext) => lower.endsWith(ext))) {
        if (!files.some((existing) => existing.name === f.name)) {
          valid.push(f);
        }
      }
    });

    if (valid.length === 0 && newFiles.length > 0) {
      setError('Hanya file Excel (.xlsx, .xls) yang diperbolehkan.');
    } else {
      setFiles((prev) => [...prev, ...valid]);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleAddFiles(e.dataTransfer.files);
    }
  };

  const handleRemoveFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  // Step 1 -> Step 2: Parse and Preview
  const handleProceedToPreview = async () => {
    if (files.length === 0) return;
    try {
      setStep('parsing');
      setError(null);

      const parsed = await Promise.all(
        files.map(async (file) => {
          const p = await parseExcelGradeFile(file);
          if (assignment?.id) {
            p.assignment_id = assignment.id;
          }
          return p;
        })
      );

      setParsedData(parsed);
      setActivePreviewIndex(0);
      setStep('preview');
    } catch (err: any) {
      setError(err.message || 'Gagal menganalisis file Excel.');
      setStep('select');
    }
  };

  // Step 2 -> Step 3: Confirm and Execute Import
  const handleConfirmImport = async () => {
    if (parsedData.length === 0) return;
    try {
      setStep('importing');
      setError(null);

      const res = await importParsedExcelGrades(parsedData);
      setResult(res);
      setStep('result');
      if (res.successful_count > 0 && onSuccess) {
        onSuccess();
      }
    } catch (err: any) {
      setError(err.message || 'Gagal menyimpan nilai ke server.');
      setStep('preview');
    }
  };

  const handleReset = () => {
    setFiles([]);
    setParsedData([]);
    setResult(null);
    setError(null);
    setStep('select');
  };

  const handleModalClose = () => {
    if (result && result.successful_count > 0 && onSuccess) {
      onSuccess();
    }
    handleReset();
    onClose();
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  const currentPreview = parsedData[activePreviewIndex];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
      <div className={`bg-white rounded-2xl shadow-2xl border border-slate-200 w-full flex flex-col overflow-hidden transition-all ${
        step === 'preview' ? 'max-w-4xl max-h-[92vh]' : 'max-w-2xl max-h-[90vh]'
      }`}>
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-slate-200 flex items-center justify-between bg-slate-50">
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center shadow-xs ${
              step === 'preview' ? 'bg-amber-600 text-white' : 'bg-emerald-600 text-white'
            }`}>
              <FileSpreadsheet className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">
                {step === 'preview' ? 'Konfirmasi Import Nilai' : 'Import Nilai Excel'}
              </h2>
              <p className="text-xs text-slate-500">
                {step === 'preview'
                  ? 'Periksa hasil pembacaan sebelum disimpan ke rapor dan database.'
                  : (assignment
                      ? `Target: Kelas ${assignment.class_name} - ${assignment.subject_name}`
                      : 'Unggah file Excel Daftar Nilai format sekolah.')}
              </p>
            </div>
          </div>
          <button
            onClick={handleModalClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-4 sm:p-5 overflow-y-auto space-y-4 flex-1">
          {error && (
            <div className="p-3 bg-rose-50 border border-rose-200 text-rose-700 rounded-xl text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* STEP 1: SELECT FILES */}
          {step === 'select' && (
            <>
              <div
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className={`border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-all ${
                  isDragging
                    ? 'border-emerald-500 bg-emerald-50/50'
                    : 'border-slate-300 hover:border-emerald-400 bg-slate-50/50 hover:bg-slate-50'
                }`}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  multiple
                  accept=".xlsx,.xls,.xlsm"
                  className="hidden"
                  onChange={(e) => {
                    if (e.target.files) handleAddFiles(e.target.files);
                    e.target.value = '';
                  }}
                />
                <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
                  <Upload className="w-6 h-6" />
                </div>
                <p className="text-xs font-bold text-slate-800 mb-1">
                  Tarik & lepas file Excel ke sini, atau klik untuk memilih
                </p>
                <p className="text-[11px] text-slate-500">
                  Mendukung format .xlsx, .xls (Daftar Nilai Kurikulum Merdeka)
                </p>
              </div>

              {files.length > 0 && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-700">
                    <span>File Terpilih ({files.length})</span>
                    <button
                      type="button"
                      onClick={() => setFiles([])}
                      className="text-[11px] text-rose-600 hover:underline cursor-pointer"
                    >
                      Hapus Semua
                    </button>
                  </div>
                  <div className="max-h-48 overflow-y-auto space-y-1.5 pr-1">
                    {files.map((file, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-xs"
                      >
                        <div className="flex items-center gap-2 overflow-hidden mr-2">
                          <FileSpreadsheet className="w-4 h-4 text-emerald-600 shrink-0" />
                          <span className="font-medium text-slate-800 truncate" title={file.name}>
                            {file.name}
                          </span>
                          <span className="text-[11px] text-slate-500 shrink-0">
                            ({formatFileSize(file.size)})
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleRemoveFile(idx)}
                          className="p-1 text-slate-400 hover:text-rose-600 hover:bg-slate-200 rounded transition-colors cursor-pointer"
                          title="Hapus"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}

          {/* STEP 2: PARSING LOADER */}
          {step === 'parsing' && (
            <div className="py-12 text-center space-y-3">
              <Loader2 className="w-8 h-8 text-emerald-600 animate-spin mx-auto" />
              <p className="text-xs font-bold text-slate-800">
                Menganalisis file Excel...
              </p>
              <p className="text-[11px] text-slate-500">
                Mengekstrak data kelas, KKTP, TP, dan nilai siswa...
              </p>
            </div>
          )}

          {/* STEP 3: PREVIEW & CONFIRMATION */}
          {step === 'preview' && currentPreview && (
            <div className="space-y-4">
              {/* Tab selector if multiple files */}
              {parsedData.length > 1 && (
                <div className="flex gap-2 overflow-x-auto pb-1">
                  {parsedData.map((p, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setActivePreviewIndex(idx)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors whitespace-nowrap cursor-pointer ${
                        activePreviewIndex === idx
                          ? 'bg-emerald-600 text-white border-emerald-600'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {p.class_name || 'Kelas'} - {p.subject_name || p.file_name}
                    </button>
                  ))}
                </div>
              )}

              {/* Summary Card */}
              <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl text-xs grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div>
                  <span className="text-slate-500 block text-[11px]">Kelas:</span>
                  <span className="font-bold text-slate-800 text-sm">
                    {currentPreview.class_name || '-'}
                  </span>
                </div>
                <div>
                  <span className="text-slate-500 block text-[11px]">Mata Pelajaran:</span>
                  <span className="font-bold text-slate-800 text-sm">
                    {currentPreview.subject_name || '-'}
                  </span>
                </div>
                <div>
                  <span className="text-slate-500 block text-[11px]">KKTP:</span>
                  <span className="font-bold text-emerald-700 text-sm">
                    {currentPreview.kktp ?? 70}
                  </span>
                </div>
                <div>
                  <span className="text-slate-500 block text-[11px]">Jumlah Siswa:</span>
                  <span className="font-bold text-slate-800 text-sm">
                    {currentPreview.students.length} Siswa
                  </span>
                </div>
              </div>

              {/* TPs List */}
              <div className="space-y-1.5">
                <span className="text-xs font-bold text-slate-700 block">
                  Tujuan Pembelajaran Terdeteksi ({currentPreview.learning_objectives.length}):
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {currentPreview.learning_objectives.map((tp, idx) => (
                    <div
                      key={idx}
                      className="px-2.5 py-1 bg-blue-50 border border-blue-200 rounded-lg text-[11px] text-blue-900 max-w-xs truncate"
                      title={tp.description}
                    >
                      <span className="font-bold mr-1">{tp.code}:</span>
                      <span>{tp.short_name || tp.description}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Student Scores Table Preview */}
              <div className="space-y-1.5">
                <span className="text-xs font-bold text-slate-700 block">
                  Pratinjau Nilai Siswa (Total: {currentPreview.students.length}):
                </span>
                <div className="border border-slate-200 rounded-xl overflow-hidden max-h-56 overflow-y-auto">
                  <table className="w-full text-[11px] text-left border-collapse">
                    <thead className="bg-slate-100 text-slate-700 sticky top-0 z-10 border-b border-slate-200">
                      <tr>
                        <th className="py-1.5 px-2.5 w-10 text-center font-bold">No</th>
                        <th className="py-1.5 px-2.5 w-24 font-bold">NIS</th>
                        <th className="py-1.5 px-2.5 font-bold">Nama Siswa</th>
                        {currentPreview.learning_objectives.map((tp) => (
                          <th key={tp.code} className="py-1.5 px-2 text-center font-bold w-16">
                            {tp.code}
                          </th>
                        ))}
                        <th className="py-1.5 px-2.5 text-center font-bold w-16 bg-slate-200/60">
                          Akhir
                        </th>
                        <th className="py-1.5 px-2 text-center font-bold w-12 bg-slate-200/60">
                          Pred
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {currentPreview.students.map((st, sIdx) => (
                        <tr key={st.nis || sIdx} className="hover:bg-slate-50/70">
                          <td className="py-1.5 px-2.5 text-center text-slate-500">{sIdx + 1}</td>
                          <td className="py-1.5 px-2.5 font-mono text-slate-600">{st.nis}</td>
                          <td className="py-1.5 px-2.5 font-medium text-slate-800 truncate max-w-[140px]">
                            {st.name}
                          </td>
                          {currentPreview.learning_objectives.map((tp) => {
                            const val = st.tp_scores[tp.code];
                            return (
                              <td key={tp.code} className="py-1.5 px-2 text-center">
                                {val !== null && val !== undefined ? (
                                  <span className="font-semibold text-slate-800">{val}</span>
                                ) : (
                                  <span className="text-slate-300">-</span>
                                )}
                              </td>
                            );
                          })}
                          <td className="py-1.5 px-2.5 text-center font-bold bg-slate-50">
                            {st.final_score !== null ? (
                              <span className={st.final_score >= (currentPreview.kktp ?? 70) ? 'text-emerald-700' : 'text-rose-700'}>
                                {st.final_score}
                              </span>
                            ) : (
                              <span className="text-slate-400">-</span>
                            )}
                          </td>
                          <td className="py-1.5 px-2 text-center font-bold bg-slate-50">
                            {st.final_predicate || '-'}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Confirmation Notice */}
              <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-900 flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <p className="font-bold">Konfirmasi Penyimpanan</p>
                  <p className="text-[11px] text-amber-800">
                    Data nilai di atas akan disimpan dan langsung memperbarui Legger, Rapor Mini, dan Portal Siswa. Pastikan data sudah sesuai.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* STEP 4: IMPORTING LOADER */}
          {step === 'importing' && (
            <div className="py-12 text-center space-y-3">
              <Loader2 className="w-8 h-8 text-emerald-600 animate-spin mx-auto" />
              <p className="text-xs font-bold text-slate-800">
                Menyimpan nilai ke database...
              </p>
              <p className="text-[11px] text-slate-500">
                Memperbarui capaian TP, nilai akhir, dan predikat siswa...
              </p>
            </div>
          )}

          {/* STEP 5: RESULTS VIEW */}
          {step === 'result' && result && (
            <div className="space-y-3">
              <div
                className={`p-3 rounded-xl border text-xs flex items-center justify-between ${
                  result.failed_count === 0
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                    : 'bg-amber-50 border-amber-200 text-amber-800'
                }`}
              >
                <div className="flex items-center gap-2 font-bold">
                  {result.failed_count === 0 ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  ) : (
                    <AlertCircle className="w-4 h-4 text-amber-600" />
                  )}
                  <span>
                    Berhasil mengimpor {result.successful_count} dari {result.total_files} file
                  </span>
                </div>
                {result.failed_count > 0 && (
                  <span className="text-[11px] font-semibold text-rose-600">
                    {result.failed_count} file gagal
                  </span>
                )}
              </div>

              {/* Detailed Results List */}
              <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
                {result.results.map((item, idx) => (
                  <div
                    key={idx}
                    className={`p-3 border rounded-xl text-xs space-y-1 ${
                      item.status === 'success'
                        ? 'bg-white border-slate-200'
                        : 'bg-rose-50/50 border-rose-200'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 font-bold text-slate-900 truncate">
                        <FileSpreadsheet
                          className={`w-4 h-4 shrink-0 ${
                            item.status === 'success' ? 'text-emerald-600' : 'text-rose-600'
                          }`}
                        />
                        <span className="truncate">{item.file}</span>
                      </div>
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0 ${
                          item.status === 'success'
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-rose-100 text-rose-800'
                        }`}
                      >
                        {item.status === 'success' ? 'Berhasil' : 'Gagal'}
                      </span>
                    </div>

                    {item.status === 'success' ? (
                      <div className="text-[11px] text-slate-600 grid grid-cols-2 gap-1 pt-1 border-t border-slate-100">
                        <div>
                          <span className="text-slate-600">Kelas:</span>{' '}
                          <span className="font-semibold text-slate-800">{item.class_name}</span>
                        </div>
                        <div>
                          <span className="text-slate-600">Mapel:</span>{' '}
                          <span className="font-semibold text-slate-800">{item.subject_name}</span>
                        </div>
                        <div>
                          <span className="text-slate-600">Siswa Terisi:</span>{' '}
                          <span className="font-semibold text-slate-800">{item.students_imported}</span>
                        </div>
                        <div>
                          <span className="text-slate-600">Jumlah TP:</span>{' '}
                          <span className="font-semibold text-slate-800">{item.tps_count} (KKM: {item.kktp})</span>
                        </div>
                      </div>
                    ) : (
                      <p className="text-[11px] text-rose-700 pt-1">{item.message}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="p-4 border-t border-slate-200 bg-slate-50 flex items-center justify-end gap-2 text-xs">
          {step === 'select' && (
            <>
              <button
                type="button"
                onClick={handleModalClose}
                className="px-4 py-2 border border-slate-300 rounded-lg text-slate-700 hover:bg-slate-100 transition-colors font-semibold cursor-pointer"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={handleProceedToPreview}
                disabled={files.length === 0}
                className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-bold transition-colors cursor-pointer shadow-xs disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1.5"
              >
                <span>Periksa & Preview Nilai {files.length > 0 ? `(${files.length})` : ''}</span>
              </button>
            </>
          )}

          {step === 'preview' && (
            <>
              <button
                type="button"
                onClick={() => setStep('select')}
                className="px-3.5 py-2 border border-slate-300 rounded-lg text-slate-700 hover:bg-slate-100 transition-colors font-semibold cursor-pointer flex items-center gap-1.5"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Pilih Ulang</span>
              </button>
              <button
                type="button"
                onClick={handleConfirmImport}
                className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-bold transition-colors cursor-pointer shadow-xs flex items-center gap-1.5"
              >
                <Check className="w-4 h-4" />
                <span>Konfirmasi & Simpan Nilai</span>
              </button>
            </>
          )}

          {step === 'result' && (
            <>
              <button
                type="button"
                onClick={handleReset}
                className="px-3.5 py-2 border border-slate-300 rounded-lg text-slate-700 hover:bg-slate-100 transition-colors font-semibold cursor-pointer flex items-center gap-1.5"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Unggah File Lain</span>
              </button>
              <button
                type="button"
                onClick={handleModalClose}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-bold transition-colors cursor-pointer shadow-xs"
              >
                Selesai
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
