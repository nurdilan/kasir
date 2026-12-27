import { useCallback, useEffect, useMemo, useState } from 'react';
import Header from './components/Header.jsx';
import Stepper from './components/Stepper.jsx';
import Footer from './components/Footer.jsx';
import WelcomePage from './pages/WelcomePage.jsx';
import ItemsPage from './pages/ItemsPage.jsx';
import SpicePage from './pages/SpicePage.jsx';
import CheckoutPage from './pages/CheckoutPage.jsx';
import { MENU, MENU_BY_ID } from './data/menu.js';
import { sumQty, sumTotal } from './lib/order.js';

const STORAGE_KEY = 'seblak-sareup-order-v1';

const STEP_ROUTE = {
  welcome: '',
  items: 'pilih-isian',
  spice: 'level-pedas',
  checkout: 'pembayaran',
};

const ROUTE_STEP = {
  '': 'welcome',
  'pilih-isian': 'items',
  'level-pedas': 'spice',
  pembayaran: 'checkout',
};

const DEFAULT_ORDER = {
  items: {},
  spice: 2,
  broth: 'kaldu',
  name: '',
  phone: '',
  orderType: 'pickup',
  address: '',
  payment: 'qris',
  notes: '',
};

function stepFromHash() {
  const slug = window.location.hash.replace(/^#\/?/, '').trim();
  return ROUTE_STEP[slug] || 'welcome';
}

function loadOrder() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    if (!saved || typeof saved !== 'object') return DEFAULT_ORDER;
    const items = {};
    if (saved.items && typeof saved.items === 'object') {
      Object.entries(saved.items).forEach(([id, qty]) => {
        if (MENU_BY_ID[id] && Number.isFinite(Number(qty)) && Number(qty) > 0) {
          items[id] = Math.min(20, Math.max(1, Math.trunc(Number(qty))));
        }
      });
    }
    return {
      ...DEFAULT_ORDER,
      ...saved,
      items,
      spice: Number.isInteger(Number(saved.spice)) && Number(saved.spice) >= 0 && Number(saved.spice) <= 5
        ? Number(saved.spice)
        : DEFAULT_ORDER.spice,
    };
  } catch {
    return DEFAULT_ORDER;
  }
}

export default function App() {
  const [step, setStep] = useState(stepFromHash);
  const [order, setOrder] = useState(loadOrder);

  useEffect(() => {
    const onHashChange = () => setStep(stepFromHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [step]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(order));
    } catch {
      // Penyimpanan lokal bisa diblokir; pesanan tetap jalan di memori.
    }
  }, [order]);

  const go = useCallback((nextStep) => {
    const target = STEP_ROUTE[nextStep] ?? '';
    window.location.hash = target ? `#/${target}` : '#/';
  }, []);

  const updateOrder = useCallback((patch) => {
    setOrder((previous) => ({ ...previous, ...patch }));
  }, []);

  const setItemQty = useCallback((id, qty) => {
    if (!MENU_BY_ID[id]) return;
    setOrder((previous) => {
      const nextItems = { ...previous.items };
      const nextQty = Math.min(20, Math.max(0, Math.trunc(Number(qty) || 0)));
      if (nextQty <= 0) delete nextItems[id];
      else nextItems[id] = nextQty;
      return { ...previous, items: nextItems };
    });
  }, []);

  const { allLines, isianLines, drinkLines, isianCount, isianSubtotal, totalQty, total } = useMemo(() => {
    const lines = MENU.filter((item) => (order.items[item.id] || 0) > 0).map((item) => ({
      ...item,
      qty: order.items[item.id],
    }));
    const isian = lines.filter((line) => line.category !== 'minuman');
    const drinks = lines.filter((line) => line.category === 'minuman');
    return {
      allLines: lines,
      isianLines: isian,
      drinkLines: drinks,
      isianCount: sumQty(isian),
      isianSubtotal: sumTotal(isian),
      totalQty: sumQty(lines),
      total: sumTotal(lines),
    };
  }, [order.items]);

  const plateCount = isianCount + sumQty(drinkLines);

  return (
    <div className="app">
      <a className="skip-link" href="#konten">
        Lewati ke konten
      </a>
      <Header step={step} go={go} plateCount={plateCount} />
      {step !== 'welcome' && <Stepper step={step} go={go} hasIsian={isianCount > 0} />}

      <main id="konten">
        {step === 'welcome' && <WelcomePage go={go} />}
        {step === 'items' && (
          <ItemsPage
            order={order}
            setItemQty={setItemQty}
            isianLines={isianLines}
            isianSubtotal={isianSubtotal}
            isianCount={isianCount}
            go={go}
          />
        )}
        {step === 'spice' && (
          <SpicePage
            order={order}
            updateOrder={updateOrder}
            setItemQty={setItemQty}
            allLines={allLines}
            isianCount={isianCount}
            totalQty={totalQty}
            total={total}
            go={go}
          />
        )}
        {step === 'checkout' && (
          <CheckoutPage
            order={order}
            updateOrder={updateOrder}
            allLines={allLines}
            isianCount={isianCount}
            totalQty={totalQty}
            total={total}
            go={go}
          />
        )}
      </main>

      {step === 'welcome' && <Footer />}
    </div>
  );
}
