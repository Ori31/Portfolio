import {
  CERTIFICATES,
  DIARY_ENTRIES,
  PROFILE,
  PROJECTS,
  asset,
} from '../data/portfolioData';

export default function HomeView({ motionOn, onSelectTab, onOpenProject }) {
  const latestNote = DIARY_ENTRIES[0];
  const featuredProjects = PROJECTS.slice(0, 3);

  return (
    <section className="home-spread" aria-labelledby="home-title">
      <div className="home-main">
        <h1 className="page-title" id="home-title">
          {PROFILE.introTitle}
        </h1>
        <p className="home-lead">{PROFILE.introLead}</p>
        <p className="home-body">{PROFILE.introBody}</p>

        <div className="areas-section">
          <h2 className="note-heading">Áreas en las que me desenvuelvo</h2>
          <div className="areas-grid">
            {PROFILE.studyAreas.map((area) => (
              <div key={area.title} className="area-cell">
                <h3 className="area-title">{area.title}</h3>
                <p className="area-desc">{area.desc}</p>
                <span className="area-tools">{area.tools}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="home-mascot-note">
          {motionOn && (
            <>
              <img
                className="home-pengu"
                src={asset(PROFILE.danceGif)}
                alt=""
                aria-hidden="true"
              />
              <img
                className="home-pat"
                src={asset(PROFILE.patGif)}
                alt=""
                aria-hidden="true"
              />
            </>
          )}
          <p>
            <strong>{PROJECTS.length}</strong> repos públicos ·{' '}
            <strong>{CERTIFICATES.length}</strong> certificados ·{' '}
            <strong>2</strong> en curso · <strong>{PROFILE.os}</strong> como sistema diario.
          </p>
        </div>
      </div>

      <div className="home-notes">
        <div>
          <h2 className="note-heading">Estado actual</h2>
          <div className="status-sheet">
            {'{'}
            {PROFILE.statusJson.map(([k, v], i) => (
              <div key={k} style={{ paddingLeft: '12px' }}>
                <span className="status-k">&quot;{k}&quot;</span>:{' '}
                <span className="status-v">{v}</span>
                {i < PROFILE.statusJson.length - 1 ? ',' : ''}
              </div>
            ))}
            {'}'}
          </div>
        </div>

        <div>
          <h2 className="note-heading">En qué ando ahorita</h2>
          <ul className="plain-ul">
            {PROFILE.currentFocus.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </div>

        <hr className="ink-rule" />

        <div>
          <h2 className="note-heading">Proyectos destacados</h2>
          <ul className="featured-proj-list">
            {featuredProjects.map((p) => (
              <li key={p.id} className="featured-proj-row">
                <button
                  type="button"
                  className="u-link"
                  onClick={() => onOpenProject(p.id)}
                >
                  {p.title}
                </button>
                <span className="featured-proj-stack">{p.stack}</span>
              </li>
            ))}
          </ul>
        </div>

        <hr className="ink-rule" />

        {latestNote && (
          <div>
            <h2 className="note-heading">Último apunte en bitácora</h2>
            <span className="latest-diary-date">
              {latestNote.date} — {latestNote.topicLabel}
            </span>
            <p className="latest-diary-excerpt">{latestNote.text}</p>
            <button
              type="button"
              className="u-link"
              onClick={() => onSelectTab('bitacora')}
            >
              Ver las {DIARY_ENTRIES.length} entradas de la bitácora
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
