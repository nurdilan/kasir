const ink = '#2b1d16';
const line = {
  stroke: ink,
  strokeWidth: 2.8,
  strokeLinejoin: 'round',
  strokeLinecap: 'round',
};

function Kerupuk({ red = false }) {
  return (
    <g transform="rotate(-10 40 40)">
      <path
        d="M18 39C13 25 26 14 39 18c11-5 27 2 25 18 6 13-4 27-18 25-12 6-27-3-24-16-5-1-5-4-4-6Z"
        fill={red ? '#e9653f' : '#f6be49'}
        {...line}
      />
      <path
        d="M25 32c4 1 5 5 9 4M40 24c-1 4 1 6 4 8M49 45c-4 0-6 3-7 6M28 49c3-2 6-1 9 1"
        fill="none"
        stroke={red ? '#a52c17' : '#b57427'}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <circle cx="37" cy="37" r="2.3" fill={red ? '#ffb28f' : '#ffdf8f'} />
      <circle cx="49" cy="36" r="2" fill={red ? '#ffb28f' : '#ffdf8f'} />
      <circle cx="35" cy="49" r="1.8" fill={red ? '#ffb28f' : '#ffdf8f'} />
    </g>
  );
}

function Makaroni() {
  return (
    <g fill="none" strokeLinecap="round">
      <path d="M19 38c0-13 19-13 19 0v8c0 10 14 10 14 2" stroke={ink} strokeWidth="16" />
      <path d="M19 38c0-13 19-13 19 0v8c0 10 14 10 14 2" stroke="#f4bf52" strokeWidth="10.5" />
      <path d="M25 31c2-7 13-8 18-1" stroke="#ffe092" strokeWidth="2.6" />
      <path d="M43 51c0 10 9 15 18 11" stroke={ink} strokeWidth="15" />
      <path d="M43 51c0 10 9 15 18 11" stroke="#eead3f" strokeWidth="9.5" />
    </g>
  );
}

function Mi() {
  const strands = [
    'M15 30c7-10 13 8 20 0s14 8 21 0 12 8 17 1',
    'M13 43c7-9 14 9 21 0s14 8 21 0 12 7 16 0',
    'M18 56c6-8 12 7 19 0s13 7 20 0 10 6 14 0',
  ];
  return (
    <g fill="none" strokeLinecap="round">
      {strands.map((d, i) => (
        <g key={d}>
          <path d={d} stroke={ink} strokeWidth="11" />
          <path d={d} stroke={i === 1 ? '#f6c348' : '#f9cf68'} strokeWidth="6" />
        </g>
      ))}
      <circle cx="35" cy="35" r="2.2" fill="#3b7a4f" />
      <circle cx="52" cy="49" r="2.2" fill="#d94728" />
    </g>
  );
}

function Kwetiau({ thin = false }) {
  const strands = thin
    ? ['M14 32c8-8 14 7 22 0s14 7 22 0 8 5 11 1', 'M14 45c8-8 14 7 22 0s14 7 22 0 8 5 11 1', 'M17 57c7-7 13 6 20 0s13 6 20 0 7 4 10 1']
    : ['M15 30c8-9 14 8 22 0s14 8 22 0 9 6 12 1', 'M12 43c8-9 15 9 23 0s15 8 23 0 10 6 13 0', 'M17 57c7-8 13 7 21 0s14 7 21 0 9 5 12 0'];
  return (
    <g fill="none" strokeLinecap="round">
      {strands.map((d) => (
        <g key={d}>
          <path d={d} stroke={ink} strokeWidth={thin ? 8.5 : 14} />
          <path d={d} stroke={thin ? '#f1e5cb' : '#fff7e8'} strokeWidth={thin ? 4.6 : 9} />
        </g>
      ))}
      {!thin && <path d="M30 42c8-6 14 4 21 0" stroke="#e7cfa4" strokeWidth="2.2" />}
    </g>
  );
}

