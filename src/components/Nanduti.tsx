// Adorno inspirado en el ñandutí, el encaje típico de Itauguá.
export default function Nanduti({ className = '', color = 'currentColor' }: { className?: string; color?: string }) {
  const rayos = Array.from({ length: 24 }, (_, i) => i * 15);
  return (
    <svg viewBox="-50 -50 100 100" className={className} fill="none" stroke={color} strokeWidth="1.4" aria-hidden="true">
      {rayos.map((a) => (
        <g key={a} transform={`rotate(${a})`}>
          <path d="M0 -7 L0 -42" />
          <path d="M0 -42 Q6.5 -52 11 -40.5" />
          <path d="M0 -22 Q4.5 -34 7.5 -28" />
        </g>
      ))}
      <circle r="7" />
      <circle r="18" strokeDasharray="2.5 2" />
      <circle r="35" />
    </svg>
  );
}
