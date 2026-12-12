import { useCallback, useEffect, useState } from 'react';
import {
  CERTIFICATES,
  CERT_FILTERS,
  CERTS_IN_PROGRESS,
  asset,
} from '../data/portfolioData';

export default function CertificatesView({ onOpenZoom }) {
  const [filter, setFilter] = useState('all');
  const [selectedId, setSelectedId] = useState(CERTIFICATES[0].id);

  const list =
    filter === 'all'
      ? CERTIFICATES
      : CERTIFICATES.filter((c) => c.category === filter);

  const activeIndex = Math.max(
    0,
    list.findIndex((c) => c.id === selectedId)
  );
  const current = list[activeIndex] || list[0];

  const handleFilter = (nextFilter) => {
    setFilter(nextFilter);
    const nextList =
      nextFilter === 'all'
        ? CERTIFICATES
        : CERTIFICATES.filter((c) => c.category === nextFilter);
    if (nextList.length && !nextList.some((c) => c.id === selectedId)) {
      setSelectedId(nextList[0].id);
    }
  };

  const stepCert = useCallback(
    (delta) => {
      if (!list.length) return;
      const next = (activeIndex + delta + list.length) % list.length;
      setSelectedId(list[next].id);
    },
    [activeIndex, list]
  );

  useEffect(() => {
    const onKey = (e) => {
      const tag = e.target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (document.querySelector('.zoom-backdrop')) return;
      if (e.key === 'ArrowLeft') stepCert(-1);
      if (e.key === 'ArrowRight') stepCert(1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [stepCert]);

  const openFullZoom = () => {
    if (!current) return;
    const items = list.map((c) => ({
      src: asset(c.image),
      title: c.title,
      meta: `${c.issuer} · ${c.date}`,
    }));
    onOpenZoom(items, activeIndex);
  };

  return (
    <section className="split-view" aria-label="Certificados">
      <div className="split-list-col">
        <div className="split-list-head">
          <h2 className="split-list-label">Certificados</h2>
          <div className="inline-filters">
            {CERT_FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                className={`inline-filter ${filter === f.id ? 'is-active' : ''}`}
                onClick={() => handleFilter(f.id)}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <ul className="index-rows">
          {list.map((cert) => {
            const selected = current && cert.id === current.id;
            return (
              <li key={cert.id}>
                <button
                  type="button"
                  className={`index-row-btn ${selected ? 'is-selected' : ''}`}
                  onClick={() => setSelectedId(cert.id)}
                >
                  <span className="index-row-title">{cert.shortTitle}</span>
                  <span className="index-row-sub">
                    {cert.issuer} · {cert.date}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>

        <div className="side-filler-block">
          <h3 className="side-filler-title">En proceso</h3>
          <ul className="plain-ul" style={{ fontSize: '12px' }}>
            {CERTS_IN_PROGRESS.map((c) => (
              <li key={c.title}>
                <strong>{c.title}</strong> — {c.detail}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {current && (
        <article
          key={current.id}
          className="split-detail-col detail-stage"
        >
          <div className="detail-topbar">
            <span>
              {current.issuer} · {current.date}
              {current.credentialId ? ` · Folio: ${current.credentialId}` : ''}
            </span>
            <div className="step-links">
              {current.verifyUrl && (
                <a
                  className="u-link"
                  href={current.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Verificar credencial
                </a>
              )}
              <button type="button" className="u-link" onClick={openFullZoom}>
                Ampliar imagen
              </button>
              {list.length > 1 && (
                <>
                  <button type="button" onClick={() => stepCert(-1)}>
                    ant.
                  </button>
                  <button type="button" onClick={() => stepCert(1)}>
                    sig.
                  </button>
                </>
              )}
            </div>
          </div>

          <h1 className="page-title">{current.title}</h1>
          {current.topics && (
            <p className="cert-topics-line">{current.topics}</p>
          )}

          <button
            type="button"
            className={`doc-stage ${
              current.kind === 'badge' ? 'is-badge-stage' : ''
            }`}
            onClick={openFullZoom}
            title="Clic para abrir a pantalla completa"
          >
            <img src={asset(current.image)} alt={current.title} />
          </button>
        </article>
      )}
    </section>
  );
}
