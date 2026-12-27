import { useCallback, useRef, useState } from 'react';
import PlateList from '../components/PlateList.jsx';
import MobileBar from '../components/MobileBar.jsx';
import SuccessModal from '../components/SuccessModal.jsx';
import {
  ArrowRight,
  Bag,
  Bank,
  Bowl,
  Cash,
  Info,
  QrCode,
  Scooter,
  WhatsAppIcon,
} from '../components/Icons.jsx';
import { whatsappLink } from '../config.js';
import { BROTHS, ORDER_TYPES, PAYMENTS, SPICE_LEVELS } from '../data/menu.js';
import {
  buildOrderMessage,
  formatRupiah,
  makeOrderCode,
  validateCheckout,
} from '../lib/order.js';

const TYPE_ICONS = { bag: Bag, bowl: Bowl, scooter: Scooter };
const PAYMENT_ICONS = { cash: Cash, qris: QrCode, bank: Bank };

export default function CheckoutPage({
  order,
  updateOrder,
  allLines,
  isianCount,
  totalQty,
  total,
  go,
}) {
  const [errors, setErrors] = useState({});
  const [modalOpen, setModalOpen] = useState(false);
  const [waUrl, setWaUrl] = useState('');
  const [orderCode, setOrderCode] = useState('');
  const submitRef = useRef(null);

  const closeModal = useCallback(() => setModalOpen(false), []);

  const selectedSpice = SPICE_LEVELS.find((item) => item.level === Number(order.spice)) || SPICE_LEVELS[2];
  const selectedBroth = BROTHS.find((item) => item.id === order.broth) || BROTHS[0];
  const selectedType = ORDER_TYPES.find((item) => item.id === order.orderType) || ORDER_TYPES[0];
  const selectedPayment = PAYMENTS.find((item) => item.id === order.payment) || PAYMENTS[0];
  const isDelivery = order.orderType === 'delivery';

  const clearError = (field) => {
    setErrors((previous) => {
      if (!previous[field]) return previous;
      const next = { ...previous };
      delete next[field];
      return next;
    });
  };

  const handleField = (field, value) => {
    updateOrder({ [field]: value });
    clearError(field);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!isianCount) return;

    const nextErrors = validateCheckout(order);
    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      const firstField = ['name', 'phone', 'address'].find((field) => nextErrors[field]);
      requestAnimationFrame(() => document.getElementById(`field-${firstField}`)?.focus());
      return;
    }

    const code = makeOrderCode();
    const message = buildOrderMessage({ order, lines: allLines, code });
    const url = whatsappLink(message);

    setErrors({});
    setOrderCode(code);
    setWaUrl(url);
    setModalOpen(true);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  if (!isianCount) {
    return (
      <div className="page builder-page page-enter">
        <div className="container">
          <div className="empty-checkout">
            <div className="empty-checkout-art" aria-hidden="true">
              <Bowl size={58} />
            </div>
            <p className="script-label">Belum ada isian</p>
            <h1>Piringmu masih kosong.</h1>
            <p>
              Pilih kerupuk dan topping favoritmu dulu. Setelah itu, kamu bisa mengatur pedas,
              memilih pembayaran, dan mengirim pesanan ke WhatsApp.
            </p>
            <button type="button" className="btn btn-primary" onClick={() => go('items')}>
              Pilih isian dulu
              <ArrowRight size={19} />
            </button>
          </div>
        </div>
      </div>
    );
  }

  const payNote =
    selectedPayment.id === 'cash'
      ? `Siapkan uang tunai ${formatRupiah(total)} saat pesanan diserahkan.`
      : selectedPayment.id === 'qris'
        ? `Total ${formatRupiah(total)}. Kode QRIS dikirim admin lewat WhatsApp setelah pesanan masuk.`
        : `Total ${formatRupiah(total)}. Nomor rekening dikirim admin lewat WhatsApp setelah pesanan masuk.`;

  return (
    <div className="page builder-page page-enter">
      <div className="container">
        <header className="page-head">
          <p className="script-label">Langkah terakhir</p>
          <h1>
            Siap dikirim ke <span className="marker-yellow">WhatsApp.</span>
          </h1>
          <p>
            Isi data pemesan dan pilih cara bayar. Rincian pesananmu langsung tersusun rapi di
            chat admin, tinggal tekan kirim.
          </p>
        </header>

        <div className="builder-layout">
          <div className="builder-main">
            <form id="checkout-form" className="checkout-form" onSubmit={handleSubmit} noValidate>
              <section className="form-card" aria-labelledby="judul-data">
                <div className="form-card-head">
                  <span className="form-step" aria-hidden="true">
                    1
                  </span>
                  <div>
                    <h2 id="judul-data">Data pemesan</h2>
                    <p>Buat konfirmasi pesanan oleh admin.</p>
                  </div>
                </div>

                <div className="field-grid">
                  <div className="field">
                    <label htmlFor="field-name">Nama pemesan</label>
                    <input
                      id="field-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      placeholder="Tulis nama kamu"
                      value={order.name}
                      onChange={(event) => handleField('name', event.target.value)}
                      aria-invalid={errors.name ? 'true' : undefined}
                      aria-describedby={errors.name ? 'err-name' : undefined}
                    />
                    {errors.name && (
                      <p className="field-error" id="err-name" role="alert">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div className="field">
                    <label htmlFor="field-phone">Nomor WhatsApp</label>
                    <input
                      id="field-phone"
                      name="phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      placeholder="08xxxxxxxxxx"
                      value={order.phone}
                      onChange={(event) => handleField('phone', event.target.value)}
                      aria-invalid={errors.phone ? 'true' : undefined}
                      aria-describedby={errors.phone ? 'err-phone' : undefined}
                    />
                    {errors.phone && (
                      <p className="field-error" id="err-phone" role="alert">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <fieldset className="field-group">
                  <legend>Cara terima pesanan</legend>
                  <div className="type-grid">
                    {ORDER_TYPES.map((type) => {
                      const Icon = TYPE_ICONS[type.icon] || Bag;
                      const selected = order.orderType === type.id;
                      return (
                        <label
                          key={type.id}
                          className={`type-card ${selected ? 'is-selected' : ''}`.trim()}
                        >
                          <input
                            type="radio"
                            name="order-type"
                            className="sr-only"
                            value={type.id}
                            checked={selected}
                            onChange={() => {
                              updateOrder({ orderType: type.id });
                              clearError('address');
                            }}
                          />
                          <span className="type-icon" aria-hidden="true">
                            <Icon size={20} />
                          </span>
                          <span className="type-body">
                            <strong>{type.label}</strong>
                            <small>{type.desc}</small>
                          </span>
                          <span className="radio-mark" aria-hidden="true">
                            <ArrowRight size={12} />
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </fieldset>

                {isDelivery && (
                  <div className="field field-delivery">
                    <label htmlFor="field-address">Alamat pengiriman</label>
                    <textarea
                      id="field-address"
                      name="address"
                      rows={3}
                      autoComplete="street-address"
                      placeholder="Tulis alamat lengkap, patokan, dan nomor rumah."
                      value={order.address}
                      onChange={(event) => handleField('address', event.target.value)}
                      aria-invalid={errors.address ? 'true' : undefined}
                      aria-describedby={errors.address ? 'err-address' : 'help-address'}
                    />
                    {errors.address ? (
                      <p className="field-error" id="err-address" role="alert">
                        {errors.address}
                      </p>
                    ) : (
                      <p className="field-help" id="help-address">
                        Ongkir dihitung admin dan dikonfirmasi lewat WhatsApp.
                      </p>
                    )}
                  </div>
                )}

                <div className="field field-notes">
                  <label htmlFor="field-notes">
                    Catatan untuk dapur <span>(opsional)</span>
                  </label>
                  <textarea
                    id="field-notes"
                    name="notes"
                    rows={2}
                    placeholder="Contoh: kuah dipisah, tanpa daun bawang."
                    value={order.notes}
                    onChange={(event) => handleField('notes', event.target.value)}
                  />
                </div>
              </section>

              <section className="form-card" aria-labelledby="judul-bayar">
                <div className="form-card-head">
                  <span className="form-step" aria-hidden="true">
                    2
                  </span>
                  <div>
                    <h2 id="judul-bayar">Cara bayar</h2>
                    <p>Pembayaran dikonfirmasi admin lewat WhatsApp.</p>
                  </div>
                </div>

                <div className="pay-grid" role="radiogroup" aria-labelledby="judul-bayar">
                  {PAYMENTS.map((payment) => {
                    const Icon = PAYMENT_ICONS[payment.icon] || Cash;
                    const selected = order.payment === payment.id;
                    return (
                      <label
                        key={payment.id}
                        className={`pay-card ${selected ? 'is-selected' : ''}`.trim()}
                      >
                        <input
                          type="radio"
                          name="payment"
                          className="sr-only"
                          value={payment.id}
                          checked={selected}
                          onChange={() => updateOrder({ payment: payment.id })}
                        />
                        <span className="type-icon" aria-hidden="true">
                          <Icon size={20} />
                        </span>
                        <span className="type-body">
                          <strong>{payment.label}</strong>
                          <small>{payment.desc}</small>
                        </span>
                        <span className="radio-mark" aria-hidden="true">
                          <ArrowRight size={12} />
                        </span>
                      </label>
                    );
                  })}
                </div>

                <p className="pay-note" aria-live="polite">
                  <Info size={16} />
                  <span>{payNote}</span>
                </p>
              </section>
            </form>
          </div>

          <aside className="plate-aside" aria-label="Ringkasan pesanan">
            <div className="plate-card order-ticket">
              <div className="plate-card-head">
                <h2>Ringkasan pesanan</h2>
                <span className="count-pill">{totalQty} item</span>
              </div>

              <PlateList lines={allLines} />

              <dl className="recap-list">
                <div>
                  <dt>Level pedas</dt>
                  <dd>
                    {selectedSpice.level} · {selectedSpice.name}
                  </dd>
                </div>
                <div>
                  <dt>Kuah</dt>
                  <dd>{selectedBroth.name}</dd>
                </div>
                <div>
                  <dt>Cara terima</dt>
                  <dd>{selectedType.label}</dd>
                </div>
                <div>
                  <dt>Pembayaran</dt>
                  <dd>{selectedPayment.label}</dd>
                </div>
              </dl>

              <div className="ticket-divider" aria-hidden="true" />

              <div className="total-row">
                <span>Subtotal</span>
                <span>{formatRupiah(total)}</span>
              </div>
              {isDelivery && (
                <div className="total-row muted">
                  <span>Ongkir</span>
                  <span>Dikonfirmasi admin</span>
                </div>
              )}
              <div className="total-row grand">
                <span>Total</span>
                <span>{formatRupiah(total)}</span>
              </div>
              {isDelivery && <p className="plate-micro">Total belum termasuk ongkos kirim.</p>}

              <button
                type="submit"
                form="checkout-form"
                className="btn btn-wa btn-block"
                ref={submitRef}
              >
                <WhatsAppIcon size={19} />
                Kirim pesanan ke WhatsApp
              </button>
              <p className="plate-micro">
                Chat WhatsApp terbuka dengan rincian pesanan. Tekan kirim di chat untuk konfirmasi.
              </p>
            </div>
          </aside>
        </div>
      </div>

      <MobileBar
        info={`Total · ${totalQty} item`}
        total={formatRupiah(total)}
        cta="Kirim ke WA"
        mode="submit"
        form="checkout-form"
        wa
      />

      {modalOpen && (
        <SuccessModal
          code={orderCode}
          total={total}
          waUrl={waUrl}
          paymentLabel={selectedPayment.label}
          onClose={closeModal}
        />
      )}
    </div>
  );
}
