import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import type { MasterSubject } from '../../services/masterService';

interface SubjectModalProps {
  isOpen: boolean;
  editingItem: MasterSubject | null;
  onClose: () => void;
  onSave: (form: { code: string; name: string; default_kktp: number }) => Promise<void>;
}

export const SubjectModal: React.FC<SubjectModalProps> = ({
  isOpen,
  editingItem,
  onClose,
  onSave,
}) => {
  const [form, setForm] = useState({
    code: '',
    name: '',
    default_kktp: 70,
  });

  useEffect(() => {
    if (editingItem) {
      setForm({
        code: editingItem.code,
        name: editingItem.name,
        default_kktp: editingItem.default_kktp,
      });
    } else {
      setForm({ code: '', name: '', default_kktp: 70 });
    }
  }, [editingItem, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSave({ ...form, default_kktp: Number(form.default_kktp) });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-2xs">
      <div className="bg-white rounded-xl max-w-md w-full shadow-xl border border-slate-200 overflow-hidden">
        <div className="px-5 py-4 bg-blue-900 text-white flex items-center justify-between">
          <h3 className="text-sm font-bold">
            {editingItem ? 'Edit Mata Pelajaran' : 'Tambah Mata Pelajaran Baru'}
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
          <div className="grid grid-cols-3 gap-3">
            <div className="col-span-1">
              <label className="block text-xs font-semibold text-slate-700 mb-1">Kode Mapel</label>
              <input
                type="text"
                required
                value={form.code}
                onChange={(e) => setForm({ ...form, code: e.target.value.toUpperCase() })}
                placeholder="MAT / BIO"
                className="w-full px-3 py-1.5 border border-slate-300 rounded-lg text-xs font-mono font-bold text-slate-900 focus:outline-hidden focus:border-blue-500 uppercase"
              />
            </div>
            <div className="col-span-2">
              <label className="block text-xs font-semibold text-slate-700 mb-1">Nama Mata Pelajaran</label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Matematika"
                className="w-full px-3 py-1.5 border border-slate-300 rounded-lg text-xs text-slate-900 focus:outline-hidden focus:border-blue-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Default KKM</label>
            <input
              type="number"
              min="50"
              max="100"
              required
              value={form.default_kktp}
              onChange={(e) => setForm({ ...form, default_kktp: Number(e.target.value) })}
              className="w-24 px-3 py-1.5 border border-slate-300 rounded-lg text-xs font-bold text-slate-900 focus:outline-hidden focus:border-blue-500 font-mono"
            />
            <p className="text-[11px] text-slate-400 mt-1">
              Batas nilai ketuntasan standar.
            </p>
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
              Simpan Mapel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
