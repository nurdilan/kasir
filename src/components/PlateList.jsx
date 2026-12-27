import { Bowl } from './Icons.jsx';
import { formatRupiah } from '../lib/order.js';

export default function PlateList({
  lines,
  emptyTitle = 'Piringmu masih kosong',
  emptyText = 'Pilih kerupuk atau topping, nanti muncul di sini.',
}) {
  if (!lines.length) {
    return (
      <div className="plate-empty">
        <Bowl size={46} />
        <strong>{emptyTitle}</strong>
        <p>{emptyText}</p>
      </div>
    );
  }

  return (
    <ul className="plate-list">
      {lines.map((line) => (
        <li key={line.id}>
          <span className="plate-line-name">{line.name}</span>
          <span className="plate-line-qty">×{line.qty}</span>
          <span className="plate-line-price">{formatRupiah(line.price * line.qty)}</span>
        </li>
      ))}
    </ul>
  );
}
