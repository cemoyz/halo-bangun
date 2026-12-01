export type PortfolioCategoryValue =
  | 'DESAIN_ARSITEKTUR'
  | 'PEMBANGUNAN_RENOVASI'
  | 'LEGALITAS_SEREMONIAL'
  | 'KOLASE';

export type ArticleStatusValue = 'DRAFT' | 'PUBLISHED';

export const PORTFOLIO_CATEGORY_OPTIONS: Array<{
  value: PortfolioCategoryValue;
  label: string;
  shortLabel: string;
}> = [
  { value: 'DESAIN_ARSITEKTUR', label: 'Desain Arsitektur', shortLabel: 'Arsitektur' },
  { value: 'PEMBANGUNAN_RENOVASI', label: 'Pembangunan & Renovasi', shortLabel: 'Konstruksi' },
  { value: 'LEGALITAS_SEREMONIAL', label: 'Legalitas & Seremonial', shortLabel: 'Legalitas' },
  { value: 'KOLASE', label: 'Dokumentasi & Kolase', shortLabel: 'Kolase' },
];

export const ARTICLE_CATEGORY_PRESETS = [
  'Teknik Konstruksi',
  'Manajemen Proyek',
  'Legalitas & Perizinan',
  'Manajemen Biaya',
  'Renovasi & Perawatan',
  'Desain Arsitektur',
  'Edukasi Konstruksi',
];

export function getPortfolioCategoryLabel(category?: string | null): string {
  const found = PORTFOLIO_CATEGORY_OPTIONS.find((opt) => opt.value === category);
  return found ? found.label : category || 'Portofolio Proyek';
}

export function slugifyText(input: string): string {
  return String(input || '')
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}
