import { useRef, type ReactNode } from 'react';
import { activas } from '@/data/sucursales';
import { urlWhatsApp } from '@/data/whatsapp';

export default function Pedir({ mensaje, className, children, label }: { mensaje: string; className: string; children: ReactNode; label?: string }) {
  const dialogo = useRef<HTMLDialogElement>(null);
  if (activas.length === 1) {
    return <a href={urlWhatsApp(activas[0].whatsapp, mensaje)} target="_blank" rel="noopener noreferrer" aria-label={label} className={className}>{children}</a>;
  }
  return (
    <>
      <button onClick={() => dialogo.current?.showModal()} aria-label={label} className={className}>{children}</button>
      <dialog ref={dialogo} className="rounded-2xl bg-marfil p-6 text-center text-carbon backdrop:bg-black/70">
        <p className="font-display text-2xl">¿A qué sucursal querés pedir?</p>
        {activas.map((s) => (
          <a key={s.id} href={urlWhatsApp(s.whatsapp, mensaje)} target="_blank" rel="noopener noreferrer" onClick={() => dialogo.current?.close()} className="mt-3 block rounded-full bg-vino px-6 py-3 font-bold text-marfil">{s.nombre}</a>
        ))}
        <button onClick={() => dialogo.current?.close()} className="mt-4 underline">Cerrar</button>
      </dialog>
    </>
  );
}
