import '@/app/globals.css';
import { A11yScript } from '@/components/A11yScript';
import { NotFoundView } from '@/views/NotFoundView';
import { fontClasses } from '@/lib/fonts';

export const metadata = { title: 'Seite nicht gefunden / Page not found – San Marino' };

export default function GlobalNotFound() {
  return (
    <html lang="de" className={fontClasses} data-cuisine="indian" suppressHydrationWarning>
      <head>
        <A11yScript />
      </head>
      <body>
        <NotFoundView />
      </body>
    </html>
  );
}
