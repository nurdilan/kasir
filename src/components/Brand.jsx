export function BrandMark({ className = '' }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true" focusable="false">
      <circle cx="24" cy="24" r="22" fill="#c33a1e" stroke="#251c16" strokeWidth="3" />
      <path
        d="M10 23h28a14 14 0 0 1-28 0Z"
        fill="#fff8ea"
        stroke="#251c16"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <path
        d="M14 33c6 2.5 14 2.5 20 0"
        fill="none"
        stroke="#251c16"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M18 18c-2.2-2.6 2-4.2 0-7M25 18c-2.2-2.6 2-4.2 0-7"
        fill="none"
        stroke="#f6bc45"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <circle cx="32" cy="17" r="3.4" fill="#f6bc45" stroke="#251c16" strokeWidth="2" />
    </svg>
  );
}

export function Brand({ onClick, compact = false }) {
  const content = (
    <>
      <BrandMark className="brand-mark" />
      <span className="brand-text">
        <span className="brand-name">Seblak Sareup</span>
        {!compact && <span className="brand-sub">Prasmanan · Bandung</span>}
      </span>
    </>
  );

  if (onClick) {
    return (
      <button type="button" className="brand" onClick={onClick} aria-label="Seblak Sareup — kembali ke beranda">
        {content}
      </button>
    );
  }

  return <div className="brand">{content}</div>;
}
