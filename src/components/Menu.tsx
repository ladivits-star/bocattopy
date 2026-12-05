import { useState } from 'react';
import { menu, type Plato } from '@/data/menu';
import Pedir from '@/components/Pedir';
import Nanduti from '@/components/Nanduti';
import { Copo } from '@/components/Adornos';
import { usarCarrito } from '@/data/carrito';

const gs = (v: number) => `₲ ${v.toLocaleString('es-PY')}`;

// Cuántas tarjetas se ven antes de pulsar "Ver más".
const INICIO = 6;

function Opcion({ activo, onClick, children }: { activo: boolean; onClick: () => void; children: string }) {
  return (
    <button onClick={onClick} aria-pressed={activo} className={`rounded-full border px-3 py-1.5 text-sm font-semibold transition-colors ${activo ? 'border-pino bg-pino text-marfil' : 'border-carbon/25 hover:border-pino hover:bg-pino/5'}`}>
      {children}
    </button>
  );
}

function IconoCarrito() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 4h2l2.4 11.2a2 2 0 0 0 2 1.6h7.6a2 2 0 0 0 2-1.6L20.5 8H6" />
      <circle cx="9.5" cy="20" r="1.4" />
      <circle cx="17.5" cy="20" r="1.4" />
    </svg>
  );
}

function Tarjeta({ plato }: { plato: Plato }) {
  const [familiar, setFamiliar] = useState(false);
  const [borde, setBorde] = useState(false);
  const [agregado, setAgregado] = useState(false);
  const { agregar } = usarCarrito();
  const p = plato.pizza;
  const precio = p ? (familiar ? (borde ? p.familiarBorde : p.familiar) : borde ? p.grandeBorde : p.grande) : plato.precio;
  const variante = p ? `${familiar ? 'Familiar (12 porc.)' : 'Grande (8 porc.)'}${borde ? ', borde relleno' : ''}` : undefined;
  const mensaje = `¡Hola Bocattopy! Quiero pedir: ${plato.nombre}${p ? `, ${familiar ? 'familiar (12 porciones)' : 'grande (8 porciones)'}${borde ? ', con borde relleno' : ''}` : ''}. ${precio ? `Precio: ${gs(precio)}.` : '¿Me confirman el precio?'}`;
  const clave = plato.id + (p ? (familiar ? '-f' : '-g') + (borde ? '-b' : '') : '');

  const alCarrito = () => {
    agregar({ clave, nombre: plato.nombre, precio: precio ?? null, variante });
    setAgregado(true);
    setTimeout(() => setAgregado(false), 1200);
  };

  return (
    <article className="marco flex flex-col bg-marfil p-4 text-center text-carbon transition-transform duration-300 hover:-translate-y-1 hover:shadow-2xl sm:p-5">
      <img
        src={`/fotos/${plato.foto}.jpg`}
        alt={plato.nombre}
        loading="lazy"
        className={`transition-transform duration-500 ${p ? 'mx-auto h-28 w-28 rounded-full object-cover shadow-xl ring-4 ring-oro/70 hover:scale-105 sm:h-40 sm:w-40' : 'aspect-[4/3] w-full rounded-lg bg-white object-contain'}`}
      />
      <h4 className="mt-3 font-display text-xl leading-snug sm:text-2xl">{plato.nombre}</h4>
      {plato.detalle && <p className="mt-1 text-sm leading-relaxed text-carbon/70">{plato.detalle}</p>}
      <div className="mt-auto pt-3">
        {p && (
          <div className="mb-3 flex flex-wrap justify-center gap-2">
            <Opcion activo={!familiar} onClick={() => setFamiliar(false)}>8 porciones</Opcion>
            <Opcion activo={familiar} onClick={() => setFamiliar(true)}>12 porciones</Opcion>
            <Opcion activo={borde} onClick={() => setBorde(!borde)}>Borde relleno</Opcion>
          </div>
        )}
        <p className="min-h-8" aria-live="polite">
          {precio ? <span className="font-display text-2xl text-vino sm:text-3xl">{gs(precio)}</span> : <span className="text-lg font-bold text-vino">Consultá el precio</span>}
          {plato.antes && <s className="ml-2 text-carbon/55">{gs(plato.antes)}</s>}
        </p>
        <div className="mt-2 grid grid-cols-2 gap-2 min-[420px]:flex min-[420px]:gap-2">
          <button
            onClick={alCarrito}
            className={`flex items-center justify-center gap-1.5 rounded-full py-2.5 font-bold text-marfil shadow-md transition-colors ${agregado ? 'bg-green-700' : 'bg-vino hover:bg-vino-oscuro'}`}
          >
            <IconoCarrito />
            {agregado ? '¡Listo!' : 'Agregar'}
          </button>
          <Pedir mensaje={mensaje} label={`Pedir ${plato.nombre}`} className="rounded-full bg-oro px-4 py-2.5 font-bold text-carbon shadow-md transition-colors hover:bg-oro-claro">Pedir</Pedir>
        </div>
      </div>
    </article>
  );
}

