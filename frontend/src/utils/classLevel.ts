/**
 * Helper to convert Roman level (X, XI, XII) to real Arabic numbers (10, 11, 12)
 */
export const formatClassLevel = (level?: string | null): string => {
  if (!level) return '';
  const clean = String(level).trim().toUpperCase();
  if (clean === 'X' || clean === '10') return '10';
  if (clean === 'XI' || clean === '11') return '11';
  if (clean === 'XII' || clean === '12') return '12';
  return clean;
};

/**
 * Helper to convert class name Roman numerals (e.g. 'XII I', 'XI H', 'X E') to real numbers ('12 I', '11 H', '10 E')
 */
export const formatClassName = (className?: string | null): string => {
  if (!className) return '';
  return className
    .replace(/^XII\b/i, '12')
    .replace(/^XI\b/i, '11')
    .replace(/^X\b/i, '10');
};

/**
 * Return standard default KKM based on class level:
 * Kelas 10 -> 70
 * Kelas 11 -> 71
 * Kelas 12 -> 72
 */
export const getDefaultKkmByLevel = (level?: string | null): number => {
  const lvl = formatClassLevel(level);
  if (lvl === '10') return 70;
  if (lvl === '11') return 71;
  if (lvl === '12') return 72;
  return 70;
};

/**
 * Return distinct, accessible color styles for classes 10, 11, and 12
 */
export const getLevelColorStyle = (level?: string | null) => {
  const lvl = formatClassLevel(level);

  switch (lvl) {
    case '10':
      return {
        lvl: '10',
        badge: 'bg-blue-600 text-white',
        badgeLight: 'bg-blue-50 text-blue-700 border-blue-200',
        border: 'border-blue-200',
        hoverRow: 'hover:bg-blue-50/40',
        hoverCard: 'hover:border-blue-400 hover:shadow-blue-100/50',
        tabActive: 'bg-blue-600 text-white shadow-xs',
        tabHover: 'hover:bg-blue-50 hover:text-blue-700',
        textAccent: 'text-blue-700',
      };
    case '11':
      return {
        lvl: '11',
        badge: 'bg-emerald-600 text-white',
        badgeLight: 'bg-emerald-50 text-emerald-700 border-emerald-200',
        border: 'border-emerald-200',
        hoverRow: 'hover:bg-emerald-50/40',
        hoverCard: 'hover:border-emerald-400 hover:shadow-emerald-100/50',
        tabActive: 'bg-emerald-600 text-white shadow-xs',
        tabHover: 'hover:bg-emerald-50 hover:text-emerald-700',
        textAccent: 'text-emerald-700',
      };
    case '12':
      return {
        lvl: '12',
        badge: 'bg-purple-600 text-white',
        badgeLight: 'bg-purple-50 text-purple-700 border-purple-200',
        border: 'border-purple-200',
        hoverRow: 'hover:bg-purple-50/40',
        hoverCard: 'hover:border-purple-400 hover:shadow-purple-100/50',
        tabActive: 'bg-purple-600 text-white shadow-xs',
        tabHover: 'hover:bg-purple-50 hover:text-purple-700',
        textAccent: 'text-purple-700',
      };
    default:
      return {
        lvl: lvl || '-',
        badge: 'bg-slate-700 text-white',
        badgeLight: 'bg-slate-50 text-slate-700 border-slate-200',
        border: 'border-slate-200',
        hoverRow: 'hover:bg-slate-50',
        hoverCard: 'hover:border-slate-300',
        tabActive: 'bg-slate-700 text-white shadow-xs',
        tabHover: 'hover:bg-slate-100 hover:text-slate-800',
        textAccent: 'text-slate-700',
      };
  }
};
