# Seblak Sareup — Website Kedai Seblak Prasmanan

Rancangan website pemesanan seblak prasmanan. Pelanggan memilih isian satu per satu,
mengatur level pedas, kuah, minuman, lalu mengirim rincian pesanan ke WhatsApp kedai.

## Halaman

1. **Beranda** (`#/`) — sambutan, cara pesan, dan intipan rak prasmanan.
2. **Pilih isian** (`#/pilih-isian`) — kerupuk & dasar, protein & olahan, sayur & jamur.
   Setiap isian bisa dipilih dan diubah jumlahnya satu per satu.
3. **Level pedas** (`#/level-pedas`) — level 0–5, gaya kuah, dan minuman opsional.
4. **Pembayaran** (`#/pembayaran`) — data pemesan, cara terima, cara bayar, ringkasan
   pesanan, lalu tombol **Kirim pesanan ke WhatsApp**.

## Menjalankan

```bash
npm install
npm run dev
```

Buka `http://localhost:3000`.

Build produksi:

```bash
npm run build
npm run preview
```

## Mengatur nomor WhatsApp

Nomor tujuan ada di `src/config.js` (default: `6281219740120`, dari nomor `081219740120`).
Ganti nilainya, atau buat file `.env`:

```bash
VITE_WHATSAPP_NUMBER=62812xxxxxxx
```

Pesanan membuka `https://wa.me/<nomor>?text=...` dengan rincian yang sudah tersusun:
kode pesanan, data pemesan, daftar isian, level pedas, kuah, minuman, catatan,
cara bayar, dan total. Pelanggan tinggal menekan tombol kirim di WhatsApp.

> Situs ini belum memproses pembayaran otomatis. Pilihan Tunai, QRIS, dan Transfer
> hanya dikirim sebagai cara bayar yang dipilih; detail pembayaran dikonfirmasi admin
> lewat WhatsApp.

## Mengubah data

- **Menu, harga, level pedas, kuah, cara terima, cara bayar:** `src/data/menu.js`
- **Alamat, jam buka, nomor tampilan:** `src/config.js`
- **Tampilan:** `src/styles.css`
- **Ilustrasi makanan:** `src/components/FoodArt.jsx` dan `src/components/HeroBowl.jsx`

Nomor WhatsApp sudah diatur ke `081219740120`. Alamat, jam buka, daftar menu, dan harga
di proyek ini masih data contoh. Ganti dengan data kedai sebelum dipakai.

## Catatan teknis

- React 19 + Vite, tanpa backend.
- Warna, font (Bricolage Grotesque, Plus Jakarta Sans, Caveat), dan ilustrasi SVG orisinal.
- Keranjang disimpan di `localStorage` browser, jadi pilihan tidak hilang saat halaman dimuat ulang.
- Rute memakai hash (`#/pilih-isian`) sehingga bisa di-hosting sebagai situs statis.
