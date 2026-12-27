import HeroBowl from '../components/HeroBowl.jsx';
import { ArrowRight, Bowl, Chili, Star } from '../components/Icons.jsx';
import {
  BOARD_PICKS,
  CATEGORIES,
  ISIAN_COUNT,
  MENU_BY_ID,
  SPICE_LEVELS,
} from '../data/menu.js';
import { formatRupiah } from '../lib/order.js';

const TAPE_ITEMS = [
  'Kerupuk bawang',
  'Ceker empuk',
  'Bakso sapi',
  'Level 5 dewa',
  'Kuah creamy',
  'Es teh manis',
  'Pilih satu-satu',
  'Pedasnya kamu atur',
];

function Tape() {
  return (
    <div className="tape-wrap" aria-hidden="true">
      <div className="tape">
        <div className="tape-track">
          {[0, 1, 2, 3].map((group) => (
            <div className="tape-group" key={group}>
              {TAPE_ITEMS.map((item) => (
                <span className="tape-item" key={`${group}-${item}`}>
                  {item}
                  <Star size={13} />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function RoundBadge() {
  return (
    <div className="round-badge" aria-hidden="true">
      <svg viewBox="0 0 128 128">
        <defs>
          <path d="M64 64m-45 0a45 45 0 1 1 90 0a45 45 0 1 1-90 0" id="badge-circle" />
        </defs>
        <circle cx="64" cy="64" r="60" fill="#245c44" stroke="#251c16" strokeWidth="4" />
        <text
          fill="#fff8ea"
          fontSize="11.1"
          fontWeight="800"
          letterSpacing="1.35"
          fontFamily="'Bricolage Variable', sans-serif"
        >
          <textPath href="#badge-circle" startOffset="0">
            BEBAS PILIH • SEBLAK SAREUP •{' '}
          </textPath>
        </text>
        <g transform="translate(51 55)" style={{ color: '#f4b942' }}>
          <Chili size={26} />
        </g>
      </svg>
    </div>
  );
}

export default function WelcomePage({ go }) {
  const goItems = () => go('items');

  return (
    <div className="page welcome page-enter">
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="hero-kicker">
              <Chili size={17} />
              Seblak prasmanan khas Bandung
            </p>
            <h1>
              Sepedas apa,
              <br />
              <span className="marker-yellow">sekenyang</span> apa?
              <br />
              <span className="hero-accent">
                Kamu yang atur.
                <svg className="scribble" viewBox="0 0 300 16" preserveAspectRatio="none" aria-hidden="true">
                  <path
                    d="M4 11C40 3 72 14 106 8c34-6 68-5 102 2 32 6 64-4 88-2"
                    fill="none"
                    stroke="#f4b942"
                    strokeWidth="7"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>
            <p className="hero-lede">
              Pilih kerupuk, topping, level pedas, sampai kuahnya satu per satu. Kami masak
              dadakan, pesananmu langsung tersusun rapi di chat WhatsApp.
            </p>
            <div className="hero-actions">
              <button type="button" className="btn btn-primary" onClick={goItems}>
                Mulai pilih isian
                <ArrowRight size={19} />
              </button>
              <a href="#cara-pesan" className="btn btn-ghost" onClick={(e) => {
                e.preventDefault();
                document.getElementById('cara-pesan')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}>
                Lihat cara pesan
              </a>
            </div>
            <ul className="hero-facts">
              <li>
                <strong>{ISIAN_COUNT} isian</strong>
                <span>prasmanan, pilih satu-satu</span>
              </li>
              <li>
                <strong>{SPICE_LEVELS.length} level</strong>
                <span>dari gurih sampai dewa</span>
              </li>
              <li>
                <strong>Checkout WA</strong>
                <span>rincian tersusun otomatis</span>
              </li>
            </ul>
          </div>

          <div className="hero-visual">
            <div className="script-sticker" aria-hidden="true">
              Pilih satu-satu,
              <br />
              bebass!
            </div>
            <div className="hero-art">
              <HeroBowl />
            </div>
            <RoundBadge />
          </div>
        </div>
      </section>

      <Tape />

      <section className="how-section" id="cara-pesan">
        <div className="container how-grid">
          <div className="how-intro">
            <p className="script-label">Cara pesan</p>
            <h2>
              Tiga langkah,
              <br />
              seblak siap <span className="marker-yellow">diaduk.</span>
            </h2>
            <p className="section-lede">
              Nggak perlu bingung milih paket. Kamu yang jadi koki di meja prasmanan, kami yang
              masak dan menyiapkan pesananmu.
            </p>
            <button type="button" className="btn btn-ink" onClick={goItems}>
              Coba mulai sekarang
              <ArrowRight size={19} />
            </button>
          </div>

          <ol className="how-list">
            <li className="how-item">
              <span className="how-num" aria-hidden="true">
                1
              </span>
              <div>
                <h3>Pilih isian satu per satu</h3>
                <p>
                  Mulai dari kerupuk dan dasarnya, lalu lanjut ke protein, sayur, dan jamur. Semua
                  harga dihitung per porsi.
                </p>
              </div>
            </li>
            <li className="how-item">
              <span className="how-num" aria-hidden="true">
                2
              </span>
              <div>
                <h3>Atur pedas, kuah, dan minuman</h3>
                <p>
                  Tentukan level pedas dari 0 sampai 5, pilih gaya kuah, lalu tambahkan minuman
                  kalau perlu penawar.
                </p>
              </div>
            </li>
            <li className="how-item">
              <span className="how-num" aria-hidden="true">
                3
              </span>
              <div>
                <h3>Kirim pesanan ke WhatsApp</h3>
                <p>
                  Isi nama, nomor WhatsApp, dan cara bayar. Rincian pesanan langsung masuk ke chat
                  admin untuk dikonfirmasi.
                </p>
              </div>
            </li>
          </ol>
        </div>
      </section>

      <section className="board-section" aria-labelledby="board-title">
        <div className="container">
          <div className="board-head">
            <div>
              <p className="script-label">Rak prasmanan</p>
              <h2 id="board-title">
                Dari yang renyah sampai yang <span className="marker-green">nendang.</span>
              </h2>
            </div>
            <button type="button" className="btn btn-primary" onClick={goItems}>
              Buka rak lengkap
              <ArrowRight size={19} />
            </button>
          </div>

          <div className="menu-board">
            {BOARD_PICKS.map((column) => {
              const category = CATEGORIES.find((cat) => cat.id === column.category);
              return (
                <div className="board-col" key={column.category}>
                  <h3 style={{ background: category.headingBg }}>{category.label}</h3>
                  <ul>
                    {column.ids.map((id) => {
                      const item = MENU_BY_ID[id];
                      return (
                        <li className="board-row" key={id}>
                          <span className="board-row-name">{item.name}</span>
                          <span className="board-row-dots" aria-hidden="true" />
                          <span className="board-row-price">{formatRupiah(item.price)}</span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              );
            })}
          </div>

          <p className="board-foot">
            <Bowl size={17} />
            Harga per porsi. Semua bisa dicampur dalam satu mangkuk.
          </p>
        </div>
      </section>
    </div>
  );
}
