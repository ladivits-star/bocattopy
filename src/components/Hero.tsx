import Pedir from '@/components/Pedir';
import Guirnalda from '@/components/Guirnalda';
import { SALUDO } from '@/data/whatsapp';
import { NAVIDAD } from '@/data/temporada';

const adornos = [
  { foto: 'pepperoni', largo: 'h-14', ver: '' },
  { foto: 'margarita', largo: 'h-24', ver: '' },
  { foto: 'choclo', largo: 'h-10', ver: '' },
  { foto: 'mexicana', largo: 'h-20', ver: 'hidden sm:flex' },
  { foto: 'vegetariana', largo: 'h-12', ver: 'hidden sm:flex' },
];

export default function Hero() {
  return (
    <section className="noche relative overflow-hidden text-marfil">
      {NAVIDAD && <Guirnalda />}
      <div className="flex justify-center gap-3 px-3 pt-6 sm:gap-14 sm:pt-8">
        {adornos.map((a, i) => (
          <div key={a.foto} className={`adorno flex flex-col items-center ${a.ver}`} style={{ animationDelay: `${-i * 1.1}s` }}>
            <span className={`w-px bg-oro ${a.largo}`} />
            {NAVIDAD && <span className="h-3 w-5 rounded-t bg-oro" />}
            <img src={`/fotos/${a.foto}.jpg`} alt={`Pizza ${a.foto} de Bocattopy`} className="h-16 w-16 rounded-full border-[3px] border-oro object-cover shadow-[0_12px_30px_rgba(0,0,0,.55)] sm:h-32 sm:w-32" />
          </div>
        ))}
      </div>
      <div className="mx-auto max-w-3xl px-5 pb-12 pt-6 text-center sm:pb-16 sm:pt-10">
        {NAVIDAD && <p className="font-script text-4xl text-oro-claro sm:text-6xl">Feliz Navidad</p>}
        <h1 className="mt-2 font-display text-3xl leading-tight sm:mt-3 sm:text-6xl">Pizzas, lomitos y hamburguesas en Itauguá</h1>
        <p className="mx-auto mt-4 max-w-lg text-base text-marfil/85 sm:text-lg">
          {NAVIDAD ? 'Juntá a los tuyos alrededor de la mesa. ' : ''}Atendemos todos los días de 18:00 a 23:50.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3 text-lg font-bold sm:mt-8">
          <Pedir mensaje={SALUDO} className="rounded-full bg-oro px-8 py-3 text-carbon hover:bg-oro-claro">Pedir por WhatsApp</Pedir>
          <a href="#menu" className="rounded-full border border-oro px-8 py-3 hover:bg-marfil/10">Ver el menú</a>
        </div>
      </div>
      <div className="mx-auto max-w-5xl px-5 pb-12 sm:pb-16">
        <div className="marco grid overflow-hidden bg-vino md:grid-cols-[1.4fr_1fr]">
          <img src="/fotos/kavara.jpg" alt="Kavara chivito" className="h-44 min-h-44 w-full object-cover md:h-full" />
          <div className="self-center p-5 sm:p-7">
            <h2 className="font-display text-3xl">Kavara, para compartir</h2>
            <p className="mt-2 text-marfil/85">Nuestro chivito para 2 a 3 personas.</p>
            <p className="mt-4"><span className="font-display text-4xl text-oro-claro">₲ 40.000</span> <s className="ml-2 text-marfil/60">₲ 45.000</s></p>
            <Pedir mensaje="¡Hola Bocattopy! Quiero pedir un Kavara (Chivito)." className="mt-5 inline-block rounded-full bg-oro px-6 py-3 font-bold text-carbon hover:bg-oro-claro">Pedir el Kavara</Pedir>
          </div>
        </div>
      </div>
    </section>
  );
}
