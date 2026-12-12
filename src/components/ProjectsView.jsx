import { useCallback, useEffect, useState } from 'react';
import { PROFILE, PROJECTS, PROJECT_FILTERS } from '../data/portfolioData';
import ProjectInteractiveDemo from './ProjectInteractiveDemo';

export default function ProjectsView({
  initialProjectId,
  playing,
  onToggleMusic,
}) {
  const [filter, setFilter] = useState('all');
  const [selectedId, setSelectedId] = useState(
    initialProjectId || PROJECTS[0].id
  );

  useEffect(() => {
    if (initialProjectId) {
      setFilter('all');
      setSelectedId(initialProjectId);
    }
  }, [initialProjectId]);

  const list =
    filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  const activeIndex = Math.max(
    0,
    list.findIndex((p) => p.id === selectedId)
  );
  const current = list[activeIndex] || list[0];

  const handleFilter = (nextFilter) => {
    setFilter(nextFilter);
    const nextList =
      nextFilter === 'all'
        ? PROJECTS
        : PROJECTS.filter((p) => p.category === nextFilter);
    if (nextList.length && !nextList.some((p) => p.id === selectedId)) {
      setSelectedId(nextList[0].id);
    }
  };

  const stepProject = useCallback(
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
      if (e.key === 'ArrowLeft') stepProject(-1);
      if (e.key === 'ArrowRight') stepProject(1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [stepProject]);

  return (
    <section className="split-view" aria-label="Proyectos">
      <div className="split-list-col">
        <div className="split-list-head">
          <h2 className="split-list-label">Proyectos</h2>
          <div className="inline-filters">
            {PROJECT_FILTERS.map((f) => (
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
          {list.map((proj) => {
            const selected = current && proj.id === current.id;
            return (
              <li key={proj.id}>
                <button
                  type="button"
                  className={`index-row-btn ${selected ? 'is-selected' : ''}`}
                  onClick={() => setSelectedId(proj.id)}
                >
                  <span className="index-row-title">{proj.title}</span>
                  <span className="index-row-sub">{proj.stack}</span>
                </button>
              </li>
            );
          })}
        </ul>

        <div className="split-list-foot">
          <a
            className="u-link"
            href={PROFILE.contact.reposUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Ver todos mis repositorios en GitHub
          </a>
        </div>
      </div>

      {current && (
        <article
          key={current.id}
          className="split-detail-col detail-stage"
        >
          <div className="detail-topbar">
            <span>
              Proyecto {activeIndex + 1} de {list.length} · {current.origin}
            </span>
            {list.length > 1 && (
              <div className="step-links" title="También puedes usar las flechas ← y →">
                <button type="button" onClick={() => stepProject(-1)}>
                  anterior
                </button>
                <button type="button" onClick={() => stepProject(1)}>
                  siguiente
                </button>
              </div>
            )}
          </div>

          <h1 className="page-title">{current.title}</h1>
          <p className="detail-stack-line">{current.stack}</p>

          <hr className="ink-rule" />

          <div className="project-two-col">
            <div>
              <p className="detail-prose" style={{ marginBottom: '10px', fontSize: '14.2px' }}>
                {current.summary}
              </p>

              {current.highlights?.length > 0 && (
                <>
                  <h2 className="note-heading">Qué implementa y qué practiqué</h2>
                  <ul className="plain-ul" style={{ marginBottom: '14px', fontSize: '12.9px' }}>
                    {current.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </>
              )}

              <a
                className="solid-btn"
                href={current.repo}
                target="_blank"
                rel="noopener noreferrer"
              >
                Ir al repositorio en GitHub
              </a>
            </div>

            <div>
              <ProjectInteractiveDemo
                project={current}
                playing={playing}
                onToggleMusic={onToggleMusic}
              />

              <dl className="proj-specs">
                <div className="proj-spec-row">
                  <dt>Tecnologías</dt>
                  <dd>{current.stack}</dd>
                </div>
                <div className="proj-spec-row">
                  <dt>Contexto</dt>
                  <dd>{current.origin}</dd>
                </div>
                <div className="proj-spec-row">
                  <dt>Estado</dt>
                  <dd>{current.status}</dd>
                </div>
                <div className="proj-spec-row">
                  <dt>Repositorio</dt>
                  <dd>
                    <a
                      className="u-link"
                      href={current.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      github.com/{current.repoShort}
                    </a>
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </article>
      )}
    </section>
  );
}
