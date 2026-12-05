// Guirnalda de pino con luces, dibujada en SVG.
const ANCHO = 600;
const curva = (x: number) => 16 + Math.sin(((x % 200) / 200) * Math.PI) * 26;
const verdes = ['#2F6B45', '#1F5235', '#3F7F52'];
const luces = ['#FFD777', '#E8463A', '#FFF3D1', '#6FBF73'];

export default function Guirnalda() {
  return (
    <svg width="100%" height="80" aria-hidden="true" className="pointer-events-none absolute left-0 top-0">
      <defs>
        <pattern id="guirnalda" width={ANCHO} height="80" patternUnits="userSpaceOnUse">
          {Array.from({ length: 121 }, (_, i) => i * 5).map((x, i) => (
            <g key={x} transform={`translate(${x} ${curva(x)})`} stroke={verdes[i % 3]} strokeWidth="1.6" strokeLinecap="round">
              {[25, 55, 90, 125, 155].map((a) => (
                <path key={a} d="M0 0 L15 0" transform={`rotate(${a + ((i * 37) % 30) - 15})`} />
              ))}
              <path d="M0 0 L10 -8 M0 0 L-9 -9" />
            </g>
          ))}
          {Array.from({ length: 12 }, (_, i) => 25 + i * 50).map((x, i) => (
            <g key={x}>
              <circle cx={x} cy={curva(x) + 9} r="9" fill={luces[i % 4]} opacity=".22" className="luz" style={{ animationDelay: `${(i % 4) * 0.7}s` }} />
              <circle cx={x} cy={curva(x) + 9} r="3.6" fill={luces[i % 4]} />
            </g>
          ))}
        </pattern>
      </defs>
      <rect width="100%" height="80" fill="url(#guirnalda)" />
    </svg>
  );
}
