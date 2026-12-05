import { NAVIDAD } from '@/data/temporada';
import Nanduti from '@/components/Nanduti';

export default function Footer() {
  return (
    <footer className="bg-vino-oscuro px-5 pb-24 pt-10 text-center text-marfil">
      <Nanduti className="mx-auto w-14" color="#D9AE5F" />
      <p className="mt-3 font-script text-4xl text-oro-claro">Bocattopy</p>
      <p className="mt-1">{NAVIDAD ? '¡Feliz Navidad y próspero Año Nuevo!' : 'Pizzería y lomitería en Itauguá'}</p>
      <p className="mt-3 flex justify-center gap-5 font-semibold">
        <a href="https://www.instagram.com/bocattopy/" target="_blank" rel="noopener noreferrer" className="underline">Instagram</a>
        <a href="https://www.facebook.com/p/bocattopy-61574510497055/" target="_blank" rel="noopener noreferrer" className="underline">Facebook</a>
      </p>
      <p className="mt-6 text-sm text-marfil/70">
        Sitio web diseñado por{' '}
        <a href="https://wa.me/595983092168?text=Hola%20Enzo%2C%20vi%20el%20sitio%20de%20Bocattopy%20y%20me%20interesa" target="_blank" rel="noopener noreferrer" className="underline">Enzo Barúa</a>
      </p>
    </footer>
  );
}