function Categoria({ id, nombre, platos }: { id: string; nombre: string; platos: Plato[] }) {
  const [todo, setTodo] = useState(false);
  const mostrarMas = platos.length > INICIO;
  const visibles = mostrarMas && !todo ? platos.slice(0, INICIO) : platos;

  return (
    <div key={id} id={id} className="scroll-mt-32 pt-10 sm:pt-14">
      <h3 className="titulo mb-5 font-script text-4xl text-oro-claro sm:mb-7 sm:text-5xl">{nombre}</h3>
      {id === 'combos' && <p className="-mt-2 mb-5 text-center text-marfil/85 sm:mb-7">Hamburguesa, papas y gaseosa.</p>}
      <div className="grid gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visibles.map((p) => <Tarjeta key={p.id} plato={p} />)}
      </div>
      {mostrarMas && (
        <div className="mt-6 text-center">
          <button
            onClick={() => setTodo(!todo)}
            className="rounded-full border border-oro px-8 py-3 font-bold text-oro-claro transition-colors hover:bg-oro hover:text-carbon"
          >
            {todo ? 'Ver menos' : `Ver más (${platos.length - INICIO})`}
          </button>
        </div>
      )}
    </div>
  );
}

export default function Menu() {
  return (
    <section id="menu" className="scroll-mt-16 bg-pino text-marfil">
      <div className="px-5 pt-10 text-center sm:pt-16">
        <Nanduti className="mx-auto w-14 sm:w-16" color="#D9AE5F" />
        <h2 className="mt-2 font-display text-4xl sm:text-5xl">Nuestro menú</h2>
        <p className="mt-2 flex items-center justify-center gap-2 text-marfil/80">
          <Copo className="h-4 w-4 text-oro" />
          Edición Navidad
          <Copo className="h-4 w-4 text-oro" />
        </p>
      </div>
      <nav aria-label="Categorías" className="sticky top-16 z-30 mt-4 border-y border-oro/40 bg-pino-oscuro sm:mt-6">
        <div className="sin-barra overflow-x-auto">
          <div className="mx-auto flex w-max gap-1 px-4 py-2.5 sm:py-3">
            {menu.map((c) => (
              <a key={c.id} href={`#${c.id}`} className="shrink-0 rounded-full px-4 py-2 text-sm font-bold transition-colors hover:bg-oro hover:text-carbon sm:text-base">{c.nombre}</a>
            ))}
          </div>
        </div>
      </nav>
      <div className="mx-auto max-w-6xl px-4 pb-24 sm:px-5 sm:pb-20">
        {menu.map((c) => <Categoria key={c.id} id={c.id} nombre={c.nombre} platos={c.platos} />)}
      </div>
    </section>
  );
}
