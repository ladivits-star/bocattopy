import { useState } from 'react';
import { menu, type Plato } from '@/data/menu';
import Pedir from '@/components/Pedir';
import Nanduti from '@/components/Nanduti';

const gs = (v: number) => `₲ ${v.toLocaleString('es-PY')}`;

function Opcion({ activo, onClick, children }: { activo: boolean; onClick: () => void; children: string }) {
  return (
    <button onClick={onClick} aria-pressed={activo} className={`rounded-full border px-3 py-1.5 text-sm font-semibold ${activo ? 'border-pino bg-pino text-marfil' : 'border-carbon/25 hover:border-pino'}`}>
      {children}
    </button>
  );
}

function Tarjeta({ plato }: { plato: Plato }) {
  const [familiar, setFamiliar] = useState(false);
  const [borde, setBorde] = useState(false);
  const p = plato.pizza;
  const precio = p ? (familiar ? (borde ? p.familiarBorde : p.familiar) : borde ? p.grandeBorde : p.grande) : plato.precio;
  const variante = p ? `, ${familiar ? 'familiar (12 porciones)' : 'grande (8 porciones)'}${borde ? ', con borde relleno' : ''}` : '';
  const mensaje = `¡Hola Bocattopy! Quiero pedir: ${plato.nombre}${variante}. ${precio ? `Precio: ${gs(precio)}.` : '¿Me confirman el precio?'}`;

  return (
    <article className="marco flex flex-col bg-marfil p-5 text-center text-carbon">
      <img
        src={`/fotos/${plato.foto}.jpg`}
        alt={plato.nombre}
        loading="lazy"
        className={p ? 'mx-auto h-40 w-40 rounded-full object-cover shadow-xl ring-4 ring-oro/70' : 'aspect-[4/3] w-full rounded-lg bg-white object-contain'}
      />
      <h4 className="mt-4 font-display text-2xl leading-snug">{plato.nombre}</h4>
      {plato.detalle && <p className="mt-1 text-carbon/75">{plato.detalle}</p>}
      <div className="mt-auto pt-4">
        {p && (
          <div className="mb-4 flex flex-wrap justify-center gap-2">
            <Opcion activo={!familiar} onClick={() => setFamiliar(false)}>8 porciones</Opcion>
            <Opcion activo={familiar} onClick={() => setFamiliar(true)}>12 porciones</Opcion>
            <Opcion activo={borde} onClick={() => setBorde(!borde)}>Borde relleno</Opcion>
          </div>
        )}
        <p className="min-h-9" aria-live="polite">
          {precio ? <span className="font-display text-3xl text-vino">{gs(precio)}</span> : <span className="text-lg font-bold text-vino">Consultá el precio</span>}
          {plato.antes && <s className="ml-2 text-carbon/55">{gs(plato.antes)}</s>}
        </p>
        <Pedir mensaje={mensaje} label={`Pedir ${plato.nombre}`} className="mt-3 block w-full rounded-full bg-vino py-3 font-bold text-marfil hover:bg-vino-oscuro">Pedir</Pedir>
      </div>
    </article>
  );
}

export default function Menu() {
  return (
    <section id="menu" className="scroll-mt-16 bg-pino text-marfil">
      <div className="px-5 pt-16 text-center">
        <Nanduti className="mx-auto w-16" color="#D9AE5F" />
        <h2 className="mt-3 font-display text-5xl">Nuestro menú</h2>
      </div>
      <nav aria-label="Categorías" className="sticky top-16 z-30 mt-6 border-y border-oro/40 bg-pino-oscuro">
        <div className="sin-barra overflow-x-auto">
          <div className="mx-auto flex w-max gap-1 px-4 py-3">
            {menu.map((c) => (
              <a key={c.id} href={`#${c.id}`} className="shrink-0 rounded-full px-4 py-2 font-bold hover:bg-oro hover:text-carbon">{c.nombre}</a>
            ))}
          </div>
        </div>
      </nav>
      <div className="mx-auto max-w-6xl px-5 pb-20">
        {menu.map((c) => (
          <div key={c.id} id={c.id} className="scroll-mt-32 pt-14">
            <h3 className="titulo mb-7 font-script text-5xl text-oro-claro">{c.nombre}</h3>
            {c.id === 'combos' && <p className="-mt-3 mb-7 text-center text-marfil/85">Hamburguesa, papas y gaseosa.</p>}
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {c.platos.map((p) => <Tarjeta key={p.id} plato={p} />)}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
