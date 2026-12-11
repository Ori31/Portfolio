// Sergio Orion (@Ori) — Portfolio v2

(function () {
    const html = document.documentElement;

    // 1. Música ("3. Let's Have A Good Day.mp3" del portfolio original)
    const audio = document.getElementById('musica');
    const musicBtn = document.getElementById('musicBtn');
    const musicBtn2 = document.getElementById('musicBtn2');
    const musicLabel = document.querySelector('[data-music-label]');

    function syncMusicUI(playing) {
        if (musicBtn) {
            musicBtn.classList.toggle('playing', playing);
            musicBtn.setAttribute('aria-pressed', String(playing));
            musicBtn.setAttribute('aria-label', playing ? 'Pausar música' : 'Reproducir música');
        }
        if (musicLabel) {
            musicLabel.textContent = playing ? 'Pausar música' : "Let's Have A Good Day";
        }
    }

    function toggleMusic() {
        if (!audio) return;
        if (audio.paused) {
            audio.play().then(() => syncMusicUI(true)).catch(() => syncMusicUI(false));
        } else {
            audio.pause();
            syncMusicUI(false);
        }
    }

    if (musicBtn) musicBtn.addEventListener('click', toggleMusic);
    if (musicBtn2) musicBtn2.addEventListener('click', toggleMusic);

    if (audio) {
        audio.volume = 0.45;
        audio.play().then(() => syncMusicUI(true)).catch(() => syncMusicUI(false));
    }

    // 2. Tema oscuro (predeterminado) / claro
    const themeBtn = document.getElementById('themeBtn');
    if (themeBtn) {
        themeBtn.addEventListener('click', () => {
            const current = html.dataset.theme || 'dark';
            const next = current === 'light' ? 'dark' : 'light';
            html.dataset.theme = next;
            try { localStorage.setItem('ori-theme', next); } catch (_) {}
        });
    }

    // 3. Menú móvil
    const menuBtn = document.getElementById('menuBtn');
    const nav = document.getElementById('nav');
    if (menuBtn && nav) {
        menuBtn.addEventListener('click', () => {
            const open = nav.classList.toggle('open');
            menuBtn.setAttribute('aria-expanded', String(open));
        });
        nav.querySelectorAll('a').forEach((link) => {
            link.addEventListener('click', () => {
                nav.classList.remove('open');
                menuBtn.setAttribute('aria-expanded', 'false');
            });
        });
    }

    // 4. Sección activa en barra superior
    const navLinks = Array.from(document.querySelectorAll('.nav-link'));
    const heroSec = document.getElementById('inicio');
    const sections = [
        ...(heroSec ? [heroSec] : []),
        ...navLinks.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean)
    ];

    if ('IntersectionObserver' in window && sections.length) {
        const spy = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const id = '#' + entry.target.id;
                        navLinks.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === id));
                    }
                });
            },
            { rootMargin: '-38% 0px -52% 0px' }
        );
        sections.forEach((s) => spy.observe(s));
    }

    // 5. Carrusel de proyectos
    const carousel = document.getElementById('carousel');
    document.querySelectorAll('[data-carousel]').forEach((btn) => {
        btn.addEventListener('click', () => {
            if (!carousel) return;
            const card = carousel.querySelector('.card');
            const step = (card ? card.offsetWidth : 380) + 22;
            const dir = btn.dataset.carousel === 'next' ? 1 : -1;
            carousel.scrollBy({ left: dir * step, behavior: 'smooth' });
        });
    });

    // 6. Filtros de certificados
    const filters = document.querySelectorAll('.filter');
    const certs = document.querySelectorAll('.cert');
    filters.forEach((btn) => {
        btn.addEventListener('click', () => {
            const cat = btn.dataset.filter;
            filters.forEach((b) => b.classList.toggle('on', b === btn));
            certs.forEach((c) => {
                c.hidden = !(cat === 'all' || c.dataset.cat === cat);
            });
        });
    });

    // 7. Lightbox
    const lightbox = document.getElementById('lightbox');
    const lbImg = document.getElementById('lbImg');
    const lbCaption = document.getElementById('lbCaption');

    document.querySelectorAll('[data-lightbox]').forEach((el) => {
        el.addEventListener('click', () => {
            if (!lightbox || !lbImg) return;
            lbImg.src = el.dataset.lightbox;
            lbImg.alt = el.dataset.caption || '';
            if (lbCaption) lbCaption.textContent = el.dataset.caption || '';
            lightbox.showModal();
        });
    });

    if (lightbox) {
        lightbox.querySelector('.lb-close')?.addEventListener('click', () => lightbox.close());
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) lightbox.close();
        });
    }

    // 8. Copiar correo directo al portapapeles
    document.querySelectorAll('[data-copy]').forEach((btn) => {
        btn.addEventListener('click', () => {
            const value = btn.dataset.copy;
            if (!value || !navigator.clipboard) return;
            navigator.clipboard.writeText(value).then(() => {
                const prev = btn.textContent;
                btn.textContent = 'copiado ✓';
                setTimeout(() => { btn.textContent = prev; }, 1800);
            });
        });
    });

    // 9. Formulario de contacto -> cliente de correo
    const form = document.getElementById('contactForm');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const data = new FormData(form);
            const nombre = data.get('nombre') || '';
            const email = data.get('email') || '';
            const asunto = data.get('asunto') || 'Contacto desde tu portafolio';
            const mensaje = data.get('mensaje') || '';
            const subject = encodeURIComponent(`${asunto} — ${nombre}`);
            const body = encodeURIComponent(`Hola Ori,\n\nSoy ${nombre} (${email}).\n\n${mensaje}`);
            window.location.href = `mailto:OrionHuerta@protonmail.com?subject=${subject}&body=${body}`;
        });
    }

    // 10. Pausar movimiento
    const motionBtn = document.getElementById('motionBtn');
    if (motionBtn) {
        motionBtn.addEventListener('click', () => {
            const paused = html.classList.toggle('paused');
            const span = motionBtn.querySelector('span');
            if (span) span.textContent = paused ? 'Reanudar animación' : 'Pausar GIFs/animación';
        });
    }

    // 11. Reveal sin parpadeo en contenido ya visible
    if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        const items = document.querySelectorAll('.reveal');
        const vh = window.innerHeight || document.documentElement.clientHeight;
        items.forEach((el) => {
            if (el.getBoundingClientRect().top < vh * 0.95) {
                el.classList.add('in');
            }
        });
        requestAnimationFrame(() => html.classList.add('js-anim'));
        const rev = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('in');
                        rev.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.08 }
        );
        items.forEach((el) => {
            if (!el.classList.contains('in')) rev.observe(el);
        });
    }
})();
