import { Brand } from './Brand.jsx';
import { Bowl } from './Icons.jsx';

const NAV = [
  { id: 'welcome', label: 'Beranda' },
  { id: 'items', label: 'Pilih isian' },
  { id: 'spice', label: 'Level pedas' },
  { id: 'checkout', label: 'Pembayaran' },
];

export default function Header({ step, go, plateCount }) {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Brand onClick={() => go('welcome')} />

        <nav className="main-nav" aria-label="Navigasi utama">
          {NAV.map((item) => (
            <a
              key={item.id}
              href={item.id === 'welcome' ? '#/' : `#/${item.id === 'items' ? 'pilih-isian' : item.id === 'spice' ? 'level-pedas' : 'pembayaran'}`}
              aria-current={step === item.id ? 'page' : undefined}
              onClick={(event) => {
                event.preventDefault();
                go(item.id);
              }}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          className="plate-btn"
          onClick={() => go('checkout')}
          aria-label={`Buka piringku, ${plateCount} porsi dipilih`}
        >
          <Bowl size={20} />
          <span>Piringku</span>
          <span className="plate-btn-count">{plateCount}</span>
        </button>
      </div>
    </header>
  );
}
