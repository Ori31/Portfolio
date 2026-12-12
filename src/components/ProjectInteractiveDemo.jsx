import { useEffect, useState } from 'react';

const SCANLUX_MODES = {
  permisos: {
    label: '2: permisos',
    lines: [
      '$ sudo ./scanlux.sh --audit-perms',
      '[OK] /etc/passwd       0644 root:root',
      '[OK] /etc/shadow       0640 root:shadow',
      '[OK] /etc/sudoers      0440 root:root',
      '[!!] /etc/ssh/sshd_config — revisar PermitRootLogin',
    ],
  },
  nmap: {
    label: '1: red nmap',
    lines: [
      '$ sudo ./scanlux.sh --scan-lan',
      'Iniciando Nmap sobre subred local...',
      'PORT     STATE  SERVICE',
      '22/tcp   open   ssh (OpenSSH)',
      '80/tcp   closed http',
      'Escaneo completado: 1 host activo.',
    ],
  },
};

const DS_SCENES = {
  start: {
    speaker: 'Consola 3DS · Escena 01',
    text: 'La pantalla superior parpadea con estática suave. Hay una nota abierta en el escritorio.',
    choices: [
      { label: '> Leer la nota del escritorio', next: 'nota' },
      { label: '> Revisar señal de red', next: 'red' },
    ],
  },
  nota: {
    speaker: 'Consola 3DS · Nota',
    text: '"Prueba de diálogo en Lua con LovePotion: texto arriba, botones abajo en la táctil."',
    choices: [
      { label: '> Probar la otra ruta', next: 'red' },
      { label: '> Volver al inicio', next: 'start' },
    ],
  },
  red: {
    speaker: 'Consola 3DS · Señal',
    text: 'Conexión local estable. El cambio de estados y opciones corre directo en Lua.',
    choices: [
      { label: '> Leer la nota', next: 'nota' },
      { label: '> Reiniciar escena', next: 'start' },
    ],
  },
};

const CALC_KEYS = ['7', '8', '9', '/', '4', '5', '6', '*', '1', '2', '3', '-', 'C', '0', '=', '+'];

function evalSafe(expr) {
  const clean = expr.replace(/[^0-9+\-*/.]/g, '');
  if (!clean) return '0';
  try {
    // Evaluacion aritmetica acotada a digitos y operadores basicos
    const res = Function(`"use strict"; return (${clean})`)();
    if (!Number.isFinite(res)) return 'ERROR';
    return String(Math.round(res * 10000) / 10000);
  } catch {
    return 'SYNTAX ERR';
  }
}

