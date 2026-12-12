import { useCallback, useEffect, useRef, useState } from 'react';
import { PROFILE, asset } from './data/portfolioData';
import SidebarProfile from './components/SidebarProfile';
import HomeView from './components/HomeView';
import ProjectsView from './components/ProjectsView';
import CertificatesView from './components/CertificatesView';
import TrajectoryView from './components/TrajectoryView';
import DiaryView from './components/DiaryView';
import ReferencesView from './components/ReferencesView';
import ContactView from './components/ContactView';
import LightboxModal from './components/LightboxModal';

const TABS = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'proyectos', label: 'Proyectos' },
  { id: 'certificados', label: 'Certificados' },
  { id: 'trayectoria', label: 'Trayectoria' },
  { id: 'bitacora', label: 'Bitácora' },
  { id: 'gustos', label: 'Gustos' },
  { id: 'contacto', label: 'Contacto' },
];

const VALID_IDS = new Set(TABS.map((t) => t.id));

function readInitialTab() {
  const raw = window.location.hash.replace(/^#/, '').trim();
  return VALID_IDS.has(raw) ? raw : 'inicio';
}

export default function App() {
  const [activeTab, setActiveTab] = useState(() => readInitialTab());
  const [targetProjectId, setTargetProjectId] = useState(null);
  const [mobileBioOpen, setMobileBioOpen] = useState(false);
  const [themeFlash, setThemeFlash] = useState(false);

  const [theme, setTheme] = useState(() => {
    const q = new URLSearchParams(window.location.search).get('theme');
    if (q === 'dark' || q === 'paper') return q;
    try {
      return localStorage.getItem('ori-sheet-theme') === 'dark' ? 'dark' : 'paper';
    } catch {
      return 'paper';
    }
  });

  const [motionOn, setMotionOn] = useState(() => {
    try {
      const saved = localStorage.getItem('ori-sheet-motion');
      if (saved === 'off') return false;
      if (saved === 'on') return true;
    } catch {
      /* default */
    }
    return !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  });

  const [zoom, setZoom] = useState({ items: [], index: 0 });

  const audioRef = useRef(null);
  const audioCtxRef = useRef(null);
  const analyserRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [audioCurrent, setAudioCurrent] = useState(0);
  const [audioDuration, setAudioDuration] = useState(0);
  const [volume, setVolume] = useState(0.45);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem('ori-sheet-theme', theme);
    } catch {
      /* ignore */
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.dataset.motion = motionOn ? 'on' : 'off';
    try {
      localStorage.setItem('ori-sheet-motion', motionOn ? 'on' : 'off');
    } catch {
      /* ignore */
    }
  }, [motionOn]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  useEffect(() => {
    const onHash = () => setActiveTab(readInitialTab());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const selectTab = useCallback((id) => {
    setActiveTab(id);
    setMobileBioOpen(false);
    try {
      window.history.replaceState(null, '', `#${id}`);
    } catch {
      window.location.hash = id;
    }
  }, []);

  const openProjectFromHome = useCallback(
    (projectId) => {
      setTargetProjectId(projectId);
      selectTab('proyectos');
    },
    [selectTab]
  );

  const ensureAnalyser = useCallback(() => {
    const el = audioRef.current;
    if (!el || analyserRef.current) return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const source = ctx.createMediaElementSource(el);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 64;
      analyser.smoothingTimeConstant = 0.78;
      source.connect(analyser);
      analyser.connect(ctx.destination);
      audioCtxRef.current = ctx;
      analyserRef.current = analyser;
    } catch {
      /* fallback sin analizador si el navegador lo restringe */
    }
  }, []);

  const toggleMusic = useCallback(async () => {
    const el = audioRef.current;
    if (!el) return;
    if (el.paused) {
      ensureAnalyser();
      if (audioCtxRef.current?.state === 'suspended') {
        audioCtxRef.current.resume().catch(() => {});
      }
      try {
        await el.play();
        setPlaying(true);
      } catch {
        setPlaying(false);
      }
    } else {
      el.pause();
      setPlaying(false);
    }
  }, [ensureAnalyser]);

  const seekMusic = useCallback((nextTime) => {
    setAudioCurrent(nextTime);
    if (audioRef.current && Number.isFinite(nextTime)) {
      audioRef.current.currentTime = nextTime;
    }
  }, []);

  const handleToggleTheme = () => {
    setTheme((t) => (t === 'paper' ? 'dark' : 'paper'));
    if (motionOn) {
      setThemeFlash(true);
      setTimeout(() => setThemeFlash(false), 260);
    }
  };

  const openZoom = useCallback((items, index = 0) => {
    setZoom({ items, index });
  }, []);

  const closeZoom = useCallback(() => {
    setZoom({ items: [], index: 0 });
  }, []);

  const stepZoom = useCallback((delta) => {
    setZoom((prev) => {
      if (!prev.items.length) return prev;
      return {
        ...prev,
        index: (prev.index + delta + prev.items.length) % prev.items.length,
      };
    });
  }, []);

  return (
    <>
      <audio
        ref={audioRef}
        src={asset(PROFILE.track.src)}
        loop
        preload="metadata"
        onLoadedMetadata={(e) => setAudioDuration(e.currentTarget.duration || 0)}
        onTimeUpdate={(e) => setAudioCurrent(e.currentTarget.currentTime || 0)}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />

      {motionOn && (
        <div
          className="tv-static"
          aria-hidden="true"
          style={{ backgroundImage: `url("${asset('img/Static2.gif')}")` }}
        />
      )}

      <div className="screen-frame">
        <div className="binder">
          <header className="binder-head">
            <button
              type="button"
              className="binder-brand"
              onClick={() => selectTab('inicio')}
            >
              <img
                className="binder-logo"
                src={asset(PROFILE.mascot)}
                alt="Pengo"
              />
              <span className="binder-handle">{PROFILE.handle}</span>
            </button>

            <nav className="sheet-tabs" aria-label="Secciones">
              {TABS.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    className={`sheet-tab ${isActive ? 'is-active' : ''}`}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={() => selectTab(tab.id)}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </nav>

            <div className="binder-toggles">
              <button
                type="button"
                className={`plain-toggle ${playing ? 'is-on' : ''}`}
                onClick={toggleMusic}
              >
                {playing ? '♪ pausar' : '♪ música'}
              </button>
              <button
                type="button"
                className={`plain-toggle ${motionOn ? 'is-on' : ''}`}
                onClick={() => setMotionOn((v) => !v)}
              >
                {motionOn ? 'estática: sí' : 'estática: no'}
              </button>
              <button
                type="button"
                className="plain-toggle"
                onClick={handleToggleTheme}
              >
                {theme === 'paper' ? 'modo oscuro' : 'modo claro'}
              </button>
            </div>
          </header>

          <div className={`sheet ${themeFlash ? 'is-flashing' : ''}`}>
            <div className="mobile-spine-bar">
              <span>
                {PROFILE.shortName} ({PROFILE.handle})
              </span>
              <button
                type="button"
                className="u-link"
                onClick={() => setMobileBioOpen((v) => !v)}
              >
                {mobileBioOpen ? 'ocultar perfil' : 'ver perfil y música'}
              </button>
            </div>

            <SidebarProfile
              mobileOpen={mobileBioOpen}
              playing={playing}
              current={audioCurrent}
              duration={audioDuration}
              volume={volume}
              analyserRef={analyserRef}
              motionOn={motionOn}
              onTogglePlay={toggleMusic}
              onSeek={seekMusic}
              onVolumeChange={setVolume}
            />

            <main className="workspace">
              <div key={activeTab} className="tab-stage">
                {activeTab === 'inicio' && (
                  <HomeView
                    motionOn={motionOn}
                    onSelectTab={selectTab}
                    onOpenProject={openProjectFromHome}
                  />
                )}
                {activeTab === 'proyectos' && (
                  <ProjectsView
                    initialProjectId={targetProjectId}
                    playing={playing}
                    onToggleMusic={toggleMusic}
                  />
                )}
                {activeTab === 'certificados' && (
                  <CertificatesView onOpenZoom={openZoom} />
                )}
                {activeTab === 'trayectoria' && (
                  <TrajectoryView motionOn={motionOn} onOpenZoom={openZoom} />
                )}
                {activeTab === 'bitacora' && <DiaryView motionOn={motionOn} />}
                {activeTab === 'gustos' && (
                  <ReferencesView
                    motionOn={motionOn}
                    playing={playing}
                    onToggleMusic={toggleMusic}
                    onOpenZoom={openZoom}
                  />
                )}
                {activeTab === 'contacto' && <ContactView />}
              </div>
            </main>
          </div>
        </div>
      </div>

      <LightboxModal state={zoom} onClose={closeZoom} onStep={stepZoom} />
    </>
  );
}
