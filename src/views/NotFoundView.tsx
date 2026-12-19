import Link from 'next/link';
import { site } from '@/config/site';

const link = 'text-on-bg-accent inline-flex min-h-11 items-center font-semibold underline underline-offset-4';

export function NotFoundView() {
  return (
    <main id="main" className="bg-bg text-fg font-text mx-auto flex min-h-screen max-w-2xl flex-col justify-center px-4 py-12 text-center text-lg">
      <h1 className="font-display text-4xl font-semibold md:text-5xl">
        Seite nicht gefunden <span lang="en" className="text-muted block text-2xl">Page not found</span>
      </h1>
      <p className="mt-6">Diese Seite gibt es leider nicht. Gehen Sie zurück zur Startseite oder rufen Sie uns an.</p>
      <p lang="en" className="mt-2">Sorry, this page does not exist. Head back home or give us a call.</p>
      <ul className="mt-6 flex flex-wrap justify-center gap-x-8 gap-y-1">
        <li><Link href="/" className={link}>Startseite</Link></li>
        <li><Link href="/en/" lang="en" className={link}>Home (English)</Link></li>
        <li><Link href="/speisekarte/" className={link}>Speisekarte</Link></li>
        <li><Link href="/en/menu/" lang="en" className={link}>Menu (English)</Link></li>
        <li><a href={site.phone.href} className={link}>{site.phone.display}</a></li>
      </ul>
    </main>
  );
}
