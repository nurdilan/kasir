// Ganti nomor WhatsApp kedai di sini, atau lewat file .env: VITE_WHATSAPP_NUMBER=62812xxxxxxx
export const WHATSAPP_NUMBER = (
  import.meta.env.VITE_WHATSAPP_NUMBER || '6281219740120'
).replace(/\D/g, '');

export const STORE = {
  name: 'Seblak Sareup',
  address: 'Jl. Contoh No. 12, Bandung',
  hours: 'Setiap hari, 10.00–21.00',
  phoneDisplay: '+62 812-1974-0120',
};

export function whatsappLink(message = '') {
  const query = message ? `?text=${encodeURIComponent(message)}` : '';
  return `https://wa.me/${WHATSAPP_NUMBER}${query}`;
}
