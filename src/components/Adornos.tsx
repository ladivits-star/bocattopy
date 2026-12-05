// Adornitos navideños chicos, dibujados en SVG.
export function Gorro({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 60" className={className} aria-hidden="true">
      <path d="M13 46 C15 24 26 8 38 7 C50 6 54 20 50 32 C47 41 45 46 45 46 Z" fill="#B3242F" />
      <rect x="9" y="43" width="40" height="11" rx="5.5" fill="#FBF5EA" />
      <circle cx="39" cy="8" r="7" fill="#FBF5EA" />
    </svg>
  );
}

export function Copo({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
      <path d="M12 2v20M4 7l16 10M4 17L20 7" />
      <path d="M12 5.5l-2-2M12 5.5l2-2M12 18.5l-2 2M12 18.5l2 2" />
    </svg>
  );
}
