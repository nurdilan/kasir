import { BROTHS, ORDER_TYPES, PAYMENTS, SPICE_LEVELS } from '../data/menu.js';

export const formatRupiah = (value) =>
  `Rp${new Intl.NumberFormat('id-ID').format(Number(value) || 0)}`;

export const sumTotal = (lines) =>
  lines.reduce((total, line) => total + line.price * line.qty, 0);

export const sumQty = (lines) => lines.reduce((total, line) => total + line.qty, 0);

export function normalizePhone(value) {
  let digits = String(value || '').replace(/\D/g, '');
  if (digits.startsWith('0')) digits = `62${digits.slice(1)}`;
  else if (digits.startsWith('8')) digits = `62${digits}`;
  return digits;
}

export function validateCheckout(order) {
  const errors = {};

  if (!order.name.trim() || order.name.trim().length < 2) {
    errors.name = 'Tulis nama pemesan, minimal 2 huruf.';
  }

  const phoneDigits = order.phone.replace(/\D/g, '');
  if (!phoneDigits) {
    errors.phone = 'Nomor WhatsApp wajib diisi.';
  } else if (phoneDigits.length < 9 || phoneDigits.length > 15) {
    errors.phone = 'Masukkan nomor WhatsApp yang valid, 9–15 digit.';
  }

  if (order.orderType === 'delivery' && order.address.trim().length < 8) {
    errors.address = 'Tulis alamat lengkap, patokan, dan nomor rumah.';
  }

  return errors;
}

export function makeOrderCode() {
  const random = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `SB-${random}`;
}

export function buildOrderMessage({ order, lines, code }) {
  const isian = lines.filter((line) => line.category !== 'minuman');
  const minuman = lines.filter((line) => line.category === 'minuman');
  const spice = SPICE_LEVELS.find((item) => item.level === Number(order.spice)) || SPICE_LEVELS[2];
  const broth = BROTHS.find((item) => item.id === order.broth) || BROTHS[0];
  const orderType = ORDER_TYPES.find((item) => item.id === order.orderType) || ORDER_TYPES[0];
  const payment = PAYMENTS.find((item) => item.id === order.payment) || PAYMENTS[0];
  const total = sumTotal(lines);
  const isDelivery = orderType.id === 'delivery';

  const message = [
    'Halo Seblak Sareup! Saya mau pesan seblak prasmanan.',
    '',
    `*KODE PESANAN:* ${code}`,
    `*Nama:* ${order.name.trim()}`,
    `*No. WhatsApp:* ${order.phone.trim()}`,
    `*Cara terima:* ${orderType.label}`,
  ];

  if (isDelivery) {
    message.push(`*Alamat:* ${order.address.trim().replace(/\s+/g, ' ')}`);
  }

  message.push('', '*ISIAN SEBLAK*');
  isian.forEach((line) => {
    message.push(`- ${line.name} x${line.qty} = ${formatRupiah(line.price * line.qty)}`);
  });

  message.push('', '*ATURAN RASA*');
  message.push(`- Level pedas ${spice.level}: ${spice.name}`);
  message.push(`- Kuah: ${broth.name}`);

  if (minuman.length) {
    message.push('', '*MINUMAN*');
    minuman.forEach((line) => {
      message.push(`- ${line.name} x${line.qty} = ${formatRupiah(line.price * line.qty)}`);
    });
  }

  if (order.notes.trim()) {
    message.push('', `*Catatan:* ${order.notes.trim()}`);
  }

  message.push('', `*Pembayaran:* ${payment.label}`);
  message.push(
    `*TOTAL: ${formatRupiah(total)}*${isDelivery ? ' (belum termasuk ongkir)' : ''}`,
  );
  message.push('');
  message.push(
    isDelivery
      ? 'Mohon info ongkir dan konfirmasi pesanannya. Terima kasih!'
      : 'Mohon konfirmasi pesanannya. Terima kasih!',
  );

  return message.join('\n');
}
