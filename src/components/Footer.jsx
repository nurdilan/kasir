import { STORE } from '../config.js';
import { ArrowRight, Clock, MapPin, WhatsAppIcon } from './Icons.jsx';
import { Brand } from './Brand.jsx';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-cta">
        <div>
          <p className="script-label">Sudah lapar?</p>
          <h2>
            Rakit seblakmu,
            <br />
            kami yang masak.
          </h2>
        </div>
        <a href="#/pilih-isian" className="btn btn-yellow">
          Mulai pesan
          <ArrowRight size={19} />
        </a>
      </div>

      <div className="container footer-meta">
        <div className="footer-brand">
          <Brand />
          <p className="footer-tagline">Sepedas apa, sekenyang apa? Kamu yang atur.</p>
        </div>
        <div>
          <p className="footer-label">
            <MapPin size={14} /> Kedai
          </p>
          <p>{STORE.address}</p>
        </div>
        <div>
          <p className="footer-label">
            <Clock size={14} /> Jam buka
          </p>
          <p>{STORE.hours}</p>
        </div>
        <div>
          <p className="footer-label">
            <WhatsAppIcon size={14} /> WhatsApp
          </p>
          <p>{STORE.phoneDisplay}</p>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>© 2026 {STORE.name}</span>
        <span>Dibuat pedas di Bandung.</span>
      </div>
    </footer>
  );
}
