import { useState } from 'react';
import { usarCarrito } from '@/data/carrito';
import { activas } from '@/data/sucursales';
import { urlWhatsApp } from '@/data/whatsapp';
import { NAVIDAD } from '@/data/temporada';
import { Gorro } from '@/components/Adornos';

const gs = (v: number) => `₲ ${v.toLocaleString('es-PY')}`;

export default function Carrito() {
  const { items, cambiar, quitar, vaciar, cantidad, total } = usarCarrito();
  const [abierto, setAbierto] = useState(false);

  if (cantidad === 0) return null;

  const lineas = items
    .map((i) => `• ${i.cantidad}x ${i.nombre}${i.variante ?? ''} — ${i.precio != null ? gs(i.precio * i.cantidad) : 'consultar precio'}`)
    .join('\n');
  const resumen = total != null ? `\nTotal: ${gs(total)}` : '\nTotal: consultar precios';
  const mensaje = `¡Hola Bocattopy! Quiero hacer este pedido:\n\n${lineas}${resumen}`;

  return (
    <>
      {!abierto && (
        <button
          onClick={() => setAbierto(true)}
          aria-label={`Abrir tu pedido (${cantidad} productos)`}
          className="fixed bottom-4 left-4 z-40 flex h-14 items-center gap-2 rounded-full bg-vino pl-4 pr-5 font-bold text-marfil shadow-xl transition-transform hover:scale-105 active:scale-95"
        >
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 4h2l2.4 11.2a2 2 0 0 0 2 1.6h7.6a2 2 0 0 0 2-1.6L20.5 8H6" />
            <circle cx="9.5" cy="20" r="1.4" />
            <circle cx="17.5" cy="20" r="1.4" />
          </svg>
          <span className="flex h-6 min-w-6 items-center justify-center rounded-full bg-oro px-1.5 text-sm text-carbon">{cantidad}</span>
          {total != null && <span className="hidden min-[400px]:inline">{gs(total)}</span>}
        </button>
      )}

      {abierto && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm" onClick={() => setAbierto(false)}>
          <div
            role="dialog"
            aria-label="Tu pedido"
            onClick={(e) => e.stopPropagation()}
            className="absolute inset-x-0 bottom-0 flex max-h-[92vh] flex-col rounded-t-3xl bg-marfil text-carbon shadow-2xl sm:inset-y-0 sm:left-auto sm:right-0 sm:m-4 sm:h-auto sm:w-[26rem] sm:max-h-[88vh] sm:rounded-3xl"
          >
            <header className="flex items-center justify-between bg-vino px-4 py-3 text-marfil sm:rounded-t-3xl">
              <h2 className="flex items-center gap-2 font-display text-2xl">
                Tu pedido
                {NAVIDAD && <Gorro className="w-6 -scale-x-100 rotate-[18deg]" />}
              </h2>
              <button onClick={() => setAbierto(false)} aria-label="Cerrar carrito" className="rounded-full p-2 hover:bg-marfil/15">
                <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </header>

            <ul className="flex-1 divide-y divide-carbon/10 overflow-y-auto px-4">
              {items.map((i) => (
                <li key={i.clave} className="flex items-center gap-3 py-3">
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-semibold">{i.nombre}</p>
                    {i.variante && <p className="text-sm text-carbon/65">{i.variante}</p>}
                    <p className="text-sm text-carbon/70">
                      {i.precio != null ? gs(i.precio * i.cantidad) : 'Consultá el precio'}
                      {i.precio != null && i.cantidad > 1 && <span className="ml-1 text-carbon/50">({gs(i.precio)} c/u)</span>}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-1 rounded-full border border-carbon/20">
                    <button onClick={() => cambiar(i.clave, -1)} aria-label={`Quitar un ${i.nombre}`} className="px-2.5 py-1 text-lg font-bold text-vino">−</button>
                    <span className="min-w-5 text-center font-bold">{i.cantidad}</span>
                    <button onClick={() => cambiar(i.clave, 1)} aria-label={`Agregar un ${i.nombre}`} className="px-2.5 py-1 text-lg font-bold text-vino">+</button>
                  </div>
                  <button onClick={() => quitar(i.clave)} aria-label={`Eliminar ${i.nombre} del pedido`} className="shrink-0 p-1 text-carbon/45 hover:text-red-700">
                    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                      <path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13" />
                    </svg>
                  </button>
                </li>
              ))}
            </ul>

            <footer className="border-t border-carbon/10 bg-white/60 px-4 py-4 sm:rounded-b-3xl">
              <p className="flex items-baseline justify-between font-bold">
                <span className="text-lg">Total</span>
                <span className="font-display text-3xl text-vino">{total != null ? gs(total) : <span className="text-xl">Consultá el precio</span>}</span>
              </p>
              {total == null && <p className="mt-1 text-sm text-carbon/65">Hay productos sin precio confirmado: te respondemos el total por WhatsApp.</p>}
              <div className="mt-4 grid gap-2">
                {activas.length > 1
                  ? activas.map((s) => (
                      <a
                        key={s.id}
                        href={urlWhatsApp(s.whatsapp, mensaje)}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => { vaciar(); setAbierto(false); }}
                        className="rounded-full bg-green-600 py-3.5 text-center text-lg font-bold text-white shadow-md transition-colors hover:bg-green-700"
                      >
                        Pedir a {s.nombre}
                      </a>
                    ))
                  : activas.map((s) => (
                      <a
                        key={s.id}
                        href={urlWhatsApp(s.whatsapp, mensaje)}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => { vaciar(); setAbierto(false); }}
                        className="rounded-full bg-green-600 py-4 text-center text-lg font-bold text-white shadow-md transition-colors hover:bg-green-700"
                      >
                        Pedir por WhatsApp
                      </a>
                    ))}
              </div>
              <button onClick={() => vaciar()} className="mt-3 w-full rounded-full border border-carbon/25 py-2.5 font-semibold hover:bg-carbon/5">
                Vaciar pedido
              </button>
            </footer>
          </div>
        </div>
      )}
    </>
  );
}
