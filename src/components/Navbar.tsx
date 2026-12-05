import Pedir from '@/components/Pedir';
import { SALUDO } from '@/data/whatsapp';

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-oro/50 bg-vino-oscuro text-marfil">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4">
        <a href="#top" className="font-script text-3xl text-oro-claro">Bocattopy</a>
        <div className="flex items-center gap-4 font-semibold">
          <a href="#menu" className="hover:text-oro-claro">Menú</a>
          <a href="#info" className="hidden hover:text-oro-claro min-[360px]:block">Ubicación</a>
          <Pedir mensaje={SALUDO} className="rounded-full bg-oro px-5 py-2 font-bold text-carbon hover:bg-oro-claro">Pedir</Pedir>
        </div>
      </nav>
    </header>
  );
}
