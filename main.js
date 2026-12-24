/* ==========================================================================
   Hugo Alejandro Olguín — Portfolio v2
   Vanilla JS · Sin dependencias · Accesible y liviano
   ========================================================================== */

(function () {
  'use strict';

  var PROJECTS = {
    scribd: {
      title: 'Scribd Downloader Premium',
      badges: ['199 ★ GitHub', '27 Forks', 'Open Source'],
      desc: 'Extensión multiplataforma (Chrome MV3 y Firefox MV2) para respaldar documentos de Scribd en PDF de alta fidelidad directamente desde el navegador, sin servidores externos.',
      features: [
        'Doble motor de extracción: Smart Stitching de imágenes del servidor y fallback por Canvas.',
        'Reconstrucción y compresión de PDF localmente en memoria con jsPDF.',
        'Bypass de validaciones sin depender de APIs ni terceros.'
      ],
      tags: ['JavaScript', 'Chrome MV3', 'Firefox MV2', 'Canvas API', 'jsPDF'],
      slides: [
        'assets/screenshots/scribd/scribd (1).webp',
        'assets/screenshots/scribd/scribd (2).webp',
        'assets/screenshots/scribd/scribd (3).webp'
      ],
      liveUrl: '',
      githubUrl: 'https://github.com/HugoAleOlguin/Scribd-Downloader-Premium'
    },
    despensa: {
      title: 'El Tato — Precios, Stock & Impresión Remota',
      badges: ['En producción', 'Código privado'],
      desc: 'Sistema comercial a medida en uso diario en mostrador: arqueo de caja, control de stock, márgenes con IVA e impresión remota silenciosa por Wi-Fi.',
      features: [
        'Verificador PWA y APK con escaneo láser continuo (<5ms de respuesta).',
        'Microservicio en segundo plano para imprimir tickets y remitos directo a Epson EcoTank por IP.',
        'Persistencia local veloz con React 19, Express 5 y SQLite en modo WAL.'
      ],
      tags: ['React 19', 'Node.js', 'Express 5', 'SQLite WAL', 'PWA / APK', 'Impresión IP'],
      slides: [
        'assets/screenshots/eltato-precios/4.webp',
        'assets/screenshots/eltato-precios/5.webp',
        'assets/screenshots/eltato-precios/6.webp'
      ],
      liveUrl: '',
      githubUrl: ''
    },
    telegramdrive: {
      title: 'Telegram Drive',
      badges: ['v1.5.1 Publicada', 'Windows Desktop'],
      desc: 'Aplicación de escritorio en Rust y Tauri v2 que convierte los Mensajes Guardados de Telegram en almacenamiento ilimitado, privado y sin suscripciones.',
      features: [
        'Fragmentación en bloques con verificación de integridad SHA-256.',
        'Interfaz rápida tipo Google Drive en React 19 + TypeScript.',
        'Subida múltiple con progreso en tiempo real e instalador MSI.'
      ],
      tags: ['Rust', 'Tauri v2', 'React 19', 'TypeScript', 'MTProto', 'SHA-256'],
      slides: [
        'assets/screenshots/telegramdrive/1.webp',
        'assets/screenshots/telegramdrive/2.webp',
        'assets/screenshots/telegramdrive/3.webp'
      ],
      liveUrl: '',
      githubUrl: 'https://github.com/HugoAleOlguin/Telegram-Drive'
    },
    dino: {
      title: 'Dino Online 1v1',
      badges: ['WebRTC P2P', '0ms Input Lag'],
      desc: 'Duelos multijugador competitivos del dinosaurio de Chrome para 1v1 y hasta 4 jugadores vía WebRTC directo sin servidor de juego.',
      features: [
        'Conexión directa Peer-to-Peer con PeerJS / WebRTC.',
        'Obstáculos sincronizados por semilla determinista compartida.',
        'Validación estricta de paquetes y motor a 60 FPS en HTML5 Canvas.'
      ],
      tags: ['TypeScript', 'WebRTC', 'PeerJS', 'HTML5 Canvas', 'Vite'],
      slides: [
        'assets/screenshots/dino/7.webp',
        'assets/screenshots/dino/8.webp'
      ],
      liveUrl: '',
      githubUrl: 'https://github.com/HugoAleOlguin/Dino-Online-1v1'
    },
    whatpiola: {
      title: 'WhatsApp Ghost & Clon IA',
      badges: ['Código privado', 'Gemini 2.5'],
      desc: 'Cliente web desacoplado y bot autónomo con IA que emula tono conversacional humano, con panel en tiempo real y modo fantasma antivisto.',
      features: [
        'Panel web para activar/pausar el bot, editar tono y monitorear sesiones.',
        'Modo fantasma: lectura de mensajes y estados sin emitir confirmación azul.',
        'Conexión WebSocket nativa con Baileys y respuestas contextuales con Gemini 2.5 Flash.'
      ],
      tags: ['TypeScript', 'Gemini 2.5', 'Baileys', 'Express', 'lowdb'],
      slides: [
        'assets/screenshots/whatpiola/1.webp',
        'assets/screenshots/whatpiola/2.webp',
        'assets/screenshots/whatpiola/3.webp'
      ],
      liveUrl: '',
      githubUrl: ''
    },
    talentia: {
      title: 'TalentIA — Entrevistador IA',
      badges: ['Hackathon Mendoza 2026', '<24hs'],
      desc: 'Simulador de entrevistas laborales técnicas con LLaMA 3 y reporte descargable, construido y desplegado en menos de 24 horas.',
      features: [
        'Preguntas situacionales adaptadas al perfil del candidato.',
        'Rúbrica automática de desempeño con feedback accionable.',
        'Despliegue liviano de baja latencia en Vercel.'
      ],
      tags: ['LLaMA 3 API', 'JavaScript', 'Vercel', 'TailwindCSS'],
      slides: [
        'assets/screenshots/talentia/talentia-1.webp',
        'assets/screenshots/talentia/talentia-2.webp',
        'assets/screenshots/talentia/talentia-3.webp'
      ],
      liveUrl: 'https://my-talentia.vercel.app/talentia',
      githubUrl: ''
    },
    mano: {
      title: 'Mano Robótica & Visión Computacional',
      badges: ['Hardware & IA', 'Open Source'],
      desc: 'Seguimiento gestual en tiempo real con MediaPipe/OpenCV conectado por puerto serie a Arduino (C++) para mover servomotores y sintetizar audio.',
      features: [
        'Tracking de 21 puntos de la mano en tiempo real en Python.',
        'Comunicación serie bidireccional con microcontrolador Arduino.',
        'Telemetría visual y síntesis sonora según apertura de dedos.'
      ],
      tags: ['Python', 'OpenCV', 'MediaPipe', 'Arduino C++', 'PyAudio'],
      slides: [
        'assets/screenshots/mano/mano (1).webp',
        'assets/screenshots/mano/mano (2).webp'
      ],
      liveUrl: '',
      githubUrl: 'https://github.com/HugoAleOlguin/Mano_Musical'
    },
    ruleta: {
      title: 'Ruleta Rusa LAN',
      badges: ['Python', 'Sockets TCP'],
      desc: 'Juego multijugador para red local con arquitectura cliente-servidor multihilo vía sockets y apagado real del equipo al perder.',
      features: [
        'Servidor concurrente en Python puro con threading y protocolo JSON.',
        'Descubrimiento de salas en red local (LAN).',
        'Acción de cierre de sesión/apagado en Windows al perder la ronda.'
      ],
      tags: ['Python', 'Sockets TCP', 'Threading', 'JSON'],
      slides: [
        'assets/screenshots/ruleta/ruleta (1).webp',
        'assets/screenshots/ruleta/ruleta (2).webp',
        'assets/screenshots/ruleta/ruleta (3).webp'
      ],
      liveUrl: '',
      githubUrl: 'https://github.com/HugoAleOlguin/Ruleta-Rusa-Lan'
    },
    clashbot: {
      title: 'Py Clash Bot (Español)',
      badges: ['Open Source', 'Fork'],
      desc: 'Fork en español de py-clash-bot con interfaz localizada, ajustes para emuladores Android y guía paso a paso.',
      features: [
        'Traducción completa de la interfaz y alertas al español.',
        'Ajustes de resolución para emuladores Android.',
        'Documentación clara de instalación para la comunidad hispanohablante.'
      ],
      tags: ['Python', 'PyAutoGUI', 'Open Source'],
      slides: [
        'assets/screenshots/pyclash/pyclash (1).webp',
        'assets/screenshots/pyclash/pyclash (2).webp',
        'assets/screenshots/pyclash/pyclash (3).webp'
      ],
      liveUrl: '',
      githubUrl: 'https://github.com/HugoAleOlguin/py-clash-bot-spanish'
    },
    jueguitos: {
      title: 'Jueguitos Piola',
      badges: ['En vivo', 'Open Source'],
      desc: 'Catálogo web minimalista para descarga directa de juegos de PC en GitHub Pages, sin publicidad ni instaladores intermedios.',
      features: [
        'Enlaces directos y catálogo liviano sin cuentas.',
        'Filtros por género y requisitos.',
        'Alojado estáticamente en GitHub Pages.'
      ],
      tags: ['HTML5', 'CSS3', 'JavaScript', 'GitHub Pages'],
      slides: [
        'assets/screenshots/jueguitos/jueguitos (1).webp',
        'assets/screenshots/jueguitos/jueguitos (2).webp',
        'assets/screenshots/jueguitos/jueguitos (3).webp',
        'assets/screenshots/jueguitos/jueguitos (4).webp',
        'assets/screenshots/jueguitos/jueguitos (5).webp'
      ],
      liveUrl: 'https://hugoaleolguin.github.io/jueguitos-piola/',
      githubUrl: 'https://github.com/HugoAleOlguin/jueguitos-piola'
    }
  };

  /* ─── 1. Scroll Reveal (single clean IntersectionObserver) ─── */
  function initReveal() {
    var els = document.querySelectorAll('.reveal');
    if (!els.length) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      els.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }

    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });

    els.forEach(function (el) { obs.observe(el); });
  }

  /* ─── 2. Active Nav State ─── */
  function initActiveNav() {
    var links = document.querySelectorAll('.site-nav__link[data-section]');
    var sections = document.querySelectorAll('section[id]');
    if (!links.length || !sections.length || !('IntersectionObserver' in window)) return;

    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var id = entry.target.id;
        links.forEach(function (link) {
          link.classList.toggle('is-active', link.dataset.section === id);
        });
      });
    }, { rootMargin: '-35% 0px -55% 0px' });

    sections.forEach(function (sec) { obs.observe(sec); });
  }

  /* ─── 3. Count-up sutil en métricas ─── */
  function initCounters() {
    var counters = document.querySelectorAll('[data-count]');
    if (!counters.length || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        var target = parseInt(el.dataset.count, 10);
        var duration = 800;
        var start = performance.now();

        function tick(now) {
          var p = Math.min((now - start) / duration, 1);
          var eased = 1 - Math.pow(1 - p, 3);
          el.textContent = String(Math.round(eased * target));
          if (p < 1) requestAnimationFrame(tick);
        }

        requestAnimationFrame(tick);
        obs.unobserve(el);
      });
    }, { threshold: 0.6 });

    counters.forEach(function (c) { obs.observe(c); });
  }

  /* ─── 4. Modal Nativo <dialog> con Swipe Táctil y Fallback closedby ─── */
  function initModal() {
    var dialog = document.getElementById('project-modal');
    if (!dialog) return;

    var imgEl = document.getElementById('modal-img');
    var viewportEl = document.getElementById('modal-viewport');
    var counterEl = document.getElementById('modal-counter');
    var dotsEl = document.getElementById('modal-dots');
    var prevBtn = document.getElementById('modal-prev');
    var nextBtn = document.getElementById('modal-next');
    var badgesEl = document.getElementById('modal-badges');
    var titleEl = document.getElementById('modal-title');
    var descEl = document.getElementById('modal-desc');
    var featuresEl = document.getElementById('modal-features');
    var tagsEl = document.getElementById('modal-tags');
    var liveEl = document.getElementById('modal-live');
    var githubEl = document.getElementById('modal-github');
    var privateEl = document.getElementById('modal-private');

    var slides = [];
    var slideIndex = 0;
    var currentTitle = '';

    function renderSlide(idx) {
      if (!slides.length) return;
      slideIndex = (idx + slides.length) % slides.length;
      imgEl.style.opacity = '0.35';
      imgEl.src = slides[slideIndex];
      imgEl.alt = currentTitle + ' — captura ' + (slideIndex + 1) + ' de ' + slides.length;
      imgEl.onload = function () { imgEl.style.opacity = '1'; };
      imgEl.onerror = function () { imgEl.style.opacity = '1'; };
      if (imgEl.complete) imgEl.style.opacity = '1';

      counterEl.textContent = (slideIndex + 1) + ' / ' + slides.length;

      var showNav = slides.length > 1;
      prevBtn.style.display = showNav ? 'inline-flex' : 'none';
      nextBtn.style.display = showNav ? 'inline-flex' : 'none';

      dotsEl.innerHTML = '';
      if (showNav) {
        slides.forEach(function (_, i) {
          var dot = document.createElement('button');
          dot.type = 'button';
          dot.className = 'modal__dot' + (i === slideIndex ? ' is-active' : '');
          dot.setAttribute('aria-label', 'Ver captura ' + (i + 1));
          dot.addEventListener('click', function () { renderSlide(i); });
          dotsEl.appendChild(dot);
        });
      }
    }

    function openProject(id) {
      var data = PROJECTS[id];
      if (!data) return;

      currentTitle = data.title;
      slides = data.slides || [];
      slideIndex = 0;

      // Precargar imágenes
      slides.forEach(function (src) {
        var pre = new Image();
        pre.src = src;
      });

      renderSlide(0);

      badgesEl.innerHTML = '';
      data.badges.forEach(function (b) {
        var span = document.createElement('span');
        span.className = 'tag';
        span.textContent = b;
        badgesEl.appendChild(span);
      });

      titleEl.textContent = data.title;
      descEl.textContent = data.desc;

      featuresEl.innerHTML = '';
      data.features.forEach(function (feat) {
        var li = document.createElement('li');
        li.textContent = feat;
        featuresEl.appendChild(li);
      });

      tagsEl.innerHTML = '';
      data.tags.forEach(function (tag) {
        var span = document.createElement('span');
        span.className = 'tag';
        span.textContent = tag;
        tagsEl.appendChild(span);
      });

      liveEl.style.display = data.liveUrl ? 'inline-flex' : 'none';
      if (data.liveUrl) liveEl.href = data.liveUrl;

      githubEl.style.display = data.githubUrl ? 'inline-flex' : 'none';
      if (data.githubUrl) githubEl.href = data.githubUrl;

      privateEl.style.display = (!data.liveUrl && !data.githubUrl) ? 'inline-block' : 'none';

      if (typeof dialog.showModal === 'function') {
        dialog.showModal();
      } else {
        dialog.setAttribute('open', '');
      }
    }

    // Triggers
    document.querySelectorAll('[data-open-project]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        openProject(btn.getAttribute('data-open-project'));
      });
    });

    prevBtn.addEventListener('click', function () { renderSlide(slideIndex - 1); });
    nextBtn.addEventListener('click', function () { renderSlide(slideIndex + 1); });

    privateEl.addEventListener('click', function () {
      dialog.close();
    });

    // Teclas izquierda/derecha dentro del modal
    dialog.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') renderSlide(slideIndex - 1);
      if (e.key === 'ArrowRight') renderSlide(slideIndex + 1);
    });

    // Swipe táctil en galería
    var touchStartX = 0;
    viewportEl.addEventListener('touchstart', function (e) {
      if (e.touches.length === 1) touchStartX = e.touches[0].clientX;
    }, { passive: true });

    viewportEl.addEventListener('touchend', function (e) {
      if (!e.changedTouches.length) return;
      var delta = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(delta) > 40) {
        renderSlide(delta < 0 ? slideIndex + 1 : slideIndex - 1);
      }
    }, { passive: true });

    // Limpiar returnValue al cerrar
    dialog.addEventListener('close', function () {
      dialog.returnValue = '';
    });

    // Fallback de light-dismiss para navegadores sin closedby="any" (ej. Safari)
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      var pressedOutside = false;
      var isOutside = function (e) {
        var r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      dialog.addEventListener('pointerdown', function (e) {
        pressedOutside = isOutside(e);
      });
      dialog.addEventListener('pointerup', function (e) {
        if (pressedOutside && isOutside(e)) dialog.close();
      });
    }
  }

  /* ─── 5. Copiar Email limpio ─── */
  function initEmailCopy() {
    var btn = document.getElementById('btn-copy-email');
    var status = document.getElementById('email-copy-status');
    if (!btn || !status) return;

    var timeoutId = null;

    btn.addEventListener('click', function () {
      var email = (btn.dataset.user || 'hugod.ies9012') + '@' + (btn.dataset.domain || 'gmail.com');

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(function () {
          status.textContent = '¡Copiado!';
          status.classList.add('is-copied');
          clearTimeout(timeoutId);
          timeoutId = setTimeout(function () {
            status.textContent = 'Copiar';
            status.classList.remove('is-copied');
          }, 2200);
        }).catch(function () {
          window.location.href = 'mailto:' + email;
        });
      } else {
        window.location.href = 'mailto:' + email;
      }
    });
  }

  /* ─── 6. Spotlight sutil en cards (solo desktop con mouse) ─── */
  function initSpotlight() {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    document.querySelectorAll('.spotlight-card').forEach(function (card) {
      card.addEventListener('pointermove', function (e) {
        var r = card.getBoundingClientRect();
        card.style.setProperty('--mx', (e.clientX - r.left).toFixed(0) + 'px');
        card.style.setProperty('--my', (e.clientY - r.top).toFixed(0) + 'px');
      }, { passive: true });
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initReveal();
    initActiveNav();
    initCounters();
    initModal();
    initEmailCopy();
    initSpotlight();
  });
})();