function Ceker() {
  return (
    <g transform="rotate(-28 40 40)">
      <rect x="12" y="30" width="35" height="23" rx="11.5" fill="#c46a3a" {...line} />
      <path d="M22 36c5-2 10-2 15 0" fill="none" stroke="#e8a172" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M45 41.5h10" stroke={ink} strokeWidth="11" strokeLinecap="round" />
      <path d="M45 41.5h10" stroke="#fff4de" strokeWidth="5.5" strokeLinecap="round" />
      <circle cx="59" cy="36" r="5.6" fill="#fff4de" {...line} />
      <circle cx="59" cy="47" r="5.6" fill="#fff4de" {...line} />
    </g>
  );
}

function Telur() {
  return (
    <g transform="rotate(-12 40 40)">
      <ellipse cx="40" cy="42" rx="26" ry="21" fill="#fffdf6" {...line} />
      <circle cx="43" cy="41" r="11" fill="#f5b942" stroke={ink} strokeWidth="2.4" />
      <circle cx="39" cy="37" r="2.6" fill="#ffe28f" />
    </g>
  );
}

function Bakso() {
  return (
    <g>
      <circle cx="28" cy="49" r="14" fill="#b8774a" {...line} />
      <circle cx="53" cy="47" r="14" fill="#c98554" {...line} />
      <circle cx="40" cy="31" r="14" fill="#a9693e" {...line} />
      <path d="M23 44c2-4 6-6 10-5M35 26c2-2 4-3 7-3M48 42c2-3 5-5 8-4" fill="none" stroke="#efc096" strokeWidth="2.4" strokeLinecap="round" />
    </g>
  );
}

function Sosis() {
  return (
    <g>
      <g transform="rotate(-24 40 40)">
        <rect x="10" y="27" width="56" height="17" rx="8.5" fill="#e36f59" {...line} />
        <path d="M24 32v7M36 32v7M48 32v7" fill="none" stroke="#a83726" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="17" cy="35.5" r="2.2" fill="#ffb6a2" />
      </g>
      <g transform="rotate(22 42 46)">
        <rect x="22" y="44" width="46" height="15" rx="7.5" fill="#f08a72" {...line} />
        <path d="M34 48v7M45 48v7" fill="none" stroke="#b33f2d" strokeWidth="2.2" strokeLinecap="round" />
      </g>
    </g>
  );
}

function Chikuwa() {
  return (
    <g transform="rotate(-18 40 40)">
      <rect x="14" y="28" width="42" height="26" rx="8" fill="#eac07d" {...line} />
      <ellipse cx="56" cy="41" rx="8" ry="13" fill="#f3d6a0" {...line} />
      <ellipse cx="56" cy="41" rx="3.6" ry="6.5" fill="#8d4e2a" stroke={ink} strokeWidth="2.2" />
      <path d="M26 29v24M35 29v24" fill="none" stroke="#c58d48" strokeWidth="2.2" strokeLinecap="round" />
    </g>
  );
}

function Dumpling() {
  return (
    <g>
      <path d="M19 44c0-11 8-19 21-19s21 8 21 19c0 11-8 18-21 18s-21-7-21-18Z" fill="#f4e2bf" {...line} />
      <path d="M21 38c5 4 8-2 13 2s8-3 13 1 8-2 12 1" fill="none" stroke={ink} strokeWidth="2.4" strokeLinecap="round" />
      <path d="M28 52c3 3 7 5 12 5s9-2 12-5" fill="none" stroke="#cdb384" strokeWidth="2.4" strokeLinecap="round" />
    </g>
  );
}

function OtakOtak() {
  return (
    <g transform="rotate(-18 40 40)">
      <path d="M10 41h9M61 41h9" stroke="#3b7a4f" strokeWidth="6" strokeLinecap="round" />
      <rect x="17" y="29" width="46" height="24" rx="7" fill="#b66a33" {...line} />
      <path d="M27 30v22M37 30v22M47 30v22" fill="none" stroke="#743f20" strokeWidth="2.2" strokeLinecap="round" opacity=".65" />
      <path d="M23 37h8M41 36h9M32 45h9" fill="none" stroke="#e09a5f" strokeWidth="2" strokeLinecap="round" opacity=".8" />
    </g>
  );
}

