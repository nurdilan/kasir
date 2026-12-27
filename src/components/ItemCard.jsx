import FoodArt from './FoodArt.jsx';
import { Check, Minus, Plus } from './Icons.jsx';
import { formatRupiah } from '../lib/order.js';

export default function ItemCard({ item, qty, onChange }) {
  const selected = qty > 0;

  return (
    <article
      className={`item-card ${selected ? 'is-selected' : ''}`.trim()}
      style={{ '--art-bg': item.tint }}
    >
      {selected && (
        <span className="item-check" aria-hidden="true">
          <Check size={14} />
        </span>
      )}

      <button
        type="button"
        className="item-pick"
        aria-pressed={selected}
        aria-label={
          selected
            ? `${item.name} sudah dipilih. Klik untuk menghapus dari piring.`
            : `Pilih ${item.name}, ${formatRupiah(item.price)} per porsi.`
        }
        onClick={() => onChange(item.id, selected ? 0 : 1)}
      >
        <span className="item-art">
          <FoodArt kind={item.art} />
        </span>
        <span className="item-info">
          <span className="item-name">{item.name}</span>
          <span className="item-desc">{item.desc}</span>
        </span>
      </button>

      <div className="item-foot">
        <span className="item-price">{formatRupiah(item.price)}</span>
        {selected ? (
          <div className="qty-stepper" role="group" aria-label={`Jumlah ${item.name}`}>
            <button
              type="button"
              className="qty-btn"
              aria-label={`Kurangi ${item.name}`}
              onClick={() => onChange(item.id, qty - 1)}
            >
              <Minus size={14} />
            </button>
            <span className="qty-val" aria-live="polite">
              {qty}
            </span>
            <button
              type="button"
              className="qty-btn"
              aria-label={`Tambah ${item.name}`}
              onClick={() => onChange(item.id, qty + 1)}
            >
              <Plus size={14} />
            </button>
          </div>
        ) : (
          <button
            type="button"
            className="item-add"
            aria-label={`Tambah ${item.name} ke piring`}
            onClick={() => onChange(item.id, 1)}
          >
            <Plus size={16} />
          </button>
        )}
      </div>
    </article>
  );
}
