export type Sucursal = { id: string; nombre: string; whatsapp: string; direccion: string; maps: string; activa: boolean };

export const sucursales: Sucursal[] = [
  {
    id: 'itaugua',
    nombre: 'Itauguá',
    whatsapp: '595984242953',
    direccion: 'Gral. Marcial Samaniego, Itauguá',
    maps: 'https://www.google.com/maps/search/?api=1&query=Bocattopy+Itaugua+Gral+Marcial+Samaniego',
    activa: true,
  },
  // Cuando abra Itá: completá los datos y poné activa: true.
  // Los botones "Pedir" van a preguntar solos a qué sucursal escribir.
  { id: 'ita', nombre: 'Itá', whatsapp: '', direccion: '', maps: '', activa: false },
];

export const activas = sucursales.filter((s) => s.activa && s.whatsapp);
