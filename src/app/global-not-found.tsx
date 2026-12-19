import Link from 'next/link';
import '@/app/globals.css';
import { fontClasses } from '@/lib/fonts';

export const metadata = { title: '404 – San Marino' };

export default function GlobalNotFound() {
  return (
    <html lang="de" className={fontClasses}>
      <body>
        <h1>404</h1>
        <p><Link href="/">San Marino</Link></p>
      </body>
    </html>
  );
}
