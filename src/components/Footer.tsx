import { NAVIDAD } from '@/data/temporada';
import Nanduti from '@/components/Nanduti';
import { Copo } from '@/components/Adornos';

const tam = 'h-5 w-5';

const redes = [
  {
    nombre: 'Instagram',
    href: 'https://www.instagram.com/bocattopy/',
    svg: (
      <svg viewBox="0 0 24 24" className={tam} fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
        <circle cx="12" cy="12" r="4.5" />
        <circle cx="17.4" cy="6.6" r="1.3" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    nombre: 'Facebook',
    href: 'https://www.facebook.com/p/bocattopy-61574510497055/',
    svg: (
      <svg viewBox="0 0 24 24" className={tam} fill="currentColor">
        <path d="M13.5 21.5v-7.2h2.6l.4-3h-3V9.3c0-.9.3-1.5 1.6-1.5h1.5V5.1c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1v2.2H7.6v3h2.6v7.2z" />
      </svg>
    ),
  },
  {
    nombre: 'TikTok',
    href: 'https://www.tiktok.com/@bocattopy',
    svg: (
      <svg viewBox="0 0 24 24" className={tam} fill="currentColor">
        <path d="M12.53.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
      </svg>
    ),
  },
];

export default function Footer() {
  return (
    <footer className="bg-vino-oscuro px-5 pb-24 pt-10 text-center text-marfil">
      <Nanduti className="mx-auto w-14" color="#D9AE5F" />
      <p className="mt-3 font-script text-4xl text-oro-claro">Bocattopy</p>
      <p className="mt-1 flex items-center justify-center gap-2">
        {NAVIDAD && <Copo className="h-4 w-4 text-oro" />}
        {NAVIDAD ? '¡Feliz Navidad y próspero Año Nuevo!' : 'Pizzería y lomitería en Itauguá'}
        {NAVIDAD && <Copo className="h-4 w-4 text-oro" />}
      </p>
      <p className="mt-4 flex justify-center gap-3">
        {redes.map((r) => (
          <a
            key={r.nombre}
            href={r.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={r.nombre}
            title={r.nombre}
            className="rounded-full border border-oro/60 p-2.5 text-oro-claro transition-colors hover:bg-oro hover:text-carbon"
          >
            {r.svg}
          </a>
        ))}
      </p>
      <p className="mt-6 text-sm text-marfil/70">
        Sitio web diseñado por{' '}
        <a href="https://wa.me/595983092168?text=Hola%20Enzo%2C%20vi%20el%20sitio%20de%20Bocattopy%20y%20me%20interesa" target="_blank" rel="noopener noreferrer" className="underline">Enzo Barúa</a>
      </p>
    </footer>
  );
}
