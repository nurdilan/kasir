import ItemCard from '../components/ItemCard.jsx';
import PlateList from '../components/PlateList.jsx';
import MobileBar from '../components/MobileBar.jsx';
import { ArrowRight } from '../components/Icons.jsx';
import { ISIAN_CATEGORIES, MENU } from '../data/menu.js';
import { formatRupiah, sumQty } from '../lib/order.js';

export default function ItemsPage({
  order,
  setItemQty,
  isianLines,
  isianSubtotal,
  isianCount,
  go,
}) {
  const jumpTo = (id) => {
    const section = document.getElementById(`kategori-${id}`);
    if (!section) return;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    section.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
  };

  const canNext = isianCount > 0;

  return (
    <div className="page builder-page page-enter">
      <div className="container">
        <header className="page-head">
          <p className="script-label">Rak prasmanan</p>
          <h1>
            Pilih isian, <span className="marker-yellow">sesuka perut.</span>
          </h1>
          <p>
            Centang satu per satu. Semua harga dihitung per porsi, jadi campur sebanyak yang kamu
            mau. Klik lagi kartu yang sudah dipilih untuk menghapusnya.
          </p>
          <div className="jump-row" aria-label="Lompat ke kategori">
            {ISIAN_CATEGORIES.map((category) => {
              const count = MENU.filter((item) => item.category === category.id).length;
              return (
                <button
                  key={category.id}
                  type="button"
                  className="jump-chip"
                  onClick={() => jumpTo(category.id)}
                >
                  {category.label}
                  <span>{count}</span>
                </button>
              );
            })}
          </div>
        </header>

        <div className="builder-layout">
          <div className="builder-main">
            {ISIAN_CATEGORIES.map((category) => {
              const items = MENU.filter((item) => item.category === category.id);
              return (
                <section
                  className="menu-section"
                  id={`kategori-${category.id}`}
                  key={category.id}
                  aria-labelledby={`judul-${category.id}`}
                >
                  <div className="menu-section-head">
                    <div>
                      <h2 id={`judul-${category.id}`}>
                        <span className="heading-mark" style={{ background: category.headingBg }}>
                          {category.heading}
                        </span>
                      </h2>
                      <p>{category.note}</p>
                    </div>
                    <span className="section-count">{items.length} pilihan</span>
                  </div>
                  <div className="item-grid">
                    {items.map((item) => (
                      <ItemCard
                        key={item.id}
                        item={item}
                        qty={order.items[item.id] || 0}
                        onChange={setItemQty}
                      />
                    ))}
                  </div>
                </section>
              );
            })}
          </div>

          <aside className="plate-aside" aria-label="Ringkasan piring">
            <div className="plate-card">
              <div className="plate-card-head">
                <h2>Piring kamu</h2>
                <span className="count-pill">{isianCount} porsi</span>
              </div>
              <PlateList lines={isianLines} />
              {isianLines.length > 0 && (
                <div className="plate-total">
                  <span>Subtotal isian</span>
                  <strong>{formatRupiah(isianSubtotal)}</strong>
                </div>
              )}
              <button
                type="button"
                className="btn btn-primary btn-block"
                disabled={!canNext}
                onClick={() => go('spice')}
              >
                Lanjut atur pedas
                <ArrowRight size={19} />
              </button>
              {!canNext && <p className="plate-hint">Pilih minimal satu isian dulu, ya.</p>}
              {canNext && <p className="plate-micro">Minuman diatur di langkah berikutnya.</p>}
            </div>
          </aside>
        </div>
      </div>

      <MobileBar
        info={canNext ? `${isianCount} porsi dipilih` : 'Pilih minimal 1 isian'}
        total={formatRupiah(isianSubtotal)}
        cta="Lanjut"
        onClick={() => go('spice')}
        disabled={!canNext}
      />
    </div>
  );
}
