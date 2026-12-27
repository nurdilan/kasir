const ink = '#251c16';

function Star({ x, y, scale = 1, fill = '#fff8ea' }) {
  return (
    <path
      d="M0-20c2.2 11.5 6.3 15.6 17.8 17.8C6.3 0 2.2 4.1 0 15.6-2.2 4.1-6.3 0-17.8-2.2-6.3-4.4-2.2-8.5 0-20Z"
      transform={`translate(${x} ${y}) scale(${scale})`}
      fill={fill}
      stroke={ink}
      strokeWidth="4.2"
      strokeLinejoin="round"
    />
  );
}

function ChiliPepper() {
  return (
    <g transform="translate(436 468) rotate(14)">
      <path
        d="M20 10c37 2 52 26 39 56-10 23-45 35-73 22 27-2 42-16 47-40 3-14 0-24-13-38Z"
        fill="#d84225"
        stroke={ink}
        strokeWidth="7"
        strokeLinejoin="round"
      />
      <path d="M25 12c-2-20 11-33 31-37" fill="none" stroke={ink} strokeWidth="12" strokeLinecap="round" />
      <path d="M25 12c-2-20 11-33 31-37" fill="none" stroke="#3b7a4f" strokeWidth="6" strokeLinecap="round" />
      <path d="M40 38c6-8 16-12 26-11" fill="none" stroke="#f58b6c" strokeWidth="6" strokeLinecap="round" />
    </g>
  );
}

