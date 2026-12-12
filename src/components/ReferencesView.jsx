import { useEffect, useState } from 'react';
import { EXTRA_HOBBIES, REFERENCES, asset } from '../data/portfolioData';

export default function ReferencesView({
  motionOn,
  playing,
  onToggleMusic,
  onOpenZoom,
}) {
  const [selectedId, setSelectedId] = useState(REFERENCES[0].id);
  const index = Math.max(
    0,
    REFERENCES.findIndex((r) => r.id === selectedId)
  );
  const current = REFERENCES[index] || REFERENCES[0];

  useEffect(() => {
    const onKey = (e) => {
      const tag = e.target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (document.querySelector('.zoom-backdrop')) return;
      if (e.key === 'ArrowLeft') {
        const next = (index - 1 + REFERENCES.length) % REFERENCES.length;
        setSelectedId(REFERENCES[next].id);
      }
      if (e.key === 'ArrowRight') {
        const next = (index + 1) % REFERENCES.length;
        setSelectedId(REFERENCES[next].id);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [index]);

  const openArt = () => {
    const items = REFERENCES.map((r) => ({
      src: asset(r.image),
      title: r.title,
      meta: r.kind,
    }));
    onOpenZoom(items, index);
  };

  return (
    <section className="split-view" aria-label="Gustos y referencias">
      <div className="split-list-col">
        <div className="split-list-head">
          <h2 className="split-list-label">Gustos y referencias</h2>
          <span className="index-row-sub">Fuera de la terminal</span>
        </div>

        <ul className="index-rows">
          {REFERENCES.map((ref) => {
            const selected = ref.id === current.id;
            return (
              <li key={ref.id}>
                <button
                  type="button"
                  className={`index-row-btn ${selected ? 'is-selected' : ''}`}
                  onClick={() => setSelectedId(ref.id)}
                >
                  <span className="index-row-title">{ref.label}</span>
                  <span className="index-row-sub">{ref.kind}</span>
                </button>
              </li>
            );
          })}
        </ul>

        <div className="side-filler-block">
          <h3 className="side-filler-title">También disfruto</h3>
          <ul className="plain-ul" style={{ fontSize: '12px' }}>
            {EXTRA_HOBBIES.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>

          {motionOn && (
            <div className="azu-corner" style={{ marginTop: '10px' }}>
              <img src={asset('img/azupenguin.gif')} alt="" aria-hidden="true" />
              <span>Archivo personal</span>
            </div>
          )}
        </div>
      </div>

      <article key={current.id} className="split-detail-col detail-stage">
        <div className="detail-topbar">
          <span>{current.kind}</span>
        </div>

        <h1 className="page-title">{current.title}</h1>
        {current.meta && <p className="detail-stack-line">{current.meta}</p>}
        <hr className="ink-rule" />

        <div className="ref-split-body">
          <div>
            <p className="detail-prose" style={{ marginBottom: '10px' }}>
              {current.note}
            </p>
            {current.extra && (
              <p className="home-body" style={{ marginBottom: '14px' }}>
                {current.extra}
              </p>
            )}

            {current.hasMusicCue && (
              <button
                type="button"
                className="solid-btn"
                onClick={onToggleMusic}
              >
                {playing
                  ? '❚❚ Pausar tema de Z.A.T.O.'
                  : "▶ Escuchar Let's Have A Good Day"}
              </button>
            )}
          </div>

          <div className="ref-art-frame">
            <img
              src={asset(current.image)}
              alt={current.title}
              onClick={openArt}
              title="Clic para ampliar imagen"
            />
          </div>
        </div>
      </article>
    </section>
  );
}
