import React, { useState, useEffect } from 'react';
import type { ViolationRule } from '../../types/kesiswaan';
import { fetchViolationRules } from '../../services/kesiswaanService';
import { BookOpen, Search, Loader2 } from 'lucide-react';

export const BukuMerahTab: React.FC = () => {
  const [rules, setRules] = useState<ViolationRule[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    setLoading(true);
    fetchViolationRules(selectedCategory, searchQuery)
      .then((res) => {
        setRules(res.rules);
        setCategories(res.categories);
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, [selectedCategory, searchQuery]);

  const getPointsBadge = (points: number) => {
    if (points >= 50) return 'bg-rose-100 text-rose-800 border-rose-300';
    if (points >= 30) return 'bg-amber-100 text-amber-800 border-amber-300';
    if (points >= 10) return 'bg-blue-100 text-blue-800 border-blue-300';
    return 'bg-slate-100 text-slate-700 border-slate-200';
  };

  return (
    <div className="space-y-4">
      {/* 1. Header Information */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-bold text-sm text-slate-800 flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-rose-600" />
            <span>Katalog Aturan Tata Tertib</span>
          </h3>
        </div>

        <div className="flex items-center gap-2">
          {/* Category Filter */}
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-3 py-1.5 text-xs font-semibold bg-slate-50 border border-slate-200 rounded-lg focus:outline-hidden cursor-pointer"
          >
            <option value="all">Semua Kategori</option>
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>

          {/* Search */}
          <div className="relative min-w-[200px]">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Cari kode atau aturan..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-8 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
      </div>

      {/* 2. Rules List */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-2xs overflow-hidden">
        {loading ? (
          <div className="py-20 text-center text-slate-500 text-xs">
            <Loader2 className="w-6 h-6 animate-spin mx-auto text-blue-600 mb-2" />
            Memuat katalog aturan...
          </div>
        ) : rules.length === 0 ? (
          <div className="py-16 text-center text-slate-400 text-xs">
            Tidak ada aturan yang cocok dengan pencarian.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-600 font-bold border-b border-slate-200">
                <tr>
                  <th className="py-2.5 px-3 w-12 text-center">No</th>
                  <th className="py-2.5 px-3 w-28">Kode</th>
                  <th className="py-2.5 px-3 w-36">Kategori</th>
                  <th className="py-2.5 px-3">Ketentuan Tata Tertib</th>
                  <th className="py-2.5 px-3 w-28 text-center">Bobot Poin</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {rules.map((r, idx) => (
                  <tr key={r.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-2.5 px-3 text-center text-slate-400 font-mono">
                      {idx + 1}
                    </td>
                    <td className="py-2.5 px-3 font-mono font-bold text-slate-800">
                      <span className="px-1.5 py-0.5 rounded bg-slate-100 border border-slate-200 text-[11px]">
                        {r.code}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 font-semibold text-slate-600">
                      {r.category}
                    </td>
                    <td className="py-2.5 px-3 text-slate-800 font-medium">
                      {r.name}
                    </td>
                    <td className="py-2.5 px-3 text-center">
                      <span
                        className={`inline-block px-2 py-0.5 rounded font-black text-[11px] border ${getPointsBadge(
                          r.points
                        )}`}
                      >
                        {r.points} Poin
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
