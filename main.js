/* ==========================================================================
   Hugo Alejandro Olguín — Portfolio v2.3
   Vanilla JS · Deep-links · Live Demos · Command Palette (⌘K)
   ========================================================================== */

(function () {
  'use strict';

  var PROJECTS = {
    scribd: {
      title: 'Scribd Downloader Premium',
      badges: ['231 ★ GitHub', '27+ Forks', 'Open Source'],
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
      liveUrl: 'https://github.com/HugoAleOlguin/Scribd-Downloader-Premium/releases/latest',
      liveLabel: 'Descargar extensión',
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
      liveLabel: '',
      githubUrl: ''
    },
    telegramdrive: {
      title: 'Telegram Drive',
      badges: ['v1.777 Publicada', 'Windows Desktop'],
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
      liveUrl: 'https://github.com/HugoAleOlguin/Telegram-Drive/releases/latest',
      liveLabel: 'Descargar v1.777',
      githubUrl: 'https://github.com/HugoAleOlguin/Telegram-Drive'
    },
    dino: {
      title: 'Dino Online 1v1',
      badges: ['En vivo', 'WebRTC P2P', '0ms Lag'],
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
      liveUrl: 'https://dino-1v1.vercel.app',
      liveLabel: 'Jugar en vivo',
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
      liveLabel: '',
      githubUrl: ''
    },
    talentia: {
      title: 'TalentIA — Entrevistador IA',
      badges: ['En vivo', 'Hackathon Mendoza 2026', '<24hs'],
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
      liveLabel: 'Probar en vivo',
      githubUrl: 'https://github.com/HugoAleOlguin/TalentIA'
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
      liveLabel: '',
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
      liveLabel: '',
      githubUrl: 'https://github.com/HugoAleOlguin/Ruleta-Rusa-Lan'
    },
    animecmd: {
      title: 'Anime-CMD (v2.0)',
      badges: ['Go + Python', '7.5 MB · 27 ms', 'Open Source'],
      desc: 'Herramienta CLI/TUI nativa compilada en Go para buscar y reproducir anime en español directamente en MPV o VLC, sin depender de navegadores ni fzf.',
      features: [
        'Motor nativo en Go (~7.5 MB) con arranque en ~27 ms y TUI integrada.',
        'Scraping y resolución de fuentes en Python + suite de pruebas automatizadas.',
        'Reproducción directa vía streaming en MPV o VLC desde la terminal.'
      ],
      tags: ['Go', 'Python', 'TUI', 'CLI', 'MPV / VLC'],
      slides: [
        'assets/screenshots/animecmd/1.png',
        'assets/screenshots/animecmd/2.png',
        'assets/screenshots/animecmd/3.png',
        'assets/screenshots/animecmd/4.png'
      ],
      liveUrl: '',
      liveLabel: '',
      githubUrl: 'https://github.com/HugoAleOlguin/Anime-CMD'
    },
    ukerec: {
      title: 'UKEREC — Acordes de Ukelele en Tiempo Real',
      badges: ['Python DSP', '<100 ms Latencia', 'Open Source'],
      desc: 'Reconocedor de acordes de ukelele en tiempo real mediante Procesamiento Digital de Señales (DSP) e interpolación parabólica de picos espectrales.',
      features: [
        'Latencia ultra-baja (<100 ms) con Spectral Peak Picking en Python.',
        'Salida dual en cifrado americano (C, Am, G7) y solfeo latino (Do Mayor, La menor).',
        'Suite completa de pruebas unitarias y E2E con pytest.'
      ],
      tags: ['Python', 'Audio DSP', 'Spectral Analysis', 'pytest'],
      slides: [
        'assets/screenshots/ukerec/1.png'
      ],
      liveUrl: '',
      liveLabel: '',
      githubUrl: 'https://github.com/HugoAleOlguin/ukerec-ukelele-chords'
    },
    cancionero: {
      title: 'Cancionero Digital',
      badges: ['En vivo', 'Android + Web', 'Open Source'],
      desc: 'Aplicación móvil nativa en Kotlin y versión web en Vercel para organizar, buscar y consultar repertorios musicales con lectura cómoda en escenario.',
      features: [
        'Versión web en vivo en Vercel y app nativa para Android en Kotlin.',
        'Búsqueda y organización de repertorios sin conexión a internet.',
        'Diseño limpio optimizado para lectura rápida en escenario.'
      ],
      tags: ['Kotlin', 'Android SDK', 'Web App', 'Vercel'],
      slides: [
        'assets/screenshots/cancionero/1.png',
        'assets/screenshots/cancionero/2.png',
        'assets/screenshots/cancionero/3.png'
      ],
      liveUrl: 'https://cancionero-cristiano.vercel.app/',
      liveLabel: 'Abrir web',
      githubUrl: 'https://github.com/HugoAleOlguin/Cancionero-Digital'
    },
    androidsuite: {
      title: 'Suite Android Lite (14+ Apps)',
      badges: ['Android Go / Lite', 'Código privado', 'Launcher próximamente'],
      desc: 'Ecosistema de aplicaciones Android nativas ultralivianas en Kotlin optimizadas para mínimo consumo de RAM y APK: Launcher Prime, Teclado Lite, Control LED W60, PDF/QR, Grabadora, Notas y más.',
      features: [
        'Launcher Prime y Teclado Lite diseñados para fluidez extrema en hardware limitado (descarga del Launcher próximamente).',
        'Control LED W60: comunicación directa por red local con carteles LED Wi-Fi Huidu.',
        '14 utilidades nativas (archivos, galería, clima, grabadora, notas, música, PDF/QR) compiladas sin bloat.'
      ],
      tags: ['Kotlin', 'Android SDK', 'Jetpack', 'Low RAM', 'Huidu W60'],
      slides: [],
      liveUrl: '',
      liveLabel: '',
      githubUrl: ''
    },
    sistemaimpresion: {
      title: 'Kiosco de Impresión Remota',
      badges: ['En producción', 'Código privado'],
      desc: 'Sistema mobile-first y app Android para enviar documentos desde el celular e imprimirlos en mostrador local o remoto mediante túnel seguro autenticado.',
      features: [
        'Subida directa de PDFs y fotos desde WhatsApp o Galería vía HTTP streaming.',
        'Selector de páginas, vista previa, cálculo de costos y cola de impresión automática.',
        'Middleware de seguridad por token para tráfico remoto y acceso instantáneo en LAN.'
      ],
      tags: ['Node.js', 'Android', 'Express', 'Cloudflare Tunnel', 'Mobile-First'],
      slides: [
        'assets/screenshots/sistemaimpresion/1.png',
        'assets/screenshots/sistemaimpresion/2.png'
      ],
      liveUrl: '',
      liveLabel: '',
      githubUrl: ''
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
      liveLabel: 'Abrir sitio',
      githubUrl: 'https://github.com/HugoAleOlguin/jueguitos-piola'
    }
  };

  /* Helper: detectar soporte de exit top-layer (overlay + discrete display) */
  var supportsDisplayTransition;
  function canTransitionDisplay() {
    if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
    if (!window.CSS || !CSS.supports || !CSS.supports('transition-behavior', 'allow-discrete') || !document.body) {
      return false;
    }
    var probe = document.createElement('div');
    probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;';
    document.body.appendChild(probe);
    getComputedStyle(probe).display;
    probe.style.display = 'none';
    supportsDisplayTransition = getComputedStyle(probe).display === 'block';
    probe.remove();
    return supportsDisplayTransition;
  }

  function supportsTopLayerExit() {
    return !!(window.CSS && CSS.supports && CSS.supports('overlay', 'auto') && canTransitionDisplay());
  }

  function closeTopLayer(dialog) {
    if (!dialog || !dialog.open) return;
    if (!supportsTopLayerExit()) {
      dialog.setAttribute('data-closing', '');
      var anims = typeof dialog.getAnimations === 'function' ? dialog.getAnimations({ subtree: true }) : [];
      if (anims.length > 0) {
        Promise.race([
          Promise.allSettled(anims.map(function (a) { return a.finished; })),
          new Promise(function (r) { setTimeout(r, 350); })
        ]).then(function () {
          if (!dialog.hasAttribute('data-closing')) return;
          dialog.removeAttribute('data-closing');
          dialog.close();
        });
        return;
      }
      dialog.removeAttribute('data-closing');
    }
    dialog.close();
  }

  /* Helper: fallback de light-dismiss y cancel animado */
  function wireDialogDismiss(dialog) {
    dialog.addEventListener('cancel', function (e) {
      if (!supportsTopLayerExit()) {
        e.preventDefault();
        closeTopLayer(dialog);
      }
    });

    if ('closedBy' in HTMLDialogElement.prototype) return;
    var pressedOutside = false;
    var isOutside = function (e) {
      var r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    dialog.addEventListener('pointerdown', function (e) { pressedOutside = isOutside(e); });
    dialog.addEventListener('pointerup', function (e) {
      if (pressedOutside && isOutside(e)) closeTopLayer(dialog);
    });
  }

  /* Toast global de feedback */
  var toastTimer = null;
  function showToast(message) {
    var toast = document.getElementById('app-toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove('is-visible');
    }, 2300);
  }

  var openProjectGlobal = function () {};
  var copyEmailGlobal = function () {};
  var openLightboxGlobal = function () {};

  /* ─── 1. Scroll Reveal ─── */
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

  /* ─── 4. Modal Nativo <dialog> + Deep-links (#proyecto) + Swipe ─── */
  function initModal() {
    var dialog = document.getElementById('project-modal');
    if (!dialog) return;

    var imgEl = document.getElementById('modal-img');
    var viewportEl = document.getElementById('modal-viewport');
    var zoomBtn = document.getElementById('modal-zoom-btn');
    var closeBtn = document.getElementById('modal-close-btn');
    var handleEl = document.getElementById('modal-handle');
    var barEl = document.getElementById('modal-bar');
    var scrollEl = document.getElementById('modal-scroll');
    var counterEl = document.getElementById('modal-counter');
    var shareBtn = document.getElementById('modal-share');
    var shareText = document.getElementById('modal-share-text');
    var dotsEl = document.getElementById('modal-dots');
    var prevBtn = document.getElementById('modal-prev');
    var nextBtn = document.getElementById('modal-next');
    var badgesEl = document.getElementById('modal-badges');
    var titleEl = document.getElementById('modal-title');
    var descEl = document.getElementById('modal-desc');
    var featuresEl = document.getElementById('modal-features');
    var tagsEl = document.getElementById('modal-tags');
    var liveEl = document.getElementById('modal-live');
    var liveTextEl = document.getElementById('modal-live-text');
    var githubEl = document.getElementById('modal-github');
    var privateEl = document.getElementById('modal-private');

    var slides = [];
    var slideIndex = 0;
    var currentTitle = '';
    var currentId = '';
    var shareTimer = null;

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

    function openProject(id, skipHashUpdate) {
      var data = PROJECTS[id];
      if (!data) return;

      currentId = id;
      currentTitle = data.title;
      slides = data.slides || [];
      slideIndex = 0;

      var galleryEl = viewportEl ? viewportEl.closest('.modal__gallery') : null;
      if (galleryEl) {
        galleryEl.style.display = slides.length ? '' : 'none';
      }
      if (!slides.length && counterEl) {
        counterEl.textContent = 'Proyecto';
      }
      if (dotsEl && !slides.length) {
        dotsEl.innerHTML = '';
      }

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
      if (data.liveUrl) {
        liveEl.href = data.liveUrl;
        if (liveTextEl) liveTextEl.textContent = data.liveLabel || 'Probar en vivo';
      }

      githubEl.style.display = data.githubUrl ? 'inline-flex' : 'none';
      if (data.githubUrl) githubEl.href = data.githubUrl;

      privateEl.style.display = (!data.liveUrl && !data.githubUrl) ? 'inline-block' : 'none';

      if (!skipHashUpdate && window.history && history.replaceState) {
        history.replaceState(null, '', '#' + id);
      }

      if (!dialog.open) {
        if (typeof dialog.showModal === 'function') {
          dialog.showModal();
        } else {
          dialog.setAttribute('open', '');
        }
      }
    }

    openProjectGlobal = openProject;

    document.querySelectorAll('[data-open-project]').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        openProject(btn.getAttribute('data-open-project'));
      });
    });

    document.querySelectorAll('.project-card').forEach(function (card) {
      card.addEventListener('click', function (e) {
        if (e.target.closest('a')) return;
        var trigger = card.querySelector('[data-open-project]');
        if (trigger) openProject(trigger.getAttribute('data-open-project'));
      });
    });

    if (shareBtn && shareText) {
      shareBtn.addEventListener('click', function () {
        if (!currentId) return;
        var shareUrl = window.location.origin + window.location.pathname + '#' + currentId;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(shareUrl).then(function () {
            shareText.textContent = '¡Copiado!';
            shareBtn.classList.add('is-copied');
            showToast('✓ Enlace copiado al portapapeles');
            clearTimeout(shareTimer);
            shareTimer = setTimeout(function () {
              shareText.textContent = 'Copiar enlace';
              shareBtn.classList.remove('is-copied');
            }, 2000);
          });
        }
      });
    }

    if (closeBtn) closeBtn.addEventListener('click', function () { closeTopLayer(dialog); });
    prevBtn.addEventListener('click', function () { renderSlide(slideIndex - 1); });
    nextBtn.addEventListener('click', function () { renderSlide(slideIndex + 1); });
    privateEl.addEventListener('click', function () { closeTopLayer(dialog); });

    // Zoom / Lightbox al tocar la imagen o el botón de ampliar
    imgEl.addEventListener('click', function () {
      if (imgEl.src) openLightboxGlobal(imgEl.src, imgEl.alt);
    });
    if (zoomBtn) {
      zoomBtn.addEventListener('click', function () {
        if (imgEl.src) openLightboxGlobal(imgEl.src, imgEl.alt);
      });
    }

    // Swipe-down para cerrar el bottom-sheet en mobile
    var pullStartY = 0;
    var pulling = false;
    function onPullStart(e) {
      if (window.innerWidth >= 768 || e.touches.length !== 1) return;
      pullStartY = e.touches[0].clientY;
      pulling = true;
    }
    function onPullEnd(e) {
      if (!pulling || !e.changedTouches.length) return;
      pulling = false;
      var dy = e.changedTouches[0].clientY - pullStartY;
      if (dy > 75) closeTopLayer(dialog);
    }
    if (handleEl) {
      handleEl.addEventListener('touchstart', onPullStart, { passive: true });
      handleEl.addEventListener('touchend', onPullEnd, { passive: true });
    }
    if (barEl) {
      barEl.addEventListener('touchstart', onPullStart, { passive: true });
      barEl.addEventListener('touchend', onPullEnd, { passive: true });
    }
    if (scrollEl) {
      scrollEl.addEventListener('touchstart', function (e) {
        if (scrollEl.scrollTop <= 0) onPullStart(e);
      }, { passive: true });
      scrollEl.addEventListener('touchend', onPullEnd, { passive: true });
    }

    dialog.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') renderSlide(slideIndex - 1);
      if (e.key === 'ArrowRight') renderSlide(slideIndex + 1);
    });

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

    dialog.addEventListener('close', function () {
      dialog.returnValue = '';
      if (currentId && window.location.hash === '#' + currentId && window.history && history.replaceState) {
        history.replaceState(null, '', window.location.pathname + window.location.search);
      }
      currentId = '';
    });

    wireDialogDismiss(dialog);

    // Abrir directo si la URL trae un hash de proyecto (#dino, #scribd, etc.)
    function checkHash() {
      var id = (window.location.hash || '').replace(/^#/, '').trim();
      if (id && PROJECTS[id]) {
        openProject(id, true);
      }
    }

    window.addEventListener('hashchange', checkHash);
    checkHash();
  }

  /* ─── 5. Copiar Email limpio ─── */
  function initEmailCopy() {
    var btn = document.getElementById('btn-copy-email');
    var status = document.getElementById('email-copy-status');
    if (!btn || !status) return;

    var timeoutId = null;

    function triggerCopy() {
      var email = (btn.dataset.user || 'hugod.ies9012') + '@' + (btn.dataset.domain || 'gmail.com');

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(function () {
          status.textContent = '¡Copiado!';
          status.classList.add('is-copied');
          showToast('✓ Email copiado: ' + email);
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
    }

    copyEmailGlobal = triggerCopy;
    btn.addEventListener('click', triggerCopy);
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

  /* ─── 7. Command Palette (⌘K / Ctrl+K) ─── */
  function initCommandPalette() {
    var dialog = document.getElementById('cmd-modal');
    var input = document.getElementById('cmd-input');
    var list = document.getElementById('cmd-list');
    var triggerBtn = document.getElementById('btn-open-cmd');
    var closeBtn = document.getElementById('cmd-close-btn');
    if (!dialog || !input || !list) return;

    var commands = [
      { group: 'Proyectos', title: 'Scribd Downloader Premium', hint: '231 ★ · Open Source', run: function () { openProjectGlobal('scribd'); } },
      { group: 'Proyectos', title: 'Telegram Drive', hint: 'v1.777 · Rust', run: function () { openProjectGlobal('telegramdrive'); } },
      { group: 'Proyectos', title: 'Dino Online 1v1', hint: 'En vivo · WebRTC', run: function () { openProjectGlobal('dino'); } },
      { group: 'Proyectos', title: 'WhatsApp Ghost & Clon IA', hint: 'Gemini 2.5', run: function () { openProjectGlobal('whatpiola'); } },
      { group: 'Proyectos', title: 'El Tato Software', hint: 'En producción', run: function () { openProjectGlobal('despensa'); } },
      { group: 'Proyectos', title: 'Anime-CMD (v2.0)', hint: 'Go · Python · TUI', run: function () { openProjectGlobal('animecmd'); } },
      { group: 'Proyectos', title: 'UKEREC — Acordes en Tiempo Real', hint: 'Python DSP · <100ms', run: function () { openProjectGlobal('ukerec'); } },
      { group: 'Proyectos', title: 'Cancionero Digital', hint: 'En vivo · Kotlin + Web', run: function () { openProjectGlobal('cancionero'); } },
      { group: 'Proyectos', title: 'Suite Android Lite (14 Apps)', hint: 'Privado · Launcher próximamente', run: function () { openProjectGlobal('androidsuite'); } },
      { group: 'Proyectos', title: 'Kiosco de Impresión Remota', hint: 'Privado · En producción', run: function () { openProjectGlobal('sistemaimpresion'); } },
      { group: 'Proyectos', title: 'TalentIA — Entrevistador IA', hint: 'En vivo · Hackathon', run: function () { openProjectGlobal('talentia'); } },
      { group: 'Proyectos', title: 'Mano Robótica & Visión', hint: 'Python · Arduino', run: function () { openProjectGlobal('mano'); } },
      { group: 'Proyectos', title: 'Ruleta Rusa LAN', hint: 'Sockets TCP', run: function () { openProjectGlobal('ruleta'); } },
      { group: 'Proyectos', title: 'Jueguitos Piola', hint: 'En vivo', run: function () { openProjectGlobal('jueguitos'); } },
      { group: 'Acciones', title: 'Copiar email (hugod.ies9012@gmail.com)', hint: 'Portapapeles', run: function () { copyEmailGlobal(); } },
      { group: 'Acciones', title: 'Descargar CV (PDF)', hint: 'cv_hugo_olguin_v2.pdf', run: function () { window.open('cv_hugo_olguin_v2.pdf', '_blank', 'noopener'); } },
      { group: 'Acciones', title: 'Abrir GitHub (@HugoAleOlguin)', hint: '250+ Stars ↗', run: function () { window.open('https://github.com/HugoAleOlguin', '_blank', 'noopener'); } },
      { group: 'Acciones', title: 'Abrir LinkedIn', hint: 'in/hugoaleolguin ↗', run: function () { window.open('https://linkedin.com/in/hugoaleolguin', '_blank', 'noopener'); } },
      { group: 'Navegación', title: 'Ir a Experiencia real', hint: '#experiencia', run: function () { location.hash = '#experiencia'; } },
      { group: 'Navegación', title: 'Ir a Proyectos', hint: '#proyectos', run: function () { location.hash = '#proyectos'; } },
      { group: 'Navegación', title: 'Ir a Contacto', hint: '#contacto', run: function () { location.hash = '#contacto'; } }
    ];

    var filtered = commands.slice();
    var selectedIdx = 0;

    function norm(s) {
      return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    }

    function render() {
      list.innerHTML = '';
      if (!filtered.length) {
        var empty = document.createElement('div');
        empty.className = 'cmd__empty';
        empty.textContent = 'Sin resultados para "' + input.value + '"';
        list.appendChild(empty);
        return;
      }

      var lastGroup = '';
      filtered.forEach(function (cmd, idx) {
        if (cmd.group !== lastGroup) {
          lastGroup = cmd.group;
          var g = document.createElement('div');
          g.className = 'cmd__group';
          g.textContent = cmd.group;
          list.appendChild(g);
        }

        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'cmd__item' + (idx === selectedIdx ? ' is-selected' : '');
        btn.setAttribute('role', 'option');
        btn.setAttribute('aria-selected', idx === selectedIdx ? 'true' : 'false');

        var t = document.createElement('span');
        t.className = 'cmd__item-title';
        t.textContent = cmd.title;

        var h = document.createElement('span');
        h.className = 'cmd__item-hint';
        h.textContent = cmd.hint;

        btn.appendChild(t);
        btn.appendChild(h);

        btn.addEventListener('mouseenter', function () {
          selectedIdx = idx;
          updateSelection();
        });

        btn.addEventListener('click', function () {
          closeTopLayer(dialog);
          cmd.run();
        });

        list.appendChild(btn);
      });
    }

    function updateSelection() {
      var items = list.querySelectorAll('.cmd__item');
      items.forEach(function (el, i) {
        var active = i === selectedIdx;
        el.classList.toggle('is-selected', active);
        el.setAttribute('aria-selected', active ? 'true' : 'false');
        if (active) el.scrollIntoView({ block: 'nearest' });
      });
    }

    function openPalette() {
      input.value = '';
      filtered = commands.slice();
      selectedIdx = 0;
      render();
      if (!dialog.open) {
        if (typeof dialog.showModal === 'function') dialog.showModal();
        else dialog.setAttribute('open', '');
      }
      input.focus();
    }

    if (triggerBtn) triggerBtn.addEventListener('click', openPalette);
    if (closeBtn) closeBtn.addEventListener('click', function () { closeTopLayer(dialog); });

    input.addEventListener('input', function () {
      var q = norm(input.value.trim());
      filtered = q ? commands.filter(function (c) {
        return norm(c.title + ' ' + c.hint + ' ' + c.group).indexOf(q) !== -1;
      }) : commands.slice();
      selectedIdx = 0;
      render();
    });

    input.addEventListener('keydown', function (e) {
      if (!filtered.length) return;
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        selectedIdx = (selectedIdx + 1) % filtered.length;
        updateSelection();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        selectedIdx = (selectedIdx - 1 + filtered.length) % filtered.length;
        updateSelection();
      } else if (e.key === 'Enter') {
        e.preventDefault();
        var cmd = filtered[selectedIdx];
        if (cmd) {
          closeTopLayer(dialog);
          cmd.run();
        }
      }
    });

    document.addEventListener('keydown', function (e) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (dialog.open) closeTopLayer(dialog);
        else openPalette();
      }
    });

    dialog.addEventListener('close', function () { dialog.returnValue = ''; });
    wireDialogDismiss(dialog);
  }

  /* ─── 8. Lightbox de capturas & Hint del Cubo Rubik ─── */
  function initLightboxAndRubikHint() {
    var lb = document.getElementById('lightbox-modal');
    var lbImg = document.getElementById('lightbox-img');
    var lbClose = document.getElementById('lightbox-close');

    if (lb && lbImg) {
      openLightboxGlobal = function (src, alt) {
        lbImg.src = src;
        lbImg.alt = alt || '';
        if (!lb.open) {
          if (typeof lb.showModal === 'function') lb.showModal();
          else lb.setAttribute('open', '');
        }
      };

      lbImg.addEventListener('click', function () { closeTopLayer(lb); });
      if (lbClose) lbClose.addEventListener('click', function () { closeTopLayer(lb); });
      lb.addEventListener('close', function () { lb.returnValue = ''; });
      wireDialogDismiss(lb);
    }

    var rubikBox = document.getElementById('rubik-canvas-container');
    var rubikHint = document.getElementById('rubik-hint');
    if (rubikBox && rubikHint) {
      rubikBox.addEventListener('pointerdown', function () {
        rubikHint.classList.add('is-hidden');
      }, { once: true, passive: true });
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    initReveal();
    initActiveNav();
    initCounters();
    initModal();
    initEmailCopy();
    initSpotlight();
    initCommandPalette();
    initLightboxAndRubikHint();
  });
})();
