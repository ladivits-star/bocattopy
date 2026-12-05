import Pedir from '@/components/Pedir';
import { activas } from '@/data/sucursales';
import { SALUDO } from '@/data/whatsapp';
import { Copo } from '@/components/Adornos';

export default function Info() {
  return (
    <section id="info" className="noche scroll-mt-16 px-5 py-16 text-center text-marfil">
      <h2 className="flex items-center justify-center gap-3 font-display text-4xl">
        <Copo className="h-6 w-6 text-oro" />
        Visitanos
        <Copo className="h-6 w-6 text-oro" />
      </h2>
      <p className="mt-3 text-lg">Todos los días de 18:00 a 23:50. La cocina cierra a las 23:30.</p>
      <div className="mx-auto mt-8 flex max-w-3xl flex-wrap justify-center gap-6">
        {activas.map((s) => (
          <div key={s.id} className="marco w-full max-w-sm bg-vino p-7">
            <h3 className="font-display text-2xl text-oro-claro">{s.nombre}</h3>
            <p className="mt-2">{s.direccion}</p>
            <a href={s.maps} target="_blank" rel="noopener noreferrer" className="mt-5 inline-block rounded-full border border-oro px-6 py-3 font-bold hover:bg-marfil/10">Abrir en Google Maps</a>
          </div>
        ))}
      </div>
      <Pedir mensaje={SALUDO} className="mt-8 inline-block rounded-full bg-oro px-8 py-3 text-lg font-bold text-carbon hover:bg-oro-claro">Pedir por WhatsApp</Pedir>
    </section>
  );
}
