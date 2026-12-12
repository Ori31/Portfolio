import { useEffect, useState } from 'react';
import {
  TRAJECTORY,
  TRAJECTORY_SUMMARY,
  asset,
} from '../data/portfolioData';

export default function TrajectoryView({ motionOn, onOpenZoom }) {
  const [selectedId, setSelectedId] = useState(TRAJECTORY[0].id);
  const index = Math.max(
    0,
    TRAJECTORY.findIndex((t) => t.id === selectedId)
  );
  const current = TRAJECTORY[index] || TRAJECTORY[0];

  useEffect(() => {
    const onKey = (e) => {
      const tag = e.target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (document.querySelector('.zoom-backdrop')) return;
      if (e.key === 'ArrowLeft') {
        const next = (index - 1 + TRAJECTORY.length) % TRAJECTORY.length;
        setSelectedId(TRAJECTORY[next].id);
      }
      if (e.key === 'ArrowRight') {
        const next = (index + 1) % TRAJECTORY.length;
        setSelectedId(TRAJECTORY[next].id);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [index]);

  const openPhoto = () => {
    if (!current?.image) return;
    const withImg = TRAJECTORY.filter((t) => t.image);
    const items = withImg.map((t) => ({
      src: asset(t.image),
      title: t.title,
      meta: t.caption || t.sub,
    }));
    const idx = Math.max(
      0,
      withImg.findIndex((t) => t.id === current.id)
    );
    onOpenZoom(items, idx);
  };

  return (
    <section className="split-view" aria-label="Trayectoria">
      <div className="split-list-col">
        <div className="split-list-head">
          <h2 className="split-list-label">Trayectoria</h2>
          <span className="index-row-sub">Eventos y formación</span>
        </div>

        <ul className="index-rows">
          {TRAJECTORY.map((item) => {
            const selected = item.id === current.id;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  className={`index-row-btn ${selected ? 'is-selected' : ''}`}
                  onClick={() => setSelectedId(item.id)}
                >
                  <span className="index-row-title">{item.label}</span>
                  <span className="index-row-sub">{item.sub}</span>
                </button>
              </li>
            );
          })}
        </ul>

        <div className="side-filler-block">
          <h3 className="side-filler-title">Resumen general</h3>
          <ul className="mini-kv-list">
            {TRAJECTORY_SUMMARY.map((row) => (
              <li key={row.k} className="mini-kv-row">
                <span>{row.k}</span>
                <span>{row.v}</span>
              </li>
            ))}
          </ul>

          {motionOn && (
            <div className="azu-corner" style={{ marginTop: '10px' }}>
              <img src={asset('img/lain.gif')} alt="" aria-hidden="true" />
              <span>Aprendizaje continuo</span>
            </div>
          )}
        </div>
      </div>

      <article key={current.id} className="split-detail-col detail-stage">
        <div className="detail-topbar">
          <span>{current.sub}</span>
        </div>

        <h1 className="page-title">{current.title}</h1>
        {current.role && <p className="detail-stack-line">{current.role}</p>}
        <hr className="ink-rule" />

        <p className="detail-prose" style={{ marginBottom: '10px' }}>
          {current.description}
        </p>

        {current.highlights?.length > 0 && (
          <ul className="plain-ul" style={{ marginBottom: '8px' }}>
            {current.highlights.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
        )}

        {current.focusGrid?.length > 0 && (
          <div className="focus-table-grid">
            {current.focusGrid.map((cell) => (
              <div key={cell.k} className="focus-cell">
                <span className="focus-cell-k">{cell.k}</span>
                <span className="focus-cell-v">{cell.v}</span>
              </div>
            ))}
          </div>
        )}

        {current.image && (
          <div className="story-media-wrap">
            <div className="story-photo-box">
              <img
                src={asset(current.image)}
                alt={current.caption || current.title}
                onClick={openPhoto}
                title="Clic para ampliar fotografía"
              />
            </div>
            {current.caption && (
              <p className="story-caption">{current.caption} (clic para ampliar)</p>
            )}
          </div>
        )}
      </article>
    </section>
  );
}
