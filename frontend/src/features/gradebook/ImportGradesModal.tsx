import React, { useState, useRef } from 'react';
import type { Assignment } from '../../types/gradebook';
import {
  importParsedExcelGrades,
  type ImportExcelResponse,
} from '../../services/gradebookService';
import { parseExcelGradeFile } from '../../utils/excelGradeParser';
import {
  X,
  Upload,
  FileSpreadsheet,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Trash2,
  RefreshCw,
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
  const [files, setFiles] = useState<File[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<ImportExcelResponse | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const handleAddFiles = (newFiles: FileList | File[]) => {
    setError(null);
    const valid: File[] = [];
    const validExts = ['.xlsx', '.xls', '.xlsm'];

    Array.from(newFiles).forEach((f) => {
      const lower = f.name.toLowerCase();
      if (validExts.some((ext) => lower.endsWith(ext))) {
        // avoid duplicates by name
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

  const handleStartImport = async () => {
    if (files.length === 0) return;
    try {
      setUploading(true);
      setError(null);

      // Parse all Excel files in browser via SheetJS (Serverless-Safe & Instant)
      const parsedFiles = await Promise.all(
        files.map(async (file) => {
          const parsed = await parseExcelGradeFile(file);
          if (assignment?.id) {
            parsed.assignment_id = assignment.id;
          }
          return parsed;
        })
      );

      const res = await importParsedExcelGrades(parsedFiles);
      setResult(res);
      if (res.successful_count > 0 && onSuccess) {
        onSuccess();
      }
    } catch (err: any) {
      setError(err.message || 'Gagal memproses impor file Excel');
    } finally {
      setUploading(false);
    }
  };

  const handleReset = () => {
    setFiles([]);
    setResult(null);
    setError(null);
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

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-2xl w-full max-h-[90vh] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="p-5 border-b border-slate-200 flex items-center justify-between bg-slate-50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shadow-xs">
              <FileSpreadsheet className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Import Nilai Excel
              </h2>
              <p className="text-xs text-slate-500">
                {assignment
                  ? `Target: Kelas ${assignment.class_name} - ${assignment.subject_name}`
                  : 'Unggah satu atau beberapa file Excel Daftar Nilai.'}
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
        <div className="p-5 overflow-y-auto space-y-4 flex-1">
          {error && (
            <div className="p-3 bg-rose-50 border border-rose-200 text-rose-700 rounded-xl text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {!result ? (
            <>
              {/* Drag and Drop Box */}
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
                  Mendukung format .xlsx, .xls (Daftar Nilai format sekolah)
                </p>
              </div>

              {/* Selected Files List */}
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
          ) : (
            /* Results View */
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
          {!result ? (
            <>
              <button
                type="button"
                onClick={handleModalClose}
                disabled={uploading}
                className="px-4 py-2 border border-slate-300 rounded-lg text-slate-700 hover:bg-slate-100 transition-colors font-semibold cursor-pointer disabled:opacity-50"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={handleStartImport}
                disabled={files.length === 0 || uploading}
                className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-bold transition-colors cursor-pointer shadow-xs disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1.5"
              >
                {uploading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Mengimpor ({files.length} file)...</span>
                  </>
                ) : (
                  <>
                    <Upload className="w-4 h-4" />
                    <span>Impor Nilai {files.length > 0 ? `(${files.length})` : ''}</span>
                  </>
                )}
              </button>
            </>
          ) : (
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
