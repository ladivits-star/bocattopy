import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';

export type ItemCarrito = { clave: string; nombre: string; precio: number | null; variante?: string; cantidad: number };

type Carrito = {
  items: ItemCarrito[];
  agregar: (item: Omit<ItemCarrito, 'cantidad'>) => void;
  cambiar: (clave: string, delta: number) => void;
  quitar: (clave: string) => void;
  vaciar: () => void;
  cantidad: number;
  total: number | null;
};

const SinCarrito = createContext<Carrito | null>(null);
const CLAVE = 'bocattopy-carrito';

function leer(): ItemCarrito[] {
  try {
    const bruto = localStorage.getItem(CLAVE);
    const datos = bruto ? JSON.parse(bruto) : [];
    return Array.isArray(datos) ? datos.filter((i) => i && typeof i.clave === 'string' && typeof i.cantidad === 'number') : [];
  } catch {
    return [];
  }
}

export function ProveedorCarrito({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<ItemCarrito[]>(leer);

  const guardar = useCallback((nuevos: ItemCarrito[]) => {
    setItems(nuevos);
    try {
      localStorage.setItem(CLAVE, JSON.stringify(nuevos));
    } catch { /* modo privado: el carrito vive solo en la sesión */ }
  }, []);

  const agregar = useCallback((item: Omit<ItemCarrito, 'cantidad'>) => {
    setItems((prev) => {
      const existente = prev.find((i) => i.clave === item.clave);
      const nuevos = existente
        ? prev.map((i) => (i.clave === item.clave ? { ...i, cantidad: i.cantidad + 1 } : i))
        : [...prev, { ...item, cantidad: 1 }];
      try { localStorage.setItem(CLAVE, JSON.stringify(nuevos)); } catch { /* ídem */ }
      return nuevos;
    });
  }, []);

  const cambiar = useCallback((clave: string, delta: number) => {
    setItems((prev) => {
      const nuevos = prev
        .map((i) => (i.clave === clave ? { ...i, cantidad: i.cantidad + delta } : i))
        .filter((i) => i.cantidad > 0);
      try { localStorage.setItem(CLAVE, JSON.stringify(nuevos)); } catch { /* ídem */ }
      return nuevos;
    });
  }, []);

  const quitar = useCallback((clave: string) => {
    setItems((prev) => {
      const nuevos = prev.filter((i) => i.clave !== clave);
      try { localStorage.setItem(CLAVE, JSON.stringify(nuevos)); } catch { /* ídem */ }
      return nuevos;
    });
  }, []);

  const vaciar = useCallback(() => {
    setItems([]);
    try { localStorage.removeItem(CLAVE); } catch { /* ídem */ }
  }, []);

  const valor = useMemo<Carrito>(() => {
    const conPrecio = items.some((i) => i.precio != null);
    return {
      items,
      agregar,
      cambiar,
      quitar,
      vaciar,
      cantidad: items.reduce((n, i) => n + i.cantidad, 0),
      total: conPrecio ? items.reduce((n, i) => n + (i.precio ?? 0) * i.cantidad, 0) : null,
    };
  }, [items, agregar, cambiar, quitar, vaciar]);

  return <SinCarrito.Provider value={valor}>{children}</SinCarrito.Provider>;
}

export function usarCarrito() {
  const ctx = useContext(SinCarrito);
  if (!ctx) throw new Error('usarCarrito fuera del proveedor');
  return ctx;
}
