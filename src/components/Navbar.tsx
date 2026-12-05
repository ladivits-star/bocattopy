import Pedir from '@/components/Pedir';
import { Gorro } from '@/components/Adornos';
import { UsarCarrito } from '@/data/carrito';
import { NAVIDAD } from '@/data/temporada';

const tam = 'h-[22px] w-[22px]';
const enlace = 'rounded-full p-2 hover:bg-marfil/10 hover:text-oro-claro';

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

export default function Navbar() {
  const { cantidad, abrir } = UsarCarrito();

  return (
    <header className="sticky top-0 z-40 border-b border-oro/50 bg-vino-oscuro text-marfil">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-1 px-2 min-[400px]:gap-3 min-[400px]:px-4">
        <a href="#top" className="relative shrink-0 font-script text-2xl text-oro-claro min-[400px]:text-3xl">
          Bocattopy
          {NAVIDAD && <Gorro className="absolute -right-7 -top-4 w-8 rotate-12" />}
        </a>
        <div className="flex items-center gap-0 min-[400px]:gap-1 sm:gap-2">
          <a href="#menu" aria-label="Ver el menú" title="Menú" className={enlace}>
            <svg viewBox="0 0 24 24" className={tam} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 7c-2-1.6-4.7-2.2-8-2.2v13.4c3.3 0 6 .6 8 2.2 2-1.6 4.7-2.2 8-2.2V4.8c-3.3 0-6 .6-8 2.2z" />
              <path d="M12 7v13.4" />
            </svg>
          </a>
          <a href="#info" aria-label="Ubicación" title="Ubicación" className={`${enlace} hidden min-[360px]:block`}>
            <svg viewBox="0 0 24 24" className={tam} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M12 21s-7-5.6-7-11a7 7 0 1 1 14 0c0 5.4-7 11-7 11z" />
              <circle cx="12" cy="10" r="2.6" />
            </svg>
          </a>
          {redes.map((r) => (
            <a key={r.nombre} href={r.href} target="_blank" rel="noopener noreferrer" aria-label={r.nombre} title={r.nombre} className={enlace}>
              {r.svg}
            </a>
          ))}
          <Pedir
            mensaje={cantidad > 0 ? '' : SALUDO}
            usarCarrito={cantidad > 0}
            alAbrirCarrito={abrir}
            className="ml-0.5 flex shrink-0 items-center gap-2 rounded-full bg-oro px-2.5 py-2 font-bold text-carbon hover:bg-oro-claro min-[400px]:px-4 sm:px-5"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 4h2l2.4 11.2a2 2 0 0 0 2 1.6h7.6a2 2 0 0 0 2-1.6L20.5 8H6" />
              <circle cx="9.5" cy="20" r="1.4" />
              <circle cx="17.5" cy="20" r="1.4" />
            </svg>
            {cantidad > 0 ? (
              <span className="flex h-6 min-w-6 items-center justify-center rounded-full bg-carbon px-1.5 text-sm text-marfil">{cantidad}</span>
            ) : (
              <span className="hidden min-[400px]:inline">Pedir</span>
            )}
          </Pedir>
        </div>
      </nav>
    </header>
  );
}
