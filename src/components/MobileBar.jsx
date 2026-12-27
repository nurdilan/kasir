import { ArrowRight, WhatsAppIcon } from './Icons.jsx';

export default function MobileBar({
  info,
  total,
  cta,
  onClick,
  disabled = false,
  mode = 'button',
  form,
  wa = false,
}) {
  return (
    <div className="mobile-bar">
      <div className="mobile-bar-info">
        <span>{info}</span>
        <strong>{total}</strong>
      </div>
      {mode === 'submit' ? (
        <button type="submit" form={form} className={`btn ${wa ? 'btn-wa' : 'btn-primary'}`} disabled={disabled}>
          {wa && <WhatsAppIcon size={18} />}
          {cta}
        </button>
      ) : (
        <button type="button" className="btn btn-primary" onClick={onClick} disabled={disabled}>
          {cta}
          <ArrowRight size={18} />
        </button>
      )}
    </div>
  );
}