export default function HeroBowl() {
  const rimDots = Array.from({ length: 16 }, (_, i) => {
    const angle = (i / 16) * Math.PI * 2;
    return {
      x: 280 + Math.cos(angle) * 198,
      y: 278 + Math.sin(angle) * 198,
      rotate: (angle * 180) / Math.PI + 90,
    };
  });

  return (
    <svg
      viewBox="0 0 560 560"
      className="hero-bowl"
      role="img"
      aria-label="Ilustrasi semangkuk seblak berisi kerupuk, telur, bakso, sosis, dan sayuran"
    >
      {/* Latar kuning dengan bayangan keras */}
      <circle cx="298" cy="296" r="238" fill={ink} />
      <circle cx="280" cy="278" r="238" fill="#f4b942" stroke={ink} strokeWidth="8" />

      <Star x={70} y={112} scale={0.95} />
      <Star x={498} y={128} scale={0.72} fill="#d84225" />
      <Star x={56} y={430} scale={0.65} fill="#fff8ea" />
      <circle cx="492" cy="398" r="9" fill="#3b7a4f" stroke={ink} strokeWidth="4.5" />
      <circle cx="117" cy="495" r="7" fill="#d84225" stroke={ink} strokeWidth="4" />
      <path d="M42 270c14-6 24-3 32 6M516 250c-10-7-20-7-31-2" fill="none" stroke={ink} strokeWidth="5.5" strokeLinecap="round" />

      {/* Uap */}
      <g fill="none" strokeLinecap="round">
        <path d="M224 82c-14-20 14-30 2-54" stroke={ink} strokeWidth="15" />
        <path d="M224 82c-14-20 14-30 2-54" stroke="#fff8ea" strokeWidth="8" />
        <path d="M280 68c-14-22 16-32 3-56" stroke={ink} strokeWidth="15" />
        <path d="M280 68c-14-22 16-32 3-56" stroke="#fff8ea" strokeWidth="8" />
        <path d="M337 84c-13-19 14-28 3-52" stroke={ink} strokeWidth="15" />
        <path d="M337 84c-13-19 14-28 3-52" stroke="#fff8ea" strokeWidth="8" />
      </g>

      {/* Bayangan & mangkuk */}
      <circle cx="300" cy="298" r="212" fill={ink} />
      <circle cx="280" cy="278" r="212" fill="#fff8ea" stroke={ink} strokeWidth="9" />
      {rimDots.map((dot, i) => (
        <rect
          key={i}
          x="-7"
          y="-3.4"
          width="14"
          height="6.8"
          rx="3.4"
          fill="#d84225"
          transform={`translate(${dot.x} ${dot.y}) rotate(${dot.rotate})`}
        />
      ))}
      <circle cx="280" cy="278" r="181" fill="#c9341b" stroke={ink} strokeWidth="8" />
      <circle cx="280" cy="278" r="162" fill="#ed6832" />
      <path d="M140 268c14-48 46-86 92-104" fill="none" stroke="#f78a50" strokeWidth="13" strokeLinecap="round" opacity=".8" />
      <path d="M405 335c-20 28-46 46-80 56" fill="none" stroke="#c9341b" strokeWidth="13" strokeLinecap="round" opacity=".5" />
      <ellipse cx="322" cy="200" rx="48" ry="24" fill="#a82210" opacity=".22" transform="rotate(28 322 200)" />

      {/* Mi & kwetiau di dasar */}
      <g fill="none" strokeLinecap="round">
        <path d="M170 286c18-26 32 22 50 0s34 20 52-2 36 20 56-2 38 20 62-2" stroke={ink} strokeWidth="14" />
        <path d="M170 286c18-26 32 22 50 0s34 20 52-2 36 20 56-2 38 20 62-2" stroke="#f7c34f" strokeWidth="8" />
        <path d="M184 350c20-22 34 16 54-2s36 16 56-2 34 16 52-2" stroke={ink} strokeWidth="12" />
        <path d="M184 350c20-22 34 16 54-2s36 16 56-2 34 16 52-2" stroke="#ffe08e" strokeWidth="6.5" />
      </g>

      {/* Pakcoy kiri */}
      <g transform="translate(148 286) rotate(-28)">
        <path d="M18 42C0 36-6 18 2 6c5 9 10 12 18 30Z" fill="#3b7a4f" stroke={ink} strokeWidth="6.5" strokeLinejoin="round" />
        <path d="M20 42C10 26 13 8 22 0c9 10 9 27-2 42Z" fill="#8fc172" stroke={ink} strokeWidth="6.5" strokeLinejoin="round" />
        <path d="M21 42V20" fill="none" stroke="#e6f0cf" strokeWidth="4" strokeLinecap="round" />
      </g>

      {/* Kerupuk kanan atas */}
      <g transform="translate(360 168) rotate(16)">
        <path d="M-44 2C-52-26-24-46 0-36 26-48 56-28 50 2 64 26 42 48 16 42-8 54-44 38-38 14-48 12-48 6-44 2Z" fill="#f6be49" stroke={ink} strokeWidth="7" strokeLinejoin="round" />
        <path d="M-24-14c8 3 10 11 20 8M12-24c-2 8 3 12 9 16M24 18c-8 0-12 6-14 12M-22 22c6-4 12-2 18 2" fill="none" stroke="#b57427" strokeWidth="5" strokeLinecap="round" />
        <circle cx="-2" cy="-4" r="5" fill="#ffe092" />
        <circle cx="24" cy="-4" r="4.4" fill="#ffe092" />
        <circle cx="-6" cy="20" r="4" fill="#ffe092" />
      </g>

      {/* Telur kiri atas */}
      <g transform="translate(220 206) rotate(-16)">
        <ellipse cx="0" cy="0" rx="61" ry="48" fill="#fffdf6" stroke={ink} strokeWidth="7.5" />
        <circle cx="8" cy="-2" r="26" fill="#f5b942" stroke={ink} strokeWidth="6" />
        <circle cx="-2" cy="-11" r="7" fill="#ffe28f" />
      </g>

      {/* Dumpling kanan atas-tengah */}
      <g transform="translate(322 238) rotate(12)">
        <path d="M-38 8c0-24 17-40 38-40s38 16 38 40c0 22-17 36-38 36S-38 30-38 8Z" fill="#f4e2bf" stroke={ink} strokeWidth="7" strokeLinejoin="round" />
        <path d="M-34-4c10 8 16-4 26 4s16-6 26 2 16-4 22 2" fill="none" stroke={ink} strokeWidth="5.5" strokeLinecap="round" />
        <path d="M-18 22c10 8 26 8 36 0" fill="none" stroke="#cdb384" strokeWidth="5" strokeLinecap="round" />
      </g>

      {/* Chikuwa kanan */}
      <g transform="translate(408 262) rotate(34)">
        <rect x="-34" y="-24" width="68" height="48" rx="16" fill="#eac07d" stroke={ink} strokeWidth="7" />
        <ellipse cx="28" cy="0" rx="13" ry="24" fill="#f3d6a0" stroke={ink} strokeWidth="6.5" />
        <ellipse cx="28" cy="0" rx="6" ry="12" fill="#8d4e2a" stroke={ink} strokeWidth="5" />
      </g>

      {/* Bakso kiri bawah */}
      <g>
        <circle cx="205" cy="352" r="33" fill="#b8774a" stroke={ink} strokeWidth="7" />
        <circle cx="203" cy="349" r="7" fill="#efc096" />
        <circle cx="260" cy="378" r="29" fill="#a9693e" stroke={ink} strokeWidth="7" />
        <circle cx="256" cy="374" r="6" fill="#efc096" />
      </g>

      {/* Tahu tengah */}
      <g transform="translate(286 314) rotate(-10)">
        <rect x="-33" y="-29" width="66" height="58" rx="12" fill="#f1bf58" stroke={ink} strokeWidth="7" />
        <rect x="-22" y="-18" width="44" height="36" rx="7" fill="#ffe19a" />
        <circle cx="-10" cy="-6" r="4.4" fill="#c48c3e" />
        <circle cx="10" cy="4" r="4.4" fill="#c48c3e" />
        <circle cx="0" cy="14" r="3.6" fill="#c48c3e" />
      </g>

      {/* Sosis kanan bawah */}
      <g transform="translate(358 384) rotate(-38)">
        <ellipse cx="-20" cy="0" rx="22" ry="25" fill="#e36f59" stroke={ink} strokeWidth="7" />
        <ellipse cx="16" cy="8" rx="20" ry="23" fill="#f08a72" stroke={ink} strokeWidth="7" />
        <circle cx="-22" cy="-4" r="5" fill="#ffb6a2" />
        <circle cx="12" cy="4" r="4.4" fill="#ffc0ad" />
      </g>

      {/* Pakcoy kanan bawah */}
      <g transform="translate(402 338) rotate(36)">
        <path d="M12 34C-4 28-9 12-1 2c5 7 9 10 16 25Z" fill="#3b7a4f" stroke={ink} strokeWidth="6" strokeLinejoin="round" />
        <path d="M16 35C8 21 11 6 19 0c8 8 8 21-3 35Z" fill="#8fc172" stroke={ink} strokeWidth="6" strokeLinejoin="round" />
        <path d="M12 34C24 28 30 14 23 4c-4 7-8 10-12 25Z" fill="#6fa25e" stroke={ink} strokeWidth="6" strokeLinejoin="round" />
      </g>

      {/* Irisan cabai & bawang goreng */}
      <g>
        <circle cx="188" cy="300" r="9" fill="#c9341b" stroke={ink} strokeWidth="4.5" />
        <circle cx="188" cy="300" r="3.4" fill="#ffd27a" />
        <circle cx="332" cy="424" r="8" fill="#d84225" stroke={ink} strokeWidth="4.2" />
        <circle cx="332" cy="424" r="3" fill="#ffd27a" />
        <circle cx="430" cy="312" r="7" fill="#3b7a4f" stroke={ink} strokeWidth="4" />
        <circle cx="236" cy="390" r="4.2" fill="#fff0c8" stroke={ink} strokeWidth="3" />
        <circle cx="310" cy="392" r="4" fill="#fff0c8" stroke={ink} strokeWidth="3" />
        <circle cx="392" cy="228" r="3.8" fill="#fff0c8" stroke={ink} strokeWidth="3" />
        <circle cx="278" cy="170" r="4" fill="#3b7a4f" stroke={ink} strokeWidth="3" />
        <circle cx="246" cy="270" r="3.6" fill="#ffe092" stroke={ink} strokeWidth="2.8" />
      </g>

      <ChiliPepper />
    </svg>
  );
}