function Batagor() {
  return (
    <g>
      <path d="M12 56 28 25l18 31Z" fill="#eab35c" {...line} />
      <path d="M35 57 50 31l19 26Z" fill="#f4c573" {...line} />
      <circle cx="28" cy="46" r="2.2" fill="#8d4e2a" />
      <circle cx="40" cy="51" r="2.2" fill="#8d4e2a" />
      <circle cx="51" cy="48" r="2" fill="#8d4e2a" />
      <circle cx="59" cy="42" r="1.8" fill="#fff0c8" />
    </g>
  );
}

function Tahu() {
  return (
    <g transform="rotate(-8 40 40)">
      <rect x="13" y="31" width="31" height="28" rx="6" fill="#f1bf58" {...line} />
      <rect x="37" y="21" width="30" height="30" rx="6" fill="#ffe19a" {...line} />
      <circle cx="47" cy="32" r="2" fill="#c48c3e" />
      <circle cx="57" cy="39" r="2" fill="#c48c3e" />
      <circle cx="45" cy="43" r="1.8" fill="#c48c3e" />
      <circle cx="24" cy="42" r="1.8" fill="#c48c3e" />
    </g>
  );
}

function Pakcoy() {
  return (
    <g>
      <path d="M40 60C21 54 14 37 22 24c5 10 10 13 18 36Z" fill="#3b7a4f" {...line} />
      <path d="M40 60c19-6 26-23 18-36-5 10-10 13-18 36Z" fill="#6fa25e" {...line} />
      <path d="M40 62C29 45 31 24 40 12c10 12 11 33 0 50Z" fill="#8fc172" {...line} />
      <path d="M40 61V35M40 50l-8-8M40 44l8-8" fill="none" stroke="#e6f0cf" strokeWidth="2.6" strokeLinecap="round" />
    </g>
  );
}

function Sawi() {
  return (
    <g>
      <path d="M40 66C19 54 17 28 39 12c23 13 25 39 1 54Z" fill="#8fbd72" {...line} />
      <path d="M40 62V24M40 48l-10-9M40 39l10-9" fill="none" stroke="#eaf2d2" strokeWidth="2.8" strokeLinecap="round" />
    </g>
  );
}

function Kol() {
  return (
    <g>
      <path d="M14 53C14 30 29 16 45 14c14 5 21 19 19 37-11 9-38 10-50 2Z" fill="#d6e4ae" {...line} />
      <path d="M25 48c8-14 18-22 30-26M24 35c10 2 20 9 26 20M36 24c2 9 8 18 17 25" fill="none" stroke="#f7faee" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M34 56c9-8 19-13 29-15" fill="none" stroke="#98b86f" strokeWidth="2.4" strokeLinecap="round" />
    </g>
  );
}

function Tauge() {
  return (
    <g>
      {[
        'M20 58c10-3 15-13 14-29',
        'M36 60c2-13 8-23 19-31',
        'M45 62c9-6 13-15 10-27',
      ].map((d) => (
        <g key={d} fill="none" strokeLinecap="round">
          <path d={d} stroke={ink} strokeWidth="8.5" />
          <path d={d} stroke="#fff4d6" strokeWidth="4.4" />
        </g>
      ))}
      <circle cx="34" cy="27" r="6" fill="#f6c348" {...line} />
      <circle cx="55" cy="27" r="6" fill="#f6c348" {...line} />
      <circle cx="55" cy="33" r="5" fill="#f9d56e" {...line} />
    </g>
  );
}

function Jamur() {
  return (
    <g>
      <path d="M34 46v14c0 7 13 7 13 0V46Z" fill="#f2dfc2" {...line} />
      <path d="M12 41c0-15 12-25 28-25s28 10 28 25c0 5-6 7-13 7H25c-7 0-13-2-13-7Z" fill="#9a5b38" {...line} />
      <circle cx="29" cy="31" r="2.8" fill="#c98a5e" />
      <circle cx="47" cy="26" r="2.3" fill="#c98a5e" />
      <circle cx="56" cy="37" r="2" fill="#c98a5e" />
      <path d="M22 39c3 3 7 4 11 4" fill="none" stroke="#7a4428" strokeWidth="2.2" strokeLinecap="round" />
    </g>
  );
}

