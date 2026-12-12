import { useState } from 'react';
import { CONTACT_TOPICS, PROFILE, asset } from '../data/portfolioData';

export default function ContactView() {
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [asunto, setAsunto] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [copied, setCopied] = useState('');

  const copyText = async (key, text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(key);
      setTimeout(() => setCopied(''), 1700);
    } catch {
      /* ignore */
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subj = encodeURIComponent(
      `${asunto.trim() || 'Contacto desde tu portafolio'} — ${nombre.trim()}`
    );
    const body = encodeURIComponent(
      `Hola Ori,\n\nSoy ${nombre.trim()} (${email.trim()}).\n\n${mensaje.trim()}`
    );
    window.location.href = `mailto:${PROFILE.contact.email}?subject=${subj}&body=${body}`;
  };

  return (
    <section className="contact-spread" aria-labelledby="contact-title">
      <div className="contact-left">
        <h1 className="page-title" id="contact-title">
          Contáctame
        </h1>
        <p className="page-subtitle">
          Si quieres hablar sobre algún proyecto, prácticas, ciberseguridad, Linux o colaborar en código, aquí tienes mis datos directos.
        </p>

        <dl className="contact-dl">
          <div className="contact-row">
            <dt>Correo electrónico</dt>
            <dd>
              <a className="u-link" href={`mailto:${PROFILE.contact.email}`}>
                {PROFILE.contact.email}
              </a>
              <button
                type="button"
                className="u-link"
                onClick={() => copyText('mail', PROFILE.contact.email)}
              >
                {copied === 'mail' ? 'copiado' : 'copiar'}
              </button>
            </dd>
          </div>

          <div className="contact-row">
            <dt>Número de teléfono</dt>
            <dd>
              <a className="u-link" href={`tel:${PROFILE.contact.phoneHref}`}>
                {PROFILE.contact.phoneDisplay}
              </a>
              <button
                type="button"
                className="u-link"
                onClick={() => copyText('tel', PROFILE.contact.phoneDisplay)}
              >
                {copied === 'tel' ? 'copiado' : 'copiar'}
              </button>
            </dd>
          </div>

          <div className="contact-row">
            <dt>GitHub</dt>
            <dd>
              <a
                className="u-link"
                href={PROFILE.contact.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                {PROFILE.contact.githubHandle}
              </a>
            </dd>
          </div>

          <div className="contact-row">
            <dt>LinkedIn</dt>
            <dd>
              <a
                className="u-link"
                href={PROFILE.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                {PROFILE.contact.linkedinLabel}
              </a>
            </dd>
          </div>
        </dl>

        <div style={{ marginTop: '14px' }}>
          <h2 className="note-heading">Temas frecuentes</h2>
          <ul className="plain-ul">
            <li>Prácticas profesionales, proyectos escolares o desarrollo web/backend.</li>
            <li>Scripts de seguridad, aprendizaje en Linux o dudas de mis repos.</li>
            <li>Colaboración en game jams o prototipos experimentales.</li>
          </ul>
        </div>

        <div className="contact-pengo-foot">
          <img src={asset(PROFILE.mascot)} alt="Pengo" />
          <span>{PROFILE.location} · Respondo normalmente por correo o teléfono.</span>
        </div>
      </div>

      <div className="contact-right">
        <h2 className="note-heading">Escribir un mensaje</h2>
        <p className="page-subtitle">
          Prepara el correo para abrirlo directo en tu cliente o copiar el texto listo.
        </p>

        <div className="topic-quick-picks">
          <span>Asunto rápido:</span>
          {CONTACT_TOPICS.map((t) => (
            <button
              key={t}
              type="button"
              className="u-link"
              onClick={() => setAsunto(t)}
            >
              {t}
            </button>
          ))}
        </div>

        <form className="clean-form" onSubmit={handleSubmit}>
          <div className="clean-form-row">
            <div className="clean-field">
              <label htmlFor="f-name">Nombre</label>
              <input
                id="f-name"
                type="text"
                required
                placeholder="Tu nombre"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
              />
            </div>

            <div className="clean-field">
              <label htmlFor="f-mail">Tu correo</label>
              <input
                id="f-mail"
                type="email"
                required
                placeholder="correo@ejemplo.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          <div className="clean-field">
            <label htmlFor="f-subj">Asunto</label>
            <input
              id="f-subj"
              type="text"
              placeholder="Motivo del mensaje"
              value={asunto}
              onChange={(e) => setAsunto(e.target.value)}
            />
          </div>

          <div className="clean-field">
            <label htmlFor="f-msg">Mensaje</label>
            <textarea
              id="f-msg"
              rows="5"
              required
              placeholder="Escribe aquí tu mensaje..."
              value={mensaje}
              onChange={(e) => setMensaje(e.target.value)}
            />
          </div>

          <div className="form-btns">
            <button type="submit" className="solid-btn">
              Abrir en cliente de correo
            </button>
            <button
              type="button"
              className="u-link"
              onClick={() =>
                copyText(
                  'body',
                  `Hola Ori, soy ${nombre || '(nombre)'} (${email || 'correo'}):\n\n${mensaje}`
                )
              }
            >
              {copied === 'body' ? 'Mensaje copiado' : 'Copiar texto'}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
