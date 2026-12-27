import ItemCard from '../components/ItemCard.jsx';
import PlateList from '../components/PlateList.jsx';
import MobileBar from '../components/MobileBar.jsx';
import { BrothArt } from '../components/FoodArt.jsx';
import { ArrowRight, Bowl, Check, Chili } from '../components/Icons.jsx';
import { BROTHS, MENU, SPICE_LEVELS } from '../data/menu.js';
import { formatRupiah } from '../lib/order.js';

const DRINKS = MENU.filter((item) => item.category === 'minuman');

export default function SpicePage({
  order,
  updateOrder,
  setItemQty,
  allLines,
  isianCount,
  totalQty,
  total,
  go,
}) {
  const selectedSpice = SPICE_LEVELS.find((item) => item.level === Number(order.spice)) || SPICE_LEVELS[2];
  const selectedBroth = BROTHS.find((item) => item.id === order.broth) || BROTHS[0];
  const canNext = isianCount > 0;

  return (
    <div className="page builder-page page-enter">
      <div className="container">
        <header className="page-head">
          <p className="script-label">Atur rasa</p>
          <h1>
            Pedasnya, <span className="marker-yellow">kamu yang tentukan.</span>
          </h1>
          <p>
            Pilih satu level pedas dan satu gaya kuah. Kalau ragu, mulai dari level 2. Minuman
            boleh dikosongkan, kok.
          </p>
        </header>

        <div className="builder-layout">
          <div className="builder-main">
            <section className="config-section" aria-labelledby="judul-pedas">
              <div className="config-head">
                <div>
                  <h2 id="judul-pedas">Level pedas</h2>
                  <p>Dari tanpa cabai sampai level paling berani di kedai.</p>
                </div>
                <span className="section-count">Pilih 1</span>
              </div>
              <div className="spice-grid" role="radiogroup" aria-labelledby="judul-pedas">
                {SPICE_LEVELS.map((spice) => {
                  const selected = Number(order.spice) === spice.level;
                  const dark = spice.level === 5;
                  return (
                    <label
                      key={spice.level}
                      className={`spice-card ${selected ? 'is-selected' : ''} ${dark ? 'is-dark' : ''}`.trim()}
                      style={{ '--card-bg': spice.bg }}
                    >
                      <input
                        type="radio"
                        name="spice-level"
                        className="sr-only"
                        value={spice.level}
                        checked={selected}
                        onChange={() => updateOrder({ spice: spice.level })}
                      />
                      <span className="spice-top">
                        <span className="spice-number">{spice.level}</span>
                        <span className="radio-mark" aria-hidden="true">
                          <Check size={13} />
                        </span>
                      </span>
                      <span className="spice-name">{spice.name}</span>
                      <span className="spice-desc">{spice.desc}</span>
                      <span className="spice-chilis" aria-hidden="true">
                        {spice.level === 0 ? (
                          <span className="spice-zero">Tanpa cabai</span>
                        ) : (
                          Array.from({ length: spice.level }, (_, index) => <Chili key={index} size={15} />)
                        )}
                      </span>
                    </label>
                  );
                })}
              </div>
            </section>

            <section className="config-section" aria-labelledby="judul-kuah">
              <div className="config-head">
                <div>
                  <h2 id="judul-kuah">Kuahnya</h2>
                  <p>Pilih satu gaya kuah untuk satu mangkuk.</p>
                </div>
                <span className="section-count">Pilih 1</span>
              </div>
              <div className="broth-grid" role="radiogroup" aria-labelledby="judul-kuah">
                {BROTHS.map((broth) => {
                  const selected = order.broth === broth.id;
                  return (
                    <label key={broth.id} className={`broth-card ${selected ? 'is-selected' : ''}`.trim()}>
                      <input
                        type="radio"
                        name="broth"
                        className="sr-only"
                        value={broth.id}
                        checked={selected}
                        onChange={() => updateOrder({ broth: broth.id })}
                      />
                      <span className="broth-art" style={{ background: broth.tint }}>
                        <BrothArt kind={broth.id} />
                      </span>
                      <span className="broth-body">
                        <span className="broth-name">{broth.name}</span>
                        <span className="broth-desc">{broth.desc}</span>
                      </span>
                      <span className="radio-mark" aria-hidden="true">
                        <Check size={13} />
                      </span>
                    </label>
                  );
                })}
              </div>
            </section>

            <section className="config-section" aria-labelledby="judul-minuman">
              <div className="config-head">
                <div>
                  <h2 id="judul-minuman">Minuman pendamping</h2>
                  <p>Opsional. Biar ada yang nurunin pedas.</p>
                </div>
                <span className="section-count">Opsional</span>
              </div>
              <div className="item-grid">
                {DRINKS.map((item) => (
                  <ItemCard
                    key={item.id}
                    item={item}
                    qty={order.items[item.id] || 0}
                    onChange={setItemQty}
                  />
                ))}
              </div>
            </section>
          </div>

          <aside className="plate-aside" aria-label="Ringkasan pesanan">
            <div className="plate-card">
              <div className="plate-card-head">
                <h2>Ringkasan</h2>
                <span className="count-pill">{totalQty} item</span>
              </div>

              {canNext ? (
                <>
                  <PlateList lines={allLines} />
                  <div className="choice-recap">
                    <span>
                      <Chili size={15} />
                      Level {selectedSpice.level} · {selectedSpice.name}
                    </span>
                    <span>
                      <Bowl size={15} />
                      Kuah {selectedBroth.name.toLowerCase()}
                    </span>
                  </div>
                  <div className="plate-total">
                    <span>Total</span>
                    <strong>{formatRupiah(total)}</strong>
                  </div>
                  <button type="button" className="btn btn-primary btn-block" onClick={() => go('checkout')}>
                    Lanjut ke pembayaran
                    <ArrowRight size={19} />
                  </button>
                  <p className="plate-micro">Ongkir hanya untuk pesanan yang diantar.</p>
                </>
              ) : (
                <>
                  <PlateList
                    lines={[]}
                    emptyTitle="Belum ada isian"
                    emptyText="Tambahkan kerupuk atau topping dulu supaya bisa lanjut ke pembayaran."
                  />
                  <button type="button" className="btn btn-primary btn-block" onClick={() => go('items')}>
                    Tambah isian
                    <ArrowRight size={19} />
                  </button>
                </>
              )}
            </div>
          </aside>
        </div>
      </div>

      <MobileBar
        info={canNext ? `${totalQty} item · Level ${selectedSpice.level}` : 'Pilih isian dulu'}
        total={formatRupiah(total)}
        cta="Lanjut"
        onClick={() => go('checkout')}
        disabled={!canNext}
      />
    </div>
  );
}
