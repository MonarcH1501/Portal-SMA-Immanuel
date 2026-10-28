import React, { useEffect } from 'react';
import { AlertCircle, AlertTriangle, CheckCircle2, Info, X } from 'lucide-react';

export interface DialogOptions {
  title?: string;
  message: string;
  type?: 'info' | 'warning' | 'error' | 'success' | 'confirm';
  confirmLabel?: string;
  cancelLabel?: string;
  isConfirm?: boolean;
  onConfirm?: () => void;
  onCancel?: () => void;
}

interface CustomDialogProps {
  dialog: DialogOptions | null;
  onClose: () => void;
}

export const CustomDialog: React.FC<CustomDialogProps> = ({ dialog, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && dialog) {
        if (dialog.onCancel) {
          dialog.onCancel();
        } else {
          onClose();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [dialog, onClose]);

  if (!dialog) return null;

  const type = dialog.type || (dialog.isConfirm ? 'confirm' : 'info');

  const getIcon = () => {
    switch (type) {
      case 'error':
        return <AlertCircle className="w-5 h-5 text-rose-600" />;
      case 'warning':
      case 'confirm':
        return <AlertTriangle className="w-5 h-5 text-amber-600" />;
      case 'success':
        return <CheckCircle2 className="w-5 h-5 text-emerald-600" />;
      case 'info':
      default:
        return <Info className="w-5 h-5 text-blue-600" />;
    }
  };

  const getHeaderBg = () => {
    switch (type) {
      case 'error':
        return 'bg-rose-50 text-rose-900 border-rose-100';
      case 'warning':
      case 'confirm':
        return 'bg-amber-50 text-amber-900 border-amber-100';
      case 'success':
        return 'bg-emerald-50 text-emerald-900 border-emerald-100';
      default:
        return 'bg-blue-50 text-blue-900 border-blue-100';
    }
  };

  const title = dialog.title || (dialog.isConfirm ? 'Konfirmasi Tindakan' : 'Pemberitahuan');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs animate-in fade-in duration-150">
      <div className="bg-white rounded-xl shadow-xl border border-slate-200 max-w-sm w-full overflow-hidden transition-all scale-100">
        <div className={`px-4 py-3 border-b flex items-center justify-between ${getHeaderBg()}`}>
          <div className="flex items-center gap-2 font-bold text-sm">
            {getIcon()}
            <span>{title}</span>
          </div>
          <button
            type="button"
            onClick={() => {
              if (dialog.onCancel) dialog.onCancel();
              onClose();
            }}
            className="text-slate-400 hover:text-slate-700 p-1 rounded-md transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-4 text-xs text-slate-700 whitespace-pre-line leading-relaxed">
          {dialog.message}
        </div>

        <div className="px-4 py-3 bg-slate-50 border-t border-slate-100 flex items-center justify-end gap-2">
          {dialog.isConfirm ? (
            <>
              <button
                type="button"
                onClick={() => {
                  if (dialog.onCancel) dialog.onCancel();
                  onClose();
                }}
                className="px-3 py-1.5 bg-white border border-slate-300 text-slate-700 hover:bg-slate-100 rounded-lg text-xs font-semibold transition-colors cursor-pointer"
              >
                {dialog.cancelLabel || 'Batal'}
              </button>
              <button
                type="button"
                onClick={() => {
                  if (dialog.onConfirm) dialog.onConfirm();
                  onClose();
                }}
                className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold transition-colors shadow-xs cursor-pointer"
              >
                {dialog.confirmLabel || 'Ya, Lanjutkan'}
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={() => {
                if (dialog.onConfirm) dialog.onConfirm();
                onClose();
              }}
              className="px-4 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold transition-colors shadow-xs cursor-pointer"
            >
              {dialog.confirmLabel || 'Tutup'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
