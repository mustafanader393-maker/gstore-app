import { Language, LocalizedText } from '../types';

export function tText(text: LocalizedText, lang: Language): string {
  return text[lang] || text.en || text.ar;
}

export function formatEgp(amount: number, lang: Language): string {
  const formatted = new Intl.NumberFormat(lang === 'ar' ? 'ar-EG' : 'en-EG', {
    maximumFractionDigits: 0,
  }).format(Math.round(amount));

  return lang === 'ar' ? `${formatted} ج.م` : `EGP ${formatted}`;
}

export function formatNumber(num: number, lang: Language): string {
  return new Intl.NumberFormat(lang === 'ar' ? 'ar-EG' : 'en-US').format(num);
}

export function normalizePhone(raw: string): string {
  return raw.replace(/[\s\-()]/g, '');
}

export function validateEgyptPhone(countryCode: string, phone: string): boolean {
  const clean = normalizePhone(phone);
  if (countryCode === '+20') {
    // Accepts 01012345678 (11 digits) or 1012345678 (10 digits)
    return /^(0?1[0125][0-9]{8})$/.test(clean);
  }
  return /^[0-9]{7,15}$/.test(clean);
}

export function formatDateShort(isoString: string, lang: Language): string {
  const date = new Date(isoString);
  return new Intl.DateTimeFormat(lang === 'ar' ? 'ar-EG' : 'en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(date);
}