function DaunBawang() {
  const rings = [
    { x: 24, y: 27, r: 8, c: '#6fa25e' },
    { x: 51, y: 23, r: 6.5, c: '#8fc172' },
    { x: 40, y: 43, r: 9.5, c: '#4b8f5a' },
    { x: 59, y: 50, r: 7, c: '#8fc172' },
    { x: 23, y: 55, r: 7.5, c: '#6fa25e' },
  ];
  return (
    <g>
      {rings.map((ring) => (
        <g key={`${ring.x}-${ring.y}`}>
          <circle cx={ring.x} cy={ring.y} r={ring.r} fill={ring.c} {...line} />
          <circle cx={ring.x} cy={ring.y} r={ring.r * 0.45} fill="#f8f1d8" stroke={ink} strokeWidth="2" />
        </g>
      ))}
      <circle cx="67" cy="28" r="3.2" fill="#a8d087" {...line} />
      <circle cx="12" cy="42" r="3.2" fill="#a8d087" {...line} />
    </g>
  );
}

function Glass({ liquid, ice = true, straw = '#d94728' }) {
  return (
    <g>
      <path d="M31 10l8 20" fill="none" stroke={ink} strokeWidth="6.5" strokeLinecap="round" />
      <path d="M31 10l8 20" fill="none" stroke={straw} strokeWidth="3" strokeLinecap="round" />
      <path d="M22 17h36l-4 47c-.4 5-5 7-14 7s-13.6-2-14-7Z" fill="#fffaf0" stroke={ink} strokeWidth="2.8" strokeLinejoin="round" />
      <path d="M25 30h30l-3 33c-.3 4-4 5.5-12 5.5S28.3 67 28 63Z" fill={liquid} />
      {ice && (
        <g fill="#fffdf8" fillOpacity=".72" stroke={ink} strokeWidth="2.4" strokeLinejoin="round">
          <rect x="29" y="33" width="13" height="13" rx="2.5" transform="rotate(-12 35 39)" />
          <rect x="42" y="45" width="12" height="12" rx="2.5" transform="rotate(14 48 51)" />
        </g>
      )}
      <path d="M22 17h36" fill="none" stroke={ink} strokeWidth="2.8" strokeLinecap="round" />
      <path d="M40 24h1.5" stroke={ink} strokeWidth="5" strokeLinecap="round" />
    </g>
  );
}

function EsTeh() {
  return <Glass liquid="#b85a22" />;
}

function EsJeruk() {
  return (
    <g>
      <Glass liquid="#f39a2e" ice />
      <g transform="translate(56 21) rotate(12)">
        <circle cx="0" cy="0" r="12" fill="#ffb43f" {...line} />
        <circle cx="0" cy="0" r="8" fill="#ffd071" stroke={ink} strokeWidth="2.2" />
        <path d="M0-8V8M-8 0H8M-5.5-5.5l11 11M5.5-5.5l-11 11" fill="none" stroke="#e58b1f" strokeWidth="2" strokeLinecap="round" />
      </g>
    </g>
  );
}

function AirMineral() {
  return (
    <g>
      <rect x="32" y="6" width="16" height="9" rx="3" fill="#6fa8c9" {...line} />
      <path d="M33 15h14c0 6 8 8 8 17v29c0 5-3 8-8 8H33c-5 0-8-3-8-8V32c0-9 8-11 8-17Z" fill="#e3f2f2" {...line} />
      <path d="M26 37h28v18H26Z" fill="#7fb7d1" stroke={ink} strokeWidth="2.2" />
      <path d="M32 43c2-2 5-2 7 0s5 2 7 0M32 49c2-2 5-2 7 0s5 2 7 0" fill="none" stroke="#fffaf0" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M31 23c-1 2-1.5 4-1.5 6" fill="none" stroke="#fffaf0" strokeWidth="2.4" strokeLinecap="round" />
      <rect x="26" y="62" width="28" height="7" fill="#8ec5da" />
    </g>
  );
}

