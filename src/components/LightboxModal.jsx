import { useEffect } from 'react';

export default function LightboxModal({ state, onClose, onStep }) {
  const { items, index } = state;
  const current = items[index];

  useEffect(() => {
    if (!current) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && items.length > 1) onStep(-1);
      if (e.key === 'ArrowRight' && items.length > 1) onStep(1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [current, items.length, onClose, onStep]);

  if (!current) return null;

  return (
    <div
      className="zoom-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={current.title}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="zoom-top">
        <span>
          {current.title}
          {current.meta ? ` — ${current.meta}` : ''}
        </span>
        <div className="zoom-actions">
          {items.length > 1 && (
            <>
              <button type="button" onClick={() => onStep(-1)}>
                ← Anterior
              </button>
              <button type="button" onClick={() => onStep(1)}>
                Siguiente →
              </button>
            </>
          )}
          <button type="button" onClick={onClose}>
            Cerrar (Esc)
          </button>
        </div>
      </div>

      <img className="zoom-img" src={current.src} alt={current.title} />
    </div>
  );
}
