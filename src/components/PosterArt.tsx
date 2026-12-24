import type { ReactNode } from 'react';
import type { TitleItem } from '../data/catalog';

interface PosterArtProps {
  item: TitleItem;
  className?: string;
  showTitle?: boolean;
  showChrome?: boolean;
  priority?: boolean;
}

function renderArtworkScene(item: TitleItem): ReactNode {
  const { artwork, accentHex, bgFrom, bgTo } = item;

  switch (artwork) {
    case 'emerald-arch':
      return (
        <svg viewBox="0 0 240 360" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id={`bg-${item.id}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#14381c" />
              <stop offset="48%" stopColor="#09210e" />
              <stop offset="100%" stopColor="#020b03" />
            </linearGradient>
            <radialGradient id={`glow-${item.id}`} cx="50%" cy="30%" r="52%">
              <stop offset="0%" stopColor={accentHex} stopOpacity="0.62" />
              <stop offset="45%" stopColor="#2da83f" stopOpacity="0.24" />
              <stop offset="100%" stopColor="#000" stopOpacity="0" />
            </radialGradient>
            <linearGradient id={`cloak-${item.id}`} x1="0" y1="0" x2="1" y2="0.6">
              <stop offset="0%" stopColor="#051307" />
              <stop offset="55%" stopColor="#010502" />
              <stop offset="100%" stopColor="#0c2b12" />
            </linearGradient>
          </defs>
          <rect width="240" height="360" fill={`url(#bg-${item.id})`} />
          <rect width="240" height="360" fill={`url(#glow-${item.id})`} />
          {/* Architectural vertical monolith ribs */}
          {Array.from({ length: 9 }).map((_, i) => (
            <line
              key={i}
              x1={16 + i * 26}
              y1="0"
              x2={16 + i * 26}
              y2="360"
              stroke={accentHex}
              strokeOpacity={i === 4 ? 0.34 : 0.14}
              strokeWidth={i === 4 ? 1.5 : 1}
            />
          ))}
          {/* Nested cathedral arches */}
          <path d="M28 360V128C28 54 74 18 120 10C166 18 212 54 212 128V360" fill="none" stroke={accentHex} strokeOpacity="0.48" strokeWidth="1.6" />
          <path d="M54 360V142C54 84 86 48 120 38C154 48 186 84 186 142V360" fill="none" stroke={accentHex} strokeOpacity="0.32" strokeWidth="1.2" />
          <path d="M82 360V156C82 112 100 84 120 76C140 84 158 112 158 156V360" fill="none" stroke={accentHex} strokeOpacity="0.22" strokeWidth="1" />
          {/* Dramatic diagonal light shafts */}
          <polygon points="120,0 165,0 65,360 22,360" fill={accentHex} fillOpacity="0.06" />
          <polygon points="90,0 120,0 218,360 176,360" fill={accentHex} fillOpacity="0.05" />
          {/* Refined angular cloaked silhouette + rim highlight */}
          <path d="M120 88L142 122L136 148L178 216L194 360H46L62 216L104 148L98 122Z" fill={`url(#cloak-${item.id})`} />
          <path d="M120 88L142 122L136 148L178 216" fill="none" stroke={accentHex} strokeOpacity="0.7" strokeWidth="1.4" />
          <path d="M120 88L98 122L104 148L62 216" fill="none" stroke={accentHex} strokeOpacity="0.32" strokeWidth="1" />
          {/* Subtle visor ember */}
          <line x1="112" y1="126" x2="128" y2="126" stroke="#fd3e00" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="120" cy="126" r="10" fill="#fd3e00" fillOpacity="0.18" />
        </svg>
      );

    case 'desert-dunes':
      return (
        <svg viewBox="0 0 240 360" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id={`bg-${item.id}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fdf6e3" />
              <stop offset="56%" stopColor="#f3d8a3" />
              <stop offset="78%" stopColor="#d18b37" />
              <stop offset="100%" stopColor="#3d1e07" />
            </linearGradient>
            <radialGradient id={`sun-${item.id}`} cx="50%" cy="68%" r="36%">
              <stop offset="0%" stopColor="#fffdf4" />
              <stop offset="55%" stopColor="#ffdc88" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#d18b37" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="240" height="360" fill={`url(#bg-${item.id})`} />
          <circle cx="120" cy="242" r="78" fill={`url(#sun-${item.id})`} />
          {/* Minimal typographic celestial arcs */}
          <g fill="none" stroke="#6b4417" strokeWidth="1.8" strokeOpacity="0.72">
            <path d="M112 46H128C134 46 134 58 128 58H112" />
            <path d="M112 88V100C112 106 128 106 128 100V88" />
            <path d="M112 146V134C112 128 128 128 128 134V146" />
            <line x1="112" y1="184" x2="128" y2="184" />
            <path d="M128 178H118C110 178 110 190 118 190H128" />
          </g>
          {/* Horizon ridge & twin silhouettes */}
          <path d="M0 282Q75 256 128 274T240 264V360H0Z" fill="#2c1506" />
          <path d="M0 302Q95 282 175 298T240 290V360H0Z" fill="#180a02" />
          {/* Left traveler */}
          <path d="M56 268L68 214L75 214L81 268Z" fill="#1e0e04" />
          <path d="M68 228L34 252L48 258L68 242Z" fill="#1e0e04" />
          {/* Right traveler */}
          <path d="M168 267L174 222L181 222L188 267Z" fill="#1e0e04" />
          <path d="M180 232L214 238L192 246Z" fill="#1e0e04" />
        </svg>
      );

    case 'eclipse-monolith':
      return (
        <svg viewBox="0 0 240 360" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id={`bg-${item.id}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1c0502" />
              <stop offset="48%" stopColor="#8c1c03" />
              <stop offset="72%" stopColor="#fd3e00" />
              <stop offset="100%" stopColor="#120302" />
            </linearGradient>
            <radialGradient id={`halo-${item.id}`} cx="50%" cy="46%" r="36%">
              <stop offset="0%" stopColor="#ffd2a6" stopOpacity="0.9" />
              <stop offset="50%" stopColor="#fd3e00" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#1c0502" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="240" height="360" fill={`url(#bg-${item.id})`} />
          <circle cx="120" cy="166" r="96" fill={`url(#halo-${item.id})`} />
          {/* Precision eclipse disc */}
          <circle cx="120" cy="166" r="56" fill="#0d0302" stroke="#ffd2a6" strokeOpacity="0.65" strokeWidth="1.4" />
          <circle cx="120" cy="166" r="78" fill="none" stroke="#fff" strokeOpacity="0.14" strokeWidth="1" />
          {/* Perspective brutalist skyline silhouettes */}
          <path d="M0 242L36 226L36 360H0Z" fill="#0d0202" />
          <path d="M42 262L74 238L74 360H42Z" fill="#170403" />
          <path d="M168 232L198 250V360H168Z" fill="#170403" />
          <path d="M204 214L240 232V360H204Z" fill="#0d0202" />
          <rect x="0" y="286" width="240" height="74" fill="#070101" />
          <line x1="0" y1="286" x2="240" y2="286" stroke="#fd3e00" strokeOpacity="0.7" strokeWidth="1.2" />
          {/* Suspended rail arc */}
          <path d="M-10 250Q120 198 250 250" fill="none" stroke="#ffd2a6" strokeOpacity="0.35" strokeWidth="1.2" />
        </svg>
      );

    case 'crimson-still':
      return (
        <svg viewBox="0 0 240 360" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id={`wall-${item.id}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#a60f0f" />
              <stop offset="68%" stopColor="#e01e14" />
              <stop offset="100%" stopColor="#690808" />
            </linearGradient>
          </defs>
          <rect width="240" height="360" fill="#101213" />
          <rect width="240" height="236" fill={`url(#wall-${item.id})`} />
          {/* Crisp architectural doorway & shadow */}
          <rect x="78" y="38" width="84" height="198" fill="#140404" />
          <polygon points="78,236 162,236 226,360 14,360" fill="#210606" fillOpacity="0.65" />
          <polygon points="104,38 144,38 144,236 104,236" fill="#ff3b24" fillOpacity="0.88" />
          {/* Minimal silhouette standing in doorway */}
          <circle cx="124" cy="144" r="10" fill="#090303" />
          <path d="M110 158H138L142 236H106Z" fill="#090303" />
          <line x1="0" y1="236" x2="240" y2="236" stroke="#f5f1ed" strokeOpacity="0.24" strokeWidth="1" />
        </svg>
      );

    case 'apex-streak':
      return (
        <svg viewBox="0 0 240 360" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id={`bg-${item.id}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#1b2226" />
              <stop offset="52%" stopColor="#0f1417" />
              <stop offset="100%" stopColor="#050809" />
            </linearGradient>
          </defs>
          <rect width="240" height="360" fill={`url(#bg-${item.id})`} />
          {/* Speed lines */}
          <path d="M-20 82L152 46L164 60L-20 100Z" fill="#ffffff" fillOpacity="0.09" />
          <path d="M-20 118L192 66L200 78L-20 132Z" fill={accentHex} fillOpacity="0.85" />
          <path d="M-20 144L175 96L182 104L-20 154Z" fill="#ffffff" fillOpacity="0.22" />
          {/* Bold geometric 1 / aero fin */}
          <path d="M126 30H156V266H122V66L92 84L78 58Z" fill="#f2f4f5" fillOpacity="0.92" />
          <rect x="0" y="254" width="240" height="106" fill="#06090b" />
          <line x1="0" y1="254" x2="240" y2="254" stroke={accentHex} strokeWidth="2.5" />
          <circle cx="120" cy="212" r="24" fill="#0b0f12" stroke="#dce3e6" strokeWidth="2" />
          <rect x="103" y="204" width="34" height="10" rx="5" fill={accentHex} />
        </svg>
      );

    case 'noir-silhouette':
      return (
        <svg viewBox="0 0 240 360" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id={`bg-${item.id}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1c2f47" />
              <stop offset="48%" stopColor="#352b47" />
              <stop offset="100%" stopColor="#090c14" />
            </linearGradient>
          </defs>
          <rect width="240" height="360" fill={`url(#bg-${item.id})`} />
          <circle cx="72" cy="96" r="68" fill="#ffe1b0" fillOpacity="0.2" />
          <circle cx="72" cy="96" r="42" fill="#f5b041" fillOpacity="0.72" />
          {/* Art deco skyline */}
          <rect x="16" y="182" width="28" height="178" fill="#0b111c" />
          <rect x="50" y="156" width="34" height="204" fill="#101829" />
          <rect x="92" y="198" width="22" height="162" fill="#0b111c" />
          <rect x="164" y="142" width="44" height="218" fill="#0f1728" />
          <rect x="128" y="172" width="28" height="188" fill="#0c1220" />
          {/* Trenchcoat figure + fedora */}
          <path d="M126 128L164 132L156 142H134Z" fill="#070a0f" />
          <ellipse cx="145" cy="144" rx="22" ry="4" fill="#070a0f" />
          <path d="M124 166L166 166L182 320H112Z" fill="#09131e" />
          <path d="M138 166L152 166L145 204Z" fill={accentHex} fillOpacity="0.75" />
          {/* Glowing window grid */}
          {[198, 218, 238].map((y) => (
            <rect key={y} x="62" y={y} width="10" height="6" fill="#f5b041" fillOpacity="0.55" />
          ))}
        </svg>
      );

    case 'alpine-beacon':
      return (
        <svg viewBox="0 0 240 360" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id={`bg-${item.id}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#12283a" />
              <stop offset="45%" stopColor="#3b5e73" />
              <stop offset="100%" stopColor="#050b12" />
            </linearGradient>
            <radialGradient id={`mist-${item.id}`} cx="50%" cy="54%" r="36%">
              <stop offset="0%" stopColor="#d9f4ff" stopOpacity="0.88" />
              <stop offset="60%" stopColor="#63d2ff" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#050b12" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="240" height="360" fill={`url(#bg-${item.id})`} />
          <rect width="240" height="360" fill={`url(#mist-${item.id})`} />
          <path d="M0 124L72 174L92 246L106 360H0Z" fill="#09141f" />
          <path d="M240 116L164 176L148 242L134 360H240Z" fill="#09141f" />
          <circle cx="72" cy="176" r="3" fill={accentHex} />
          <circle cx="164" cy="178" r="3" fill="#ff9f5a" />
          <line x1="72" y1="176" x2="164" y2="178" stroke="#ffffff" strokeOpacity="0.28" strokeDasharray="4 4" />
        </svg>
      );

    case 'glass-spires':
      return (
        <svg viewBox="0 0 240 360" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <rect width="240" height="360" fill={bgFrom} />
          {/* Twin vertical monolith bars */}
          <rect x="34" y="42" width="44" height="250" fill="#0e223d" stroke={accentHex} strokeOpacity="0.35" />
          <rect x="98" y="24" width="44" height="288" fill="#133054" stroke={accentHex} strokeOpacity="0.55" />
          <rect x="162" y="64" width="44" height="228" fill="#0e223d" stroke={accentHex} strokeOpacity="0.35" />
          {/* Dual minimalist figures */}
          <rect x="68" y="168" width="32" height="154" rx="8" fill="#04080e" />
          <circle cx="84" cy="148" r="14" fill="#04080e" />
          <rect x="138" y="168" width="32" height="154" rx="8" fill="#04080e" />
          <circle cx="154" cy="148" r="14" fill="#04080e" />
          <line x1="72" y1="146" x2="96" y2="146" stroke={accentHex} strokeWidth="2.5" />
          <line x1="142" y1="146" x2="166" y2="146" stroke={accentHex} strokeWidth="2.5" />
        </svg>
      );

    case 'cobalt-slabs':
      return (
        <svg viewBox="0 0 240 360" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <rect width="240" height="360" fill={bgFrom} />
          <polygon points="0,40 165,0 165,240 0,295" fill="#19335c" />
          <polygon points="75,92 240,56 240,260 75,320" fill={accentHex} fillOpacity="0.22" />
          <polygon points="108,118 220,94 220,248 108,284" fill="none" stroke={accentHex} strokeWidth="1.5" strokeOpacity="0.7" />
          <line x1="36" y1="0" x2="188" y2="360" stroke="#ffffff" strokeOpacity="0.14" strokeWidth="1" />
        </svg>
      );

    case 'golden-prism':
      return (
        <svg viewBox="0 0 240 360" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id={`bg-${item.id}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#9c6216" />
              <stop offset="52%" stopColor="#3b2304" />
              <stop offset="100%" stopColor="#120a01" />
            </linearGradient>
          </defs>
          <rect width="240" height="360" fill={`url(#bg-${item.id})`} />
          <circle cx="120" cy="148" r="78" fill="#1f1404" stroke={accentHex} strokeWidth="2.2" />
          <circle cx="120" cy="148" r="56" fill="none" stroke={accentHex} strokeWidth="1" strokeOpacity="0.45" />
          <circle cx="120" cy="148" r="32" fill="none" stroke={accentHex} strokeWidth="1" strokeOpacity="0.35" />
          <circle cx="120" cy="148" r="14" fill={accentHex} />
          <line x1="0" y1="242" x2="240" y2="242" stroke={accentHex} strokeOpacity="0.35" />
        </svg>
      );

    case 'solar-disc':
      return (
        <svg viewBox="0 0 240 360" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <defs>
            <radialGradient id={`sun-${item.id}`} cx="50%" cy="44%" r="55%">
              <stop offset="0%" stopColor="#ffb35c" />
              <stop offset="38%" stopColor="#fd3e00" stopOpacity="0.82" />
              <stop offset="75%" stopColor="#261038" />
              <stop offset="100%" stopColor="#0d0614" />
            </radialGradient>
          </defs>
          <rect width="240" height="360" fill={`url(#sun-${item.id})`} />
          {Array.from({ length: 18 }).map((_, i) => {
            const angle = (i * 20 * Math.PI) / 180;
            return (
              <line
                key={i}
                x1="120"
                y1="158"
                x2={120 + Math.cos(angle) * 160}
                y2={158 + Math.sin(angle) * 160}
                stroke="#ffcf80"
                strokeOpacity="0.14"
              />
            );
          })}
          <circle cx="120" cy="158" r="52" fill="#0d0614" stroke="#ffb35c" strokeWidth="2" />
          <path d="M52 276Q120 220 188 276L240 360H0Z" fill="#0b0510" />
        </svg>
      );

    case 'obsidian-gate':
      return (
        <svg viewBox="0 0 240 360" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <rect width="240" height="360" fill={bgFrom} />
          <rect x="44" y="42" width="152" height="214" fill="#0c2610" stroke={accentHex} strokeOpacity="0.35" />
          <rect x="74" y="76" width="92" height="146" fill="#040d05" stroke={accentHex} strokeOpacity="0.55" />
          <line x1="120" y1="0" x2="120" y2="360" stroke={accentHex} strokeOpacity="0.22" />
          <circle cx="120" cy="148" r="24" fill="#fd3e00" fillOpacity="0.88" />
        </svg>
      );

    case 'violet-corridor':
      return (
        <svg viewBox="0 0 240 360" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id={`bg-${item.id}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#09131c" />
              <stop offset="56%" stopColor="#3d0b12" />
              <stop offset="100%" stopColor="#941010" />
            </linearGradient>
          </defs>
          <rect width="240" height="360" fill={`url(#bg-${item.id})`} />
          <circle cx="176" cy="78" r="32" fill="#8bd3ff" fillOpacity="0.38" />
          <path d="M0 248L240 218V360H0Z" fill="#7d090d" />
          <path d="M88 308L116 142L144 142L152 308Z" fill="#0b0c10" />
          <circle cx="130" cy="122" r="14" fill="#0b0c10" />
          <rect x="46" y="218" width="94" height="36" rx="6" fill="#d9a441" fillOpacity="0.72" transform="rotate(-12 46 218)" />
        </svg>
      );

    case 'radar-grid':
      return (
        <svg viewBox="0 0 240 360" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <rect width="240" height="360" fill="#13334c" />
          <rect x="26" y="34" width="188" height="224" fill="#1e5375" rx="8" />
          {Array.from({ length: 6 }).map((_, i) => (
            <line
              key={i}
              x1="26"
              y1={64 + i * 32}
              x2="214"
              y2={64 + i * 32}
              stroke="#ffd84d"
              strokeOpacity="0.24"
            />
          ))}
          <circle cx="120" cy="144" r="56" fill={accentHex} />
          <rect x="64" y="132" width="112" height="24" rx="4" fill="#0d1a29" />
          <circle cx="88" cy="216" r="12" fill="#ff5e57" />
          <circle cx="120" cy="216" r="12" fill="#32d74b" />
          <circle cx="152" cy="216" r="12" fill="#64d2ff" />
        </svg>
      );

    case 'wave-signal':
      return (
        <svg viewBox="0 0 240 360" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id={`bg-${item.id}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={bgFrom} />
              <stop offset="50%" stopColor={bgTo} />
              <stop offset="100%" stopColor={bgFrom} />
            </linearGradient>
          </defs>
          <rect width="240" height="360" fill={`url(#bg-${item.id})`} />
          {Array.from({ length: 6 }).map((_, i) => (
            <path
              key={i}
              d={`M0 ${120 + i * 18} Q 60 ${96 + i * 18}, 120 ${120 + i * 18} T 240 ${120 + i * 18}`}
              fill="none"
              stroke={accentHex}
              strokeOpacity={0.22 + i * 0.1}
              strokeWidth="2"
            />
          ))}
          <line x1="0" y1="184" x2="240" y2="184" stroke="#ffffff" strokeOpacity="0.22" />
          <circle cx="120" cy="184" r="46" fill="none" stroke={accentHex} strokeOpacity="0.45" />
          <circle cx="120" cy="184" r="78" fill="none" stroke={accentHex} strokeOpacity="0.2" />
        </svg>
      );

    case 'iron-throne-bars':
      return (
        <svg viewBox="0 0 240 360" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id={`bg-${item.id}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1b2226" />
              <stop offset="65%" stopColor="#0e1214" />
              <stop offset="100%" stopColor="#050708" />
            </linearGradient>
          </defs>
          <rect width="240" height="360" fill={`url(#bg-${item.id})`} />
          {Array.from({ length: 13 }).map((_, i) => {
            const x = 34 + i * 14;
            const spread = (i - 6) * 9;
            return (
              <line
                key={i}
                x1={120 + spread * 0.35}
                y1="260"
                x2={x}
                y2={42 + Math.abs(i - 6) * 14}
                stroke="#9ba6ad"
                strokeWidth="4"
                strokeOpacity={0.48 + (i % 3) * 0.16}
              />
            );
          })}
          <path d="M92 260V162L120 132L148 162V260Z" fill="#090c0e" stroke="#b6c0c7" strokeOpacity="0.35" />
          <rect x="118" y="168" width="4" height="96" fill="#dce4ea" fillOpacity="0.72" />
          <rect x="108" y="182" width="24" height="4" fill="#dce4ea" fillOpacity="0.72" />
        </svg>
      );

    case 'velvet-curtain':
      return (
        <svg viewBox="0 0 240 360" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <rect width="240" height="360" fill={bgFrom} />
          {Array.from({ length: 8 }).map((_, i) => (
            <rect
              key={i}
              x={i * 30}
              y="0"
              width="20"
              height="360"
              fill={bgTo}
              fillOpacity={0.35 + (i % 2) * 0.32}
            />
          ))}
          <circle cx="120" cy="144" r="64" fill="none" stroke={accentHex} strokeWidth="2.5" />
          <circle cx="120" cy="144" r="46" fill={accentHex} fillOpacity="0.18" />
          <rect x="116" y="196" width="8" height="106" fill="#f0b65e" fillOpacity="0.6" />
        </svg>
      );

    case 'orbital-rings':
      return (
        <svg viewBox="0 0 240 360" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <rect width="240" height="360" fill={bgFrom} />
          <ellipse cx="120" cy="146" rx="92" ry="34" fill="none" stroke={accentHex} strokeOpacity="0.45" transform="rotate(-18 120 146)" />
          <ellipse cx="120" cy="146" rx="70" ry="26" fill="none" stroke={accentHex} strokeOpacity="0.65" transform="rotate(24 120 146)" />
          <circle cx="120" cy="146" r="32" fill={bgTo} stroke={accentHex} strokeWidth="1.5" />
          <circle cx="176" cy="122" r="7" fill="#fd3e00" />
        </svg>
      );

    case 'paper-kite':
      return (
        <svg viewBox="0 0 240 360" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id={`bg-${item.id}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1b82c9" />
              <stop offset="65%" stopColor="#6dc8f5" />
              <stop offset="100%" stopColor="#d9f4ff" />
            </linearGradient>
          </defs>
          <rect width="240" height="360" fill={`url(#bg-${item.id})`} />
          <circle cx="120" cy="142" r="68" fill="#ffffff" />
          <circle cx="120" cy="142" r="54" fill="#1b82c9" fillOpacity="0.22" />
          <circle cx="120" cy="168" r="14" fill="#e63946" />
          <path d="M52 252Q90 226 128 242T214 232V360H0V252Z" fill="#0d3559" fillOpacity="0.88" />
          <circle cx="66" cy="86" r="18" fill="#ffffff" fillOpacity="0.6" />
          <circle cx="182" cy="70" r="24" fill="#ffffff" fillOpacity="0.5" />
        </svg>
      );

    case 'lantern-sun':
    default:
      return (
        <svg viewBox="0 0 240 360" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id={`bg-${item.id}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1e4959" />
              <stop offset="60%" stopColor="#63a1b5" />
              <stop offset="100%" stopColor="#f5e6cf" />
            </linearGradient>
          </defs>
          <rect width="240" height="360" fill={`url(#bg-${item.id})`} />
          <circle cx="120" cy="136" r="58" fill="#ff6b4a" />
          <circle cx="120" cy="136" r="44" fill="#ff9e68" fillOpacity="0.6" />
          <path d="M0 244Q82 212 152 238T240 226V360H0Z" fill="#112b38" />
          <ellipse cx="64" cy="96" rx="34" ry="12" fill="#f5e6cf" fillOpacity="0.4" />
          <ellipse cx="186" cy="168" rx="40" ry="10" fill="#f5e6cf" fillOpacity="0.34" />
        </svg>
      );
  }
}

export function PosterArt({
  item,
  className = '',
  showTitle = true,
  showChrome = true,
  priority = false,
}: PosterArtProps) {
  return (
    <div
      className={`poster-sheen gpu-card relative overflow-hidden rounded-[12px] bg-[#0b1c0c] shadow-[inset_0_1px_0_rgba(255,255,255,0.16)] ring-1 ring-white/10 ${className}`}
    >
      <div className="h-full w-full">{renderArtworkScene(item)}</div>

      {/* Subtle cinema dot grain without mix-blend-mode GPU stalls */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.045]"
        style={{
          backgroundImage:
            'radial-gradient(rgba(255,255,255,0.7) 0.5px, transparent 0.5px)',
          backgroundSize: '4px 4px',
        }}
      />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[48%] bg-gradient-to-t from-black/82 via-black/32 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[24%] bg-gradient-to-b from-black/45 to-transparent" />
      {/* Shimmer skeleton veil shown cleanly only during ultra-fast scroll flings */}
      {!priority && (
        <div
          aria-hidden="true"
          className="fast-scroll-veil absolute inset-0 z-10 overflow-hidden rounded-[inherit]"
        />
      )}

      {/* Top quiet studio mark */}
      {showChrome && (
        <div className="pointer-events-none absolute inset-x-3 top-2.5 flex items-center justify-between text-[10px] font-medium tracking-[0.14em] text-white/75 uppercase">
          <span className="truncate pr-2">
            {item.network === 'volt-plus'
              ? 'Volt+'
              : item.network === 'prime-studio'
              ? 'Prime'
              : item.network === 'atelier'
              ? 'Atelier'
              : 'Horizon'}
          </span>
          <span className="shrink-0 tabular-nums text-white/65">{item.year}</span>
        </div>
      )}

      {/* Bottom poster billing title or quiet tagline */}
      {showTitle ? (
        <div className="pointer-events-none absolute inset-x-3 bottom-3 flex flex-col gap-0.5">
          <span
            className={`font-display leading-[1.04] font-bold tracking-[-0.02em] text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)] ${
              priority ? 'text-[22px] sm:text-[26px]' : 'text-[14px] sm:text-[15px]'
            }`}
          >
            {item.title}
          </span>
          {priority && (
            <span className="text-[11px] font-medium tracking-[0.04em] text-white/75">
              {item.tagline}
            </span>
          )}
        </div>
      ) : (
        priority && (
          <div className="pointer-events-none absolute inset-x-4 bottom-3.5 text-center">
            <span className="text-[11.5px] font-medium tracking-[0.03em] text-white/85 drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
              {item.tagline}
            </span>
          </div>
        )
      )}
    </div>
  );
}