function TehHangat() {
  return (
    <g>
      <path d="M16 34h42v20c0 9-7 15-16 15H32c-9 0-16-6-16-15Z" fill="#fff8ea" {...line} />
      <path d="M58 39h5c6 0 6 12 0 12h-5" fill="none" stroke={ink} strokeWidth="2.8" strokeLinecap="round" />
      <path d="M21 36h32v15c0 5-5 9-11 9H32c-6 0-11-4-11-9Z" fill="#b0612c" />
      <path d="M35 44l7 7M35 51l7-7" stroke="#fff8ea" strokeWidth="2" strokeLinecap="round" />
      <path d="M28 27c-4-4 4-6 0-10M40 27c-4-4 4-6 0-10M52 27c-4-4 4-6 0-10" fill="none" stroke={ink} strokeWidth="2.6" strokeLinecap="round" />
    </g>
  );
}

const ART = {
  kerupuk: () => <Kerupuk />,
  kerupukMerah: () => <Kerupuk red />,
  makaroni: Makaroni,
  mi: Mi,
  kwetiau: () => <Kwetiau />,
  bihun: () => <Kwetiau thin />,
  ceker: Ceker,
  telur: Telur,
  bakso: Bakso,
  sosis: Sosis,
  chikuwa: Chikuwa,
  dumpling: Dumpling,
  otakotak: OtakOtak,
  batagor: Batagor,
  tahu: Tahu,
  pakcoy: Pakcoy,
  sawi: Sawi,
  kol: Kol,
  tauge: Tauge,
  jamur: Jamur,
  daunbawang: DaunBawang,
  esteh: EsTeh,
  esjeruk: EsJeruk,
  air: AirMineral,
  teh: TehHangat,
};

export default function FoodArt({ kind, className }) {
  const Art = ART[kind] || Kerupuk;
  return (
    <svg viewBox="0 0 80 80" className={className} aria-hidden="true" focusable="false">
      <Art />
    </svg>
  );
}

export function BrothArt({ kind }) {
  const config = {
    kaldu: { liquid: '#f0a23f', stroke: '#8f4e20', steam: true, chunks: ['#d94728', '#3b7a4f', '#f6be49'] },
    creamy: { liquid: '#f8e6bd', stroke: '#c7a56b', steam: true, chunks: ['#f6be49', '#fffaf0', '#3b7a4f'] },
    oseng: { liquid: '#c73d1f', stroke: '#7e2412', steam: false, chunks: ['#f6be49', '#3b7a4f', '#f08a72'] },
  }[kind] || { liquid: '#f0a23f', stroke: '#8f4e20', steam: true, chunks: [] };

  return (
    <svg viewBox="0 0 80 80" aria-hidden="true" focusable="false">
      {config.steam && (
        <path d="M29 22c-4-5 4-8 0-13M42 22c-4-5 4-8 0-13M55 22c-4-5 4-8 0-13" fill="none" stroke="#fff8ea" strokeWidth="3" strokeLinecap="round" />
      )}
      <path d="M12 38h56c0 18-11 29-28 29S12 56 12 38Z" fill="#fff8ea" {...line} />
      <path d="M15 38h50c-1 14-10 23-25 23S16 52 15 38Z" fill={config.liquid} />
      <ellipse cx="40" cy="38" rx="25" ry="7.5" fill={config.liquid} stroke={ink} strokeWidth="2.8" />
      {config.chunks.map((color, i) => (
        <g key={color + i}>
          <circle cx={27 + i * 13} cy={37 + (i % 2) * 5} r={4.2} fill={color} stroke={ink} strokeWidth="2" />
          <circle cx={26 + i * 13} cy={36 + (i % 2) * 5} r="1.2" fill="#fff8ea" opacity=".7" />
        </g>
      ))}
      <path d="M12 38h56" fill="none" stroke={ink} strokeWidth="2.8" strokeLinecap="round" />
      <path d="M27 62c8 3 18 3 26 0" fill="none" stroke="#e4d5bf" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}
