import Link from 'next/link';
import '@/app/globals.css';
import { A11yScript } from '@/components/A11yScript';
import { fontClasses } from '@/lib/fonts';

export const metadata = { title: '404 – San Marino' };

export default function GlobalNotFound() {
  return (
    <html lang="de" className={fontClasses} data-cuisine="indian" suppressHydrationWarning>
      <head>
        <A11yScript />
      </head>
      <body>
        <h1>404</h1>
        <p><Link href="/">San Marino</Link></p>
      </body>
    </html>
  );
}
