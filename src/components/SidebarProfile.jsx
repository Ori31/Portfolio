import { useEffect, useRef, useState } from 'react';
import { PROFILE, asset } from '../data/portfolioData';

function formatTime(sec) {
  if (!Number.isFinite(sec) || sec < 0) return '00:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export default function SidebarProfile({
  mobileOpen,
  playing,
  current,
  duration,
  volume,
  analyserRef,
  motionOn,
  onTogglePlay,
  onSeek,
  onVolumeChange,
}) {
  const [altPhoto, setAltPhoto] = useState(false);
  const [flipping, setFlipping] = useState(false);
  const [copied, setCopied] = useState(false);
  const canvasRef = useRef(null);

  const handlePhotoSwap = () => {
    setFlipping(true);
    setAltPhoto((v) => !v);
    setTimeout(() => setFlipping(false), 330);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1700);
    } catch {
      window.location.href = `mailto:${PROFILE.contact.email}`;
    }
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let rafId = 0;
    const bars = 24;
    const data = new Uint8Array(32);

    const draw = () => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      const isDark = document.documentElement.dataset.theme === 'dark';
      const activeColor = isDark ? '#d26b82' : '#96134e';
      const idleColor = isDark ? '#524848' : '#b2a69b';

      const analyser = analyserRef?.current;
      if (playing && motionOn && analyser) {
        analyser.getByteFrequencyData(data);
        const step = Math.floor(w / bars);
        const barW = Math.max(2, step - 2);
        for (let i = 0; i < bars; i += 1) {
          const val = data[i % data.length] || 0;
          const barH = Math.max(2, Math.round((val / 255) * (h - 2)));
          ctx.fillStyle = i % 3 === 0 ? (isDark ? '#65aeb0' : '#1f787b') : activeColor;
          ctx.fillRect(i * step, h - barH, barW, barH);
        }
        rafId = requestAnimationFrame(draw);
      } else {
        const step = Math.floor(w / bars);
        const barW = Math.max(2, step - 2);
        ctx.fillStyle = playing ? activeColor : idleColor;
        for (let i = 0; i < bars; i += 1) {
          const idleH = playing ? 3 + ((i * 5) % 6) : 2;
          ctx.fillRect(i * step, h - idleH, barW, idleH);
        }
      }
    };

    draw();
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [playing, motionOn, analyserRef]);

  return (
    <aside
      className={`spine ${mobileOpen ? 'is-mobile-open' : ''}`}
      aria-label="Perfil de Sergio Orion"
    >
      <button
        type="button"
        className={`spine-photo-btn ${flipping ? 'is-flipped' : ''}`}
        onClick={handlePhotoSwap}
        title="Clic para cambiar foto"
      >
        <img
          src={asset(altPhoto ? PROFILE.altAvatar : PROFILE.avatar)}
          alt="Sergio Orion"
        />
      </button>

      <h2 className="spine-name">{PROFILE.shortName}</h2>
      <p className="spine-sub">
        {PROFILE.age} años · {PROFILE.location}
      </p>
      <p className="spine-sub">{PROFILE.school}</p>

      <hr className="ink-rule" />

      <h3 className="spine-section-title">Stack y herramientas</h3>
      {PROFILE.skillGroups.map((g) => (
        <div key={g.label} className="spine-skill-group">
          <span className="spine-skill-k">{g.label}:</span>
          <span className="spine-skill-v">{g.items}</span>
        </div>
      ))}

      <hr className="ink-rule" />

      <h3 className="spine-section-title">Intereses</h3>
      <ul className="spine-plain-list">
        {PROFILE.interestsFlat.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      <div className="spine-bottom">
        <div className="tape-deck-box" aria-label="Reproductor de música">
          <div className="tape-top">
            <img
              className="tape-thumb"
              src={asset(PROFILE.track.cover)}
              alt="Portada Z.A.T.O."
            />
            <div className="tape-info">
              <span className="tape-track" title={PROFILE.track.title}>
                {PROFILE.track.title}
              </span>
              <span className="tape-origin">{PROFILE.track.source} · loop</span>
            </div>
          </div>

          <canvas
            ref={canvasRef}
            className="tape-viz-canvas"
            width="208"
            height="20"
            aria-hidden="true"
          />

          <div className="tape-controls">
            <button
              type="button"
              className="tape-play-btn"
              onClick={onTogglePlay}
              aria-pressed={playing}
            >
              {playing ? '❚❚ Pausar' : '▶ Sonar'}
            </button>

            <div className="tape-progress-wrap">
              <input
                type="range"
                className="tape-range"
                min="0"
                max={duration > 0 ? duration : 100}
                step="0.5"
                value={duration > 0 ? Math.min(current, duration) : 0}
                onChange={(e) => onSeek(Number(e.target.value))}
                aria-label="Posición de la pista"
              />
              <div className="tape-times">
                <span>{formatTime(current)}</span>
                <span>{duration > 0 ? formatTime(duration) : '--:--'}</span>
              </div>
            </div>
          </div>

          <div className="tape-vol-row">
            <label htmlFor="ori-vol-slider">
              Volumen ({Math.round(volume * 100)}%)
            </label>
            <input
              id="ori-vol-slider"
              type="range"
              className="tape-vol-range"
              min="0"
              max="1"
              step="0.05"
              value={volume}
              onChange={(e) => onVolumeChange(Number(e.target.value))}
            />
          </div>
        </div>

        <div className="spine-links">
          <a
            className="u-link"
            href={PROFILE.contact.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
          <a
            className="u-link"
            href={PROFILE.contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
          <button type="button" className="u-link" onClick={copyEmail}>
            {copied ? 'Copiado' : 'Correo'}
          </button>
        </div>
      </div>
    </aside>
  );
}
