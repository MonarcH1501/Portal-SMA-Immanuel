import React, { useState } from 'react';
import { X, Check, ShieldCheck } from 'lucide-react';
import type { UhScoreItem } from '../types/gradebook';

interface RemedialModalProps {
  isOpen: boolean;
  onClose: () => void;
  studentName: string;
  tpCode: string;
  uhItemKey: string;
  kktp: number;
  initialScore: UhScoreItem;
  onSave: (scores: UhScoreItem) => void;
}

export const RemedialModal: React.FC<RemedialModalProps> = ({
  isOpen,
  onClose,
  studentName,
  tpCode,
  uhItemKey,
  kktp,
  initialScore,
  onSave,
}) => {
  const [orig, setOrig] = useState<string>(initialScore.orig !== null ? String(initialScore.orig) : '');
  const [rem1, setRem1] = useState<string>(initialScore.rem1 !== null ? String(initialScore.rem1) : '');
  const [rem2, setRem2] = useState<string>(initialScore.rem2 !== null ? String(initialScore.rem2) : '');

  const sanitizeInput = (val: string) => {
    if (val === '') return '';
    const num = parseFloat(val);
    if (isNaN(num)) return '';
    if (num < 0) return '0';
    if (num > 100) return '100';
    return val;
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === '-' || e.key === 'e' || e.key === 'E') {
      e.preventDefault();
    }
  };

  if (!isOpen) return null;

  // Calculate live preview of capping
  const numOrig = orig !== '' ? parseFloat(orig) : null;
  const numRem1 = rem1 !== '' ? parseFloat(rem1) : null;
  const numRem2 = rem2 !== '' ? parseFloat(rem2) : null;

  const effRem1 = numRem1 !== null ? (numRem1 >= kktp ? kktp : numRem1) : null;
  const effRem2 = numRem2 !== null ? (numRem2 >= kktp ? kktp : numRem2) : null;

  let bestRem: number | null = null;
  if (effRem1 !== null && effRem2 !== null) {
    bestRem = Math.max(effRem1, effRem2);
  } else if (effRem1 !== null) {
    bestRem = effRem1;
  } else if (effRem2 !== null) {
    bestRem = effRem2;
  }

  const finalScore = numOrig !== null
    ? (bestRem !== null && bestRem > numOrig ? bestRem : numOrig)
    : null;

  const isCapped = (numRem1 !== null && numRem1 > kktp) || (numRem2 !== null && numRem2 > kktp);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      orig: numOrig,
      rem1: numRem1,
      rem2: numRem2,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden border border-slate-200 animate-in fade-in zoom-in-95 duration-150">
        <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <div>
            <h3 className="font-bold text-slate-900 text-base">
              Detail Nilai & Remedial UH {uhItemKey}
            </h3>
            <p className="text-xs text-slate-500 font-medium">
              {studentName} • {tpCode}
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 rounded-lg p-1 hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {/* Rule Notice */}
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-3 text-xs text-blue-900 flex items-start space-x-2.5">
            <ShieldCheck className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
            <div>
              <span className="font-semibold">Aturan Remedial SKI:</span> Nilai remedial jika mencapai atau melampaui KKM ({kktp}) akan di-cap maksimal sebesar nilai KKM ({kktp}).
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Nilai Asli
              </label>
              <input
                type="number"
                min="0"
                max="100"
                step="0.5"
                value={orig}
                onChange={(e) => setOrig(sanitizeInput(e.target.value))}
                onKeyDown={handleKeyDown}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-sm font-semibold text-center text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
                placeholder="0-100"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Remedial 1
              </label>
              <input
                type="number"
                min="0"
                max="100"
                step="0.5"
                value={rem1}
                onChange={(e) => setRem1(sanitizeInput(e.target.value))}
                onKeyDown={handleKeyDown}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-sm font-semibold text-center text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
                placeholder="-"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Remedial 2
              </label>
              <input
                type="number"
                min="0"
                max="100"
                step="0.5"
                value={rem2}
                onChange={(e) => setRem2(sanitizeInput(e.target.value))}
                onKeyDown={handleKeyDown}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-sm font-semibold text-center text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
                placeholder="-"
              />
            </div>
          </div>

          {/* Live Calculation Preview */}
          <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 space-y-2">
            <div className="flex justify-between items-center text-xs text-slate-600">
              <span>Nilai Remedial Diakui (Maks {kktp}):</span>
              <span className="font-semibold text-slate-800">
                {bestRem !== null ? bestRem : '-'}
                {isCapped && <span className="ml-1 text-amber-600 font-bold">(Capped)</span>}
              </span>
            </div>
            <div className="flex justify-between items-center text-sm pt-2 border-t border-slate-200">
              <span className="font-bold text-slate-800">Nilai Akhir UH {uhItemKey}:</span>
              <span className={`text-base font-extrabold px-2.5 py-0.5 rounded-md ${
                finalScore !== null && finalScore >= kktp
                  ? 'bg-emerald-100 text-emerald-800'
                  : 'bg-rose-100 text-rose-800'
              }`}>
                {finalScore !== null ? finalScore : '-'}
              </span>
            </div>
          </div>

          <div className="flex justify-end space-x-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 rounded-lg transition-colors"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-5 py-2 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-xs flex items-center space-x-1.5 transition-colors"
            >
              <Check className="w-4 h-4" />
              <span>Terapkan Nilai</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
