import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';
import { menu } from '@/data/menu';

export type ItemCarrito = { clave: string; nombre: string; variante?: string; cantidad: number; precio: number | null };

type Base = { clave: string; nombre: string; variante?: string };

type Carrito = {
  items: ItemCarrito[];
  agregar: (item: Base) => void;
  cambiar: (clave: string, delta: number) => void;
  quitar: (clave: string) => void;
  vaciar: () => void;
  cantidad: number;
  total: number | null;
  abierto: boolean;
  abrir: () => void;
  cerrar: () => void;
};

const SinCarrito = createContext<Carrito | null>(null);
const CLAVE = 'bocattopy-carrito';

// El precio se calcula desde el menú vigente, no desde lo guardado.
function precioDe(clave: string): number | null {
  const plato = menu.flatMap((c) => c.platos).find((p) => clave === p.id || clave.startsWith(`${p.id}-`));
  if (!plato) return null;
  if (!plato.pizza) return plato.precio ?? null;
  const resto = clave.slice(plato.id.length);
  const familiar = resto.startsWith('-f');
  const borde = resto.includes('-b');
  const pz = plato.pizza;
  return (familiar ? (borde ? pz.familiarBorde : pz.familiar) : borde ? pz.grandeBorde : pz.grande) ?? null;
}

function leer(): Base[] {
  try {
    const bruto = localStorage.getItem(CLAVE);
    const datos = bruto ? JSON.parse(bruto) : [];
    if (!Array.isArray(datos)) return [];
    return datos.filter((i) => i && typeof i.clave === 'string' && typeof i.cantidad === 'number');
  } catch {
    return [];
  }
}

function escribir(items: Base[]) {
  try {
    localStorage.setItem(CLAVE, JSON.stringify(items));
  } catch {
    // modo privado: el carrito vive solo en la sesión
  }
}

export function ProveedorCarrito({ children }: { children: ReactNode }) {
  const [guardados, setGuardados] = useState<Base[]>(leer);
  const [abierto, setAbierto] = useState(false);

  const agregar = useCallback((item: Base) => {
    setGuardados((prev) => {
      const existente = prev.find((i) => i.clave === item.clave);
      const nuevos = existente
        ? prev.map((i) => (i.clave === item.clave ? { ...i, cantidad: i.cantidad + 1 } : i))
        : [...prev, { ...item, cantidad: 1 }];
      escribir(nuevos);
      return nuevos;
    });
  }, []);

  const cambiar = useCallback((clave: string, delta: number) => {
    setGuardados((prev) => {
      const nuevos = prev
        .map((i) => (i.clave === clave ? { ...i, cantidad: i.cantidad + delta } : i))
        .filter((i) => i.cantidad > 0);
      escribir(nuevos);
      return nuevos;
    });
  }, []);

  const quitar = useCallback((clave: string) => {
    setGuardados((prev) => {
      const nuevos = prev.filter((i) => i.clave !== clave);
      escribir(nuevos);
      return nuevos;
    });
  }, []);

  const vaciar = useCallback(() => {
    setGuardados([]);
    try {
      localStorage.removeItem(CLAVE);
    } catch {
      // ídem
    }
  }, []);

  const abrir = useCallback(() => setAbierto(true), []);
  const cerrar = useCallback(() => setAbierto(false), []);

  const valor = useMemo<Carrito>(() => {
    const items: ItemCarrito[] = guardados.map((i) => ({ ...i, precio: precioDe(i.clave) }));
    const conPrecio = items.every((i) => i.precio != null);
    return {
      items,
      agregar,
      cambiar,
      quitar,
      vaciar,
      cantidad: items.reduce((n, i) => n + i.cantidad, 0),
      total: conPrecio ? items.reduce((n, i) => n + (i.precio ?? 0) * i.cantidad, 0) : null,
      abierto,
      abrir,
      cerrar,
    };
  }, [guardados, agregar, cambiar, quitar, vaciar, abierto, abrir, cerrar]);

  return <SinCarrito.Provider value={valor}>{children}</SinCarrito.Provider>;
}

export function UsarCarrito() {
  const ctx = useContext(SinCarrito);
  if (!ctx) throw new Error('UsarCarrito fuera del proveedor');
  return ctx;
}
