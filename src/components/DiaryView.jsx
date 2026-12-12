import { useState } from 'react';
import { DIARY_ENTRIES, DIARY_FILTERS, asset } from '../data/portfolioData';

export default function DiaryView({ motionOn }) {
  const [topic, setTopic] = useState('all');
  const [query, setQuery] = useState('');

  const q = query.trim().toLowerCase();
  const entries = DIARY_ENTRIES.filter((entry) => {
    const okTopic = topic === 'all' || entry.topic === topic;
    const okQuery =
      !q ||
      entry.text.toLowerCase().includes(q) ||
      entry.date.toLowerCase().includes(q) ||
      (entry.topicLabel && entry.topicLabel.toLowerCase().includes(q));
    return okTopic && okQuery;
  });

  return (
    <section className="diary-page" aria-labelledby="diary-title">
      <div className="diary-top">
        <div>
          <h1 className="page-title" id="diary-title">
            Bitácora de desarrollo (Ori&apos;s Dev Diary)
          </h1>
          <p className="page-subtitle">
            Retos técnicos, configuraciones de entorno y notas de lo que voy aprendiendo en clases o ajustando en mi sistema.
          </p>
        </div>

        <div className="diary-top-right">
          <span className="index-row-sub">
            {entries.length} de {DIARY_ENTRIES.length} apuntes
          </span>
          {motionOn && (
            <img
              className="diary-lain-icon"
              src={asset('img/lain.gif')}
              alt=""
              aria-hidden="true"
            />
          )}
        </div>
      </div>

      <div className="diary-bar">
        <div className="inline-filters">
          {DIARY_FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              className={`inline-filter ${topic === f.id ? 'is-active' : ''}`}
              onClick={() => setTopic(f.id)}
            >
              {f.label}
            </button>
          ))}
        </div>

        <input
          type="search"
          className="line-input"
          placeholder="Buscar en la bitácora..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Buscar en la bitácora"
        />
      </div>

      <div className="diary-entries-scroll">
        {entries.map((entry) => (
          <article key={entry.id} className="diary-line">
            <div>
              <time className="diary-stamp">{entry.date}</time>
              {entry.topicLabel && (
                <span className="diary-topic-sub">{entry.topicLabel}</span>
              )}
            </div>
            <p className="diary-entry-text">{entry.text}</p>
          </article>
        ))}

        {entries.length === 0 && (
          <p className="home-body" style={{ paddingTop: '16px' }}>
            Sin resultados para ese filtro.{' '}
            <button
              type="button"
              className="u-link"
              onClick={() => {
                setTopic('all');
                setQuery('');
              }}
            >
              Ver todas las entradas
            </button>
          </p>
        )}
      </div>
    </section>
  );
}
