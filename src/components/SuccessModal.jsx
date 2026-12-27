import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { Check, Close, WhatsAppIcon } from './Icons.jsx';
import { formatRupiah } from '../lib/order.js';

export default function SuccessModal({ code, total, waUrl, paymentLabel, onClose }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    dialogRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
        return;
      }
      if (event.key !== 'Tab') return;

      const focusable = dialogRef.current?.querySelectorAll('a[href], button:not([disabled])');
      if (!focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      if (previousFocus && typeof previousFocus.focus === 'function') previousFocus.focus();
    };
  }, [onClose]);

  return createPortal(
    <div
      className="modal-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="success-title"
        aria-describedby="success-desc"
        tabIndex={-1}
        ref={dialogRef}
      >
        <button type="button" className="modal-close" onClick={onClose} aria-label="Tutup dialog">
          <Close size={18} />
        </button>

        <div className="modal-check" aria-hidden="true">
          <Check size={30} />
        </div>
        <p className="script-label">Tinggal satu ketukan</p>
        <h2 id="success-title">Pesanan siap dikirim.</h2>
        <p id="success-desc">
          Tab WhatsApp sudah dibuka. Tekan tombol kirim di chat supaya pesananmu masuk ke admin.
        </p>

        <dl className="modal-recap">
          <dt>Kode pesanan</dt>
          <dd>{code}</dd>
          <dt>Total</dt>
          <dd>{formatRupiah(total)}</dd>
          <dt>Pembayaran</dt>
          <dd>{paymentLabel}</dd>
        </dl>

        <a href={waUrl} target="_blank" rel="noopener noreferrer" className="btn btn-wa btn-block">
          <WhatsAppIcon size={19} />
          Buka WhatsApp lagi
        </a>
        <button type="button" className="btn btn-ghost btn-block" onClick={onClose}>
          Ubah pesanan
        </button>
        <p className="modal-hint">Kalau WhatsApp tidak terbuka otomatis, tekan tombol hijau di atas.</p>
      </div>
    </div>,
    document.body,
  );
}