export default function ProjectInteractiveDemo({
  project,
  playing,
  onToggleMusic,
}) {
  // 1. ScanLux streaming CLI demo
  const [scanMode, setScanMode] = useState('permisos');
  const [visibleLines, setVisibleLines] = useState(1);

  useEffect(() => {
    if (project.id !== 'scanlux') return undefined;
    setVisibleLines(1);
    const total = SCANLUX_MODES[scanMode].lines.length;
    const timer = setInterval(() => {
      setVisibleLines((n) => {
        if (n >= total) {
          clearInterval(timer);
          return n;
        }
        return n + 1;
      });
    }, 110);
    return () => clearInterval(timer);
  }, [project.id, scanMode]);

  // 2. Homebrew 3DS dual-screen demo
  const [dsNode, setDsNode] = useState('start');

  // 3. Calculadora de bolsillo funcional
  const [calcDisplay, setCalcDisplay] = useState('0');

  // 4. Casino Java CLI demo
  const [chips, setChips] = useState(500);
  const [casinoLog, setCasinoLog] = useState(
    'Saldo inicial: 500 fichas.\nElige un juego de consola para probar turno.'
  );

  // 5. Inspector de archivos (Electron / Pokemon / Multiutilidades)
  const [activeTabIdx, setActiveTabIdx] = useState(0);

  useEffect(() => {
    setActiveTabIdx(0);
  }, [project.id]);

  if (project.id === 'scanlux') {
    const lines = SCANLUX_MODES[scanMode].lines.slice(0, visibleLines);
    return (
      <div className="demo-box">
        <div className="demo-head">
          <span>demo consola — scanlux.sh</span>
          <div className="demo-tabs">
            {Object.entries(SCANLUX_MODES).map(([key, cfg]) => (
              <button
                key={key}
                type="button"
                className={`demo-act-btn ${scanMode === key ? 'is-on' : ''}`}
                onClick={() => setScanMode(key)}
              >
                {cfg.label}
              </button>
            ))}
          </div>
        </div>
        <pre className="demo-pre">{lines.join('\n')}</pre>
      </div>
    );
  }

  if (project.id === 'homebrew-3ds') {
    const scene = DS_SCENES[dsNode] || DS_SCENES.start;
    return (
      <div className="demo-box">
        <div className="demo-head">
          <span>demo interactiva — doble pantalla 3DS</span>
          <span>LovePotion · Lua</span>
        </div>
        <div className="ds-top">
          <span className="ds-tag">{scene.speaker} (400×240)</span>
          <p className="ds-line">{scene.text}</p>
        </div>
        <div className="ds-bottom">
          <span className="ds-tag">Pantalla táctil inferior (320×240)</span>
          {scene.choices.map((c) => (
            <button
              key={c.label}
              type="button"
              className="ds-choice"
              onClick={() => setDsNode(c.next)}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (project.id === 'calculadora-js') {
    const pressKey = (k) => {
      if (k === 'C') {
        setCalcDisplay('0');
        return;
      }
      if (k === '=') {
        setCalcDisplay((prev) => evalSafe(prev));
        return;
      }
      setCalcDisplay((prev) =>
        prev === '0' || prev === 'SYNTAX ERR' || prev === 'ERROR'
          ? k
          : `${prev}${k}`
      );
    };

    return (
      <div className="demo-box">
        <div className="demo-head">
          <span>demo funcional — calculadora de bolsillo</span>
          <button
            type="button"
            className="demo-act-btn"
            onClick={() => setCalcDisplay('0')}
          >
            limpiar
          </button>
        </div>
        <div className="calc-mini">
          <div className="calc-lcd">{calcDisplay}</div>
          <div className="calc-keys">
            {CALC_KEYS.map((k) => (
              <button
                key={k}
                type="button"
                className="calc-key"
                onClick={() => pressKey(k)}
              >
                {k}
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (project.id === 'casino-java') {
    const playDice = () => {
      const d1 = 1 + Math.floor(Math.random() * 6);
      const d2 = 1 + Math.floor(Math.random() * 6);
      const sum = d1 + d2;
      const delta = sum >= 8 ? 50 : -25;
      const next = Math.max(50, chips + delta);
      setChips(next);
      setCasinoLog(
        `$ java -jar CasinoTec.jar [Dados]\nTirada: [${d1}] + [${d2}] = ${sum}\n${
          delta > 0 ? '+50 fichas ganadas' : '-25 fichas'
        } | Saldo: ${next}`
      );
    };

    const playRoulette = () => {
      const num = Math.floor(Math.random() * 37);
      const win = num % 2 === 0 && num !== 0;
      const delta = win ? 60 : -30;
      const next = Math.max(50, chips + delta);
      setChips(next);
      setCasinoLog(
        `$ java -jar CasinoTec.jar [Ruleta]\nBola cayó en: ${num} (${
          num === 0 ? 'verde' : win ? 'par' : 'impar'
        })\n${delta > 0 ? '+60 fichas' : '-30 fichas'} | Saldo: ${next}`
      );
    };

    return (
      <div className="demo-box">
        <div className="demo-head">
          <span>consola java — {chips} fichas</span>
          <div className="demo-tabs">
            <button type="button" className="demo-act-btn" onClick={playDice}>
              dados
            </button>
            <button
              type="button"
              className="demo-act-btn"
              onClick={playRoulette}
            >
              ruleta
            </button>
          </div>
        </div>
        <pre className="demo-pre">{casinoLog}</pre>
      </div>
    );
  }

  if (project.id === 'reproductor-mp3') {
    const tabs = [
      {
        name: 'estructura',
        body: project.previewLines.join('\n'),
      },
      {
        name: 'main.js',
        body: '// Ventana de escritorio Electron\nnew BrowserWindow({\n  width: 420, height: 560,\n  resizable: false\n});',
      },
    ];
    return (
      <div className="demo-box">
        <div className="demo-head">
          <span>electron desktop</span>
          <div className="demo-tabs">
            {tabs.map((t, i) => (
              <button
                key={t.name}
                type="button"
                className={`demo-act-btn ${activeTabIdx === i ? 'is-on' : ''}`}
                onClick={() => setActiveTabIdx(i)}
              >
                {t.name}
              </button>
            ))}
            <button
              type="button"
              className={`demo-act-btn ${playing ? 'is-on' : ''}`}
              onClick={onToggleMusic}
            >
              {playing ? '❚❚ audio' : '▶ probar audio'}
            </button>
          </div>
        </div>
        <pre className="demo-pre">{tabs[activeTabIdx].body}</pre>
      </div>
    );
  }

  if (project.id === 'pokemon-poo') {
    const files = [
      {
        name: 'estructura',
        body: project.previewLines.join('\n'),
      },
      {
        name: 'combate',
        body: '> Turno 1: Charmander usa Ascuas\n> Polimorfismo: calcula multiplicador de tipo\n> Rival pierde 28 HP (sin excepciones)',
      },
    ];
    return (
      <div className="demo-box">
        <div className="demo-head">
          <span>arquitectura poo — java</span>
          <div className="demo-tabs">
            {files.map((f, i) => (
              <button
                key={f.name}
                type="button"
                className={`demo-act-btn ${activeTabIdx === i ? 'is-on' : ''}`}
                onClick={() => setActiveTabIdx(i)}
              >
                {f.name}
              </button>
            ))}
          </div>
        </div>
        <pre className="demo-pre">{files[activeTabIdx].body}</pre>
      </div>
    );
  }

  return (
    <div className="demo-box">
      <div className="demo-head">
        <span>{project.previewTitle}</span>
      </div>
      <pre className="demo-pre">{project.previewLines.join('\n')}</pre>
    </div>
  );
}
