import { Check } from './Icons.jsx';

const STEPS = [
  { id: 'items', label: 'Pilih isian' },
  { id: 'spice', label: 'Level pedas' },
  { id: 'checkout', label: 'Pembayaran' },
];

export default function Stepper({ step, go, hasIsian = true }) {
  const currentIndex = STEPS.findIndex((item) => item.id === step);

  return (
    <div className="stepper-bar">
      <div className="container">
        <ol className="stepper" aria-label="Langkah pemesanan">
          {STEPS.map((item, index) => {
            const isActive = index === currentIndex;
            const isDone = hasIsian && index < currentIndex;
            return (
              <li key={item.id} className={`${isActive ? 'is-active' : ''} ${isDone ? 'is-done' : ''}`.trim()}>
                <button
                  type="button"
                  onClick={() => go(item.id)}
                  aria-current={isActive ? 'step' : undefined}
                >
                  <span className="step-dot" aria-hidden="true">
                    {isDone ? <Check size={15} /> : index + 1}
                  </span>
                  <span className="step-label">
                    <small>Langkah {index + 1}</small>
                    <strong>{item.label}</strong>
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
