export const StickerCoffee = () => (
  <svg viewBox="0 0 100 100" width="70" height="70">
    <path d="M20 40h50v25a15 15 0 01-15 15H35a15 15 0 01-15-15V40z" fill="#e8c39e" stroke="#5c3a21" strokeWidth="3"/>
    <path d="M70 45h8a10 10 0 010 20h-8" fill="none" stroke="#5c3a21" strokeWidth="3"/>
    <path d="M30 35c-2-6 4-8 2-14M45 35c-2-6 4-8 2-14M60 35c-2-6 4-8 2-14" fill="none" stroke="#a67c52" strokeWidth="3" strokeLinecap="round"/>
  </svg>
);

export const StickerTerminal = () => (
  <svg viewBox="0 0 100 80" width="80" height="64">
    <rect x="2" y="2" width="96" height="76" rx="8" fill="#1e1e2e" stroke="#333" strokeWidth="2"/>
    <circle cx="15" cy="14" r="3" fill="#ff5f56"/>
    <circle cx="25" cy="14" r="3" fill="#ffbd2e"/>
    <circle cx="35" cy="14" r="3" fill="#27c93f"/>
    <text x="10" y="35" fill="#7ee787" fontSize="10" fontFamily="monospace">$ npm run</text>
    <text x="10" y="48" fill="#7ee787" fontSize="10" fontFamily="monospace">build...</text>
    <rect x="10" y="52" width="8" height="12" fill="#7ee787"/>
  </svg>
);

export const StickerFloppy = () => (
  <svg viewBox="0 0 100 100" width="60" height="60">
    <rect x="10" y="10" width="80" height="80" rx="6" fill="#4a6fa5" stroke="#2c4870" strokeWidth="3"/>
    <rect x="25" y="10" width="35" height="25" fill="#e8eef5" stroke="#2c4870" strokeWidth="2"/>
    <rect x="25" y="55" width="50" height="30" fill="#dbe4f0" stroke="#2c4870" strokeWidth="2"/>
  </svg>
);

export const StickerRocket = () => (
  <svg viewBox="0 0 100 100" width="65" height="65">
    <path d="M50 10 C65 25 65 55 50 75 C35 55 35 25 50 10Z" fill="#f2f2f2" stroke="#333" strokeWidth="3"/>
    <circle cx="50" cy="38" r="8" fill="#4a90d9"/>
    <path d="M50 75 l-12 20 l12 -8 l12 8 Z" fill="#e74c3c"/>
    <path d="M38 55 l-15 10 l10 3 M62 55 l15 10 l-10 3" fill="none" stroke="#e74c3c" strokeWidth="3"/>
  </svg>
);

export const StickerShipped = () => (
  <svg viewBox="0 0 140 90" width="110" height="70">
    <text x="70" y="45" textAnchor="middle" fontFamily="monospace" fontWeight="bold" fontSize="22" fill="#8b1e1e" transform="rotate(-8 70 45)">SHIPPED</text>
    <text x="70" y="68" textAnchor="middle" fontFamily="monospace" fontSize="10" fill="#8b6f3f" transform="rotate(-8 70 68)">100% commits</text>
  </svg>
);
