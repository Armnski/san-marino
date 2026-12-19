import { a11yInitScript } from '@/lib/a11y';

/** Applies stored accessibility prefs to <html> before first paint. */
export function A11yScript() {
  return <script dangerouslySetInnerHTML={{ __html: a11yInitScript }} />;
}
