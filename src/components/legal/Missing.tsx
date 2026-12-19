import type { Locale } from '@/i18n/locale';

/** Renders the value, or a visibly marked placeholder if it is still empty. */
export function Fill({ value, label, locale }: { value: string; label: string; locale: Locale }) {
  if (value.trim()) return <>{value}</>;
  const text = locale === 'de' ? `[${label} – bitte ergänzen]` : `[${label} – please add]`;
  return <span className="legal-missing">{text}</span>;
}
