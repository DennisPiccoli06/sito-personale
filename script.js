/* ==========================================================================
   DENNIS PICCOLI — PORTFOLIO
   script.js — JavaScript vanilla, nessun build step, nessuna API key.

   Indice:
   1. Dati personali (email, GitHub, CV)
   2. Array PROGETTI (aggiungi qui le nuove card)
   3. Array GALLERIA (aggiungi qui le nuove foto)
   4. Risposte del terminale/chatbot
   5. Rendering progetti + filtri
   6. Rendering galleria + lightbox
   7. Effetti: reveal, tilt, glow, spotlight, typewriter
   8. Terminale interattivo
   9. Navbar, copia email, toast, avvio
   ========================================================================== */

'use strict';

/* ==========================================================================
   1. DATI PERSONALI
   --------------------------------------------------------------------------
   Email e link sono già configurati.
   ========================================================================== */
const EMAIL = 'dennis.piccoli2006@gmail.com';
const GITHUB_URL = 'https://github.com/DennisPiccoli06';
const CV_PATH = 'assets/CV_Dennis_Piccoli.pdf';

/* ==========================================================================
   2. PROGETTI
   --------------------------------------------------------------------------
   Per aggiungere una nuova card:
   1. copia un oggetto qui sotto (dalla parentesi { a } comprese)
   2. cambia id, title, category, categoryLabel, description, stack, links
   3. category può essere: "web" | "mobile" | "cv"
   4. salva: la card compare da sola, anche nei filtri.
   ========================================================================== */
const PROJECTS = [
  {
    id: 'app-personale-mobile',
    title: 'App Personale Mobile',
    category: 'mobile',
    categoryLabel: 'Mobile',
    description:
      "Applicazione mobile sviluppata con Ionic per raccogliere e organizzare contenuti personali. Un progetto nato per imparare la struttura di un'app cross-platform, dalla navigazione al layout.",
    stack: ['Ionic', 'TypeScript', 'HTML/CSS'],
    links: [
      // Sostituisci '#' con l'URL della scheda Google Play quando l'app sarà pubblicata.
      { label: 'Google Play', href: '#', icon: 'store' },
      { label: 'Repository', href: GITHUB_URL, icon: 'github', external: true }
    ]
  },
  {
    id: 'sito-web-aziendale',
    title: 'Sito Web Aziendale',
    category: 'web',
    categoryLabel: 'Web',
    description:
      "Progetto web completo pensato e realizzato per un'ipotetica azienda: presentazione dei servizi, layout responsive e sezione contatti. Un esercizio per portare un brief reale fino alla pubblicazione.",
    stack: ['HTML5', 'CSS3', 'JavaScript'],
    links: [
      { label: 'Repository', href: GITHUB_URL, icon: 'github', external: true }
    ]
  },
  {
    id: 'curriculum-vitae',
    title: 'Curriculum Vitae',
    category: 'cv',
    categoryLabel: 'CV & Altro',
    description:
      'Il mio CV aggiornato: percorso ITS, competenze tecniche, esperienze con hardware e sistemi, lavori stagionali. Consultabile online o scaricabile in PDF.',
    stack: ['PDF', 'ITS', 'Hardware', 'Esperienze'],
    links: [
      { label: 'Apri PDF', href: CV_PATH, icon: 'file', external: true },
      { label: 'Scarica', href: CV_PATH, icon: 'download', download: true }
    ]
  }
];

/* ==========================================================================
   3. GALLERIA
   --------------------------------------------------------------------------
   Carica le foto nella cartella img/ e aggiungi un oggetto qui sotto.
   Finché l'array è vuoto, il sito mostra dei segnaposto puliti.

   Esempio:
   { src: 'img/moto.jpg', alt: 'La mia moto', caption: 'Motori e curve', tag: 'Motori' },
   ========================================================================== */
const GALLERY = [];

/* ==========================================================================
   4. TERMINALE / CHATBOT — risposte in linguaggio naturale
   --------------------------------------------------------------------------
   Nessuna API: tutto gira in locale con matching di parole chiave.
   I testi sono HTML fidato (definito qui sotto), l'input utente viene
   sempre mostrato come testo semplice per evitare problemi di sicurezza.
   ========================================================================== */
const BOT = {
  welcome: `Ciao, sono il terminale di Dennis. La versione sintetica del portfolio: chiedimi quello che vuoi, senza formalità.\nProva con <span class="t-accent">chi-sei</span>, <span class="t-accent">competenze</span>, <span class="t-accent">hardware</span> o scrivi una domanda in italiano.`,
  who: `Sono Dennis Piccoli, 20 anni, studente Full Stack Developer all'ITS Smart Academy.\nIl mio punto forte non è (ancora) il codice perfetto: è il modo in cui affronto i problemi. Smonto, diagnostico, provo e rimonto finché non funziona. Dal ferro al software, senza scorciatoie.\nOra cerco uno stage curriculare per imparare sul campo.`,
  skills: `Quello che so fare oggi:\n- Hardware e sistemi: diagnostica guasti, assemblaggio e upgrade, dischi e partizioni, Windows 11\n- Frontend: HTML5, CSS3, JavaScript, design responsive\n- Mobile: basi di Ionic e sviluppo cross-platform\n- Workflow: Git, GitHub, GitHub Desktop, VS Code\nIl backend e la logica applicativa li sto costruendo un passo alla volta.`,
  hardware: `Qui mi sento a casa. Assemblo, diagnostico e riparo PC: capisco il guasto, scelgo i componenti giusti e rimetto tutto in piedi.\nUso un desktop aggiornato pezzo per pezzo, con Windows 11 e SSD. Prima di sostituire un componente, misuro e verifico. Non vado a tentativi.`,
  stage: `Sì, sto cercando uno stage curriculare. Cerco un'azienda dove si lavora su progetti reali e dove posso imparare da chi ne sa più di me.\nSono disponibile a raccontarti cosa so fare e cosa voglio imparare. Scrivimi: l'email è nella sezione contatti.`,
  contacts: `Puoi scrivermi a <span class="t-accent">${EMAIL}</span> oppure trovarmi su GitHub: <a href="${GITHUB_URL}" target="_blank" rel="noopener noreferrer">github.com/DennisPiccoli06</a>.\nPer lo stage sono raggiungibile quando vuoi, senza giri di parole.`,
  passions: `Fuori dal PC: motori, sport e qualsiasi cosa si possa smontare o costruire a mano. Mi piacciono i progetti reali, quelli che poi usi davvero.\nNon mi interessa sembrare più bravo di quello che sono: mi interessa capire come funzionano le cose.`,
  projects: `Ne trovi tre in evidenza: un'app mobile con Ionic, un sito aziendale responsive e il mio CV.\nIl portfolio è pensato per crescere: ogni card nasce da un oggetto JavaScript in <span class="t-accent">script.js</span>, quindi aggiungere un progetto è questione di minuti.`,
  studies: `Frequento ITS Smart Academy, indirizzo Full Stack Developer. Un percorso che unisce basi solide e pratica, dove sto mettendo ordine a quello che imparo da autodidatta.\nL'obiettivo è uno stage curriculare per fare esperienza vera.`,
  age: `Ho 20 anni. Abbastanza per aver già lavorato in magazzino, produzione e lavori stagionali; abbastanza giovane per imparare in fretta.`,
  cv: `Il CV aggiornato è in <span class="t-accent">assets/CV_Dennis_Piccoli.pdf</span>. Puoi aprirlo dal pulsante "Apri Curriculum" nella hero o dalla card del progetto.\nDentro trovi percorso ITS, competenze tecniche, hardware ed esperienze lavorative.`,
  help: `Comandi rapidi: <span class="t-accent">chi-sei</span>, <span class="t-accent">competenze</span>, <span class="t-accent">hardware</span>, <span class="t-accent">stage</span>, <span class="t-accent">passioni</span>, <span class="t-accent">progetti</span>, <span class="t-accent">contatti</span>, <span class="t-accent">clear</span>.\nPuoi anche scrivere una domanda in italiano: provo a rispondere come farebbe Dennis.`,
  thanks: `Figurati. Se vuoi continuare, prova con <span class="t-accent">stage</span> o <span class="t-accent">contatti</span>.`,
  bye: `Ci sono. Quando vuoi ripartire da qui.`,
  fallback: `Non ho una risposta pronta per questa, ma posso dirti quello che so: scrivi <span class="t-accent">chi-sei</span>, <span class="t-accent">competenze</span>, <span class="t-accent">hardware</span>, <span class="t-accent">stage</span>, <span class="t-accent">passioni</span>, <span class="t-accent">progetti</span> o <span class="t-accent">contatti</span>.\nSe preferisci, scrivimi via email: la trovi nella sezione Contatti.`,
  greeting: `Ciao. Sei nel posto giusto: chiedimi quello che vuoi su Dennis, sullo stage o sul suo modo di lavorare.\nProva con <span class="t-accent">chi-sei</span> o <span class="t-accent">competenze</span>.`
};

// Parole chiave -> risposta. L'ordine conta: le regole più specifiche stanno sopra.
const RULES = [
  { keys: ['chi sei', 'presentati', 'presentazione', 'parlami di te', 'nome', 'dennis'], reply: 'who' },
  { keys: ['competenz', 'sai fare', 'cosa sai', 'skill', 'capacita', 'conoscenz', 'tecnologie'], reply: 'skills' },
  { keys: ['hardware', 'assemblag', 'diagnost', 'ripar', 'component', 'scheda', 'ssd', 'windows', 'pc', 'computer', 'ferro'], reply: 'hardware' },
  { keys: ['stage', 'tirocin', 'disponib', 'opportunit', 'assum', 'curriculare', 'azienda'], reply: 'stage' },
  { keys: ['contatt', 'email', 'mail', 'github', 'scriverti', 'linkedin'], reply: 'contacts' },
  { keys: ['passion', 'hobby', 'tempo libero', 'motori', 'moto', 'auto', 'sport', 'calcio'], reply: 'passions' },
  { keys: ['progett', 'portfolio', 'ionic', 'sito web', 'app mobile'], reply: 'projects' },
  { keys: ['studi', 'its', 'academy', 'scuola', 'formazione', 'corso', 'universita'], reply: 'studies' },
  { keys: ['quanti anni', 'eta', 'anni'], reply: 'age' },
  { keys: ['curriculum', 'cv'], reply: 'cv' },
  { keys: ['grazie', 'thanks', 'thank'], reply: 'thanks' },
  { keys: ['ciao', 'salve', 'hey', 'buongiorno', 'buonasera'], reply: 'greeting' },
  { keys: ['arrivederci', 'a dopo', 'bye'], reply: 'bye' }
];

/* ==========================================================================
   UTILITY
   ========================================================================== */

/** Riduce una frase a minuscolo, senza accenti e senza punteggiatura. */
function normalizeText(value) {
  return String(value)
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Crea un'icona SVG usando lo sprite definito in index.html. */
function iconSvg(symbolId, className) {
  const cls = className || 'icon';
  return `<svg class="${cls}" aria-hidden="true"><use href="#${symbolId}"></use></svg>`;
}

/** Restituisce la risposta giusta in base alle parole chiave. */
function getReply(normalized) {
  if (normalized === 'help' || normalized === 'aiuto' || normalized === 'comandi') {
    return BOT.help;
  }
  for (const rule of RULES) {
    if (rule.keys.some((key) => normalized.includes(key))) {
      return BOT[rule.reply];
    }
  }
  return BOT.fallback;
}

/* ==========================================================================
   5. PROGETTI — rendering e filtri
   ========================================================================== */
const CATEGORY_ICON = {
  web: 'i-globe',
  mobile: 'i-mobile',
  cv: 'i-file'
};

const LINK_ICON = {
  github: 'i-github',
  store: 'i-play',
  file: 'i-file',
  download: 'i-download',
  external: 'i-external',
  code: 'i-code'
};

function buildProjectLink(link) {
  const symbol = LINK_ICON[link.icon] || 'i-external';
  const iconClass = symbol === 'i-github' ? 'icon icon-brand' : 'icon';
  const classes = 'project-link' + (link.disabled ? ' disabled' : '');

  const attributes = [];
  if (link.external) {
    attributes.push('target="_blank"', 'rel="noopener noreferrer"');
  }
  if (link.download) {
    attributes.push('download');
  }
  if (link.disabled) {
    attributes.push('aria-disabled="true"', 'tabindex="-1"');
  }

  const href = link.disabled ? '#' : link.href;

  return `<a class="${classes}" href="${href}" ${attributes.join(' ')}>${iconSvg(symbol, iconClass)}<span>${link.label}</span></a>`;
}

function buildProjectCard(project, index) {
  const stack = project.stack
    .map((item) => `<span class="stack-tag">${item}</span>`)
    .join('');
  const links = project.links.map(buildProjectLink).join('');
  const icon = CATEGORY_ICON[project.category] || 'i-code';

  return `
    <div class="reveal project-reveal" style="transition-delay:${Math.min(index * 70, 280)}ms">
      <article class="project-card tilt glow-card">
        <div class="project-top">
          <div class="project-icon">${iconSvg(icon)}</div>
          <span class="project-cat">${project.categoryLabel}</span>
        </div>
        <h3>${project.title}</h3>
        <p>${project.description}</p>
        <div class="project-stack">${stack}</div>
        <div class="project-links">${links}</div>
      </article>
    </div>`;
}

function renderProjects(filter) {
  const grid = document.getElementById('projects-grid');
  if (!grid) return;

  const current = filter || 'all';
  const list = current === 'all'
    ? PROJECTS
    : PROJECTS.filter((project) => project.category === current);

  if (!list.length) {
    grid.innerHTML = '<p class="projects-empty">Nessun progetto in questa categoria, per ora.</p>';
    return;
  }

  grid.innerHTML = list.map(buildProjectCard).join('');

  observeReveal(grid);
  bindTilt(grid);
  bindGlow(grid);
}

function initFilters() {
  const buttons = document.querySelectorAll('.filter');

  buttons.forEach((button) => {
    button.setAttribute('aria-pressed', button.classList.contains('is-active') ? 'true' : 'false');

    button.addEventListener('click', () => {
      buttons.forEach((other) => {
        other.classList.remove('is-active');
        other.setAttribute('aria-pressed', 'false');
      });
      button.classList.add('is-active');
      button.setAttribute('aria-pressed', 'true');
      renderProjects(button.dataset.filter);
    });
  });
}

/* ==========================================================================
   6. GALLERIA — rendering + lightbox
   ========================================================================== */
function renderGallery() {
  const grid = document.getElementById('gallery-grid');
  const hint = document.getElementById('gallery-hint');
  if (!grid || !hint) return;

  if (!GALLERY.length) {
    const placeholders = [
      { label: 'Motori', icon: 'i-wrench' },
      { label: 'Sport', icon: 'i-target' },
      { label: 'Progetti manuali', icon: 'i-sparkles' }
    ];

    grid.innerHTML = placeholders
      .map((item) => `
        <div class="gallery-placeholder reveal">
          ${iconSvg(item.icon)}
          <span>${item.label}</span>
          <small>foto in arrivo</small>
        </div>`)
      .join('');

    hint.innerHTML = `
      <div class="gallery-hint reveal">
        <div class="gallery-hint-icon">${iconSvg('i-sparkles')}</div>
        <div>
          <h4>La galleria è pronta, mancano solo le foto</h4>
          <p>Carica le immagini nella cartella <code>img/</code> e aggiungi un oggetto all'array
            <code>GALLERY</code> in <code>script.js</code>. Le card si generano da sole, senza toccare l'HTML.</p>
          <code class="code-snippet">// script.js
const GALLERY = [
  { src: 'img/moto.jpg', alt: 'La mia moto', caption: 'Motori e curve', tag: 'Motori' }
];</code>
        </div>
      </div>`;
  } else {
    grid.innerHTML = GALLERY
      .map((item, index) => `
        <figure class="gallery-card reveal" style="transition-delay:${Math.min(index * 60, 300)}ms">
          <img src="${item.src}" alt="${item.alt || ''}" loading="lazy" />
          <figcaption class="gallery-cap">
            ${item.tag ? `<span class="gallery-tag">${item.tag}</span>` : ''}
            <span>${item.caption || ''}</span>
          </figcaption>
        </figure>`)
      .join('');

    grid.querySelectorAll('.gallery-card').forEach((card) => {
      const image = card.querySelector('img');
      const caption = card.querySelector('.gallery-cap span:last-child');

      card.addEventListener('click', () => {
        if (!image) return;
        openLightbox(image.getAttribute('src'), image.getAttribute('alt') || (caption ? caption.textContent : ''));
      });
    });

    hint.innerHTML = '';
  }

  observeReveal(grid);
  observeReveal(hint);
}

function openLightbox(src, alt) {
  const lightbox = document.getElementById('lightbox');
  const image = document.getElementById('lightbox-img');
  const caption = document.getElementById('lightbox-caption');
  if (!lightbox || !image) return;

  image.setAttribute('src', src || '');
  image.setAttribute('alt', alt || '');
  if (caption) caption.textContent = alt || '';

  lightbox.classList.add('is-open');
  lightbox.setAttribute('aria-hidden', 'false');
}

function closeLightbox() {
  const lightbox = document.getElementById('lightbox');
  const image = document.getElementById('lightbox-img');
  if (!lightbox) return;

  lightbox.classList.remove('is-open');
  lightbox.setAttribute('aria-hidden', 'true');
  if (image) image.setAttribute('src', '');
}

function initLightbox() {
  const lightbox = document.getElementById('lightbox');
  const closeButton = document.getElementById('lightbox-close');
  if (!lightbox || !closeButton) return;

  closeButton.addEventListener('click', closeLightbox);

  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeLightbox();
  });
}

/* ==========================================================================
   7. EFFETTI
   ========================================================================== */

/* --- Scroll reveal con IntersectionObserver --- */
let revealObserver = null;

function initReveal() {
  const items = document.querySelectorAll('.reveal');

  if (!('IntersectionObserver' in window)) {
    items.forEach((item) => item.classList.add('is-visible'));
    return;
  }

  revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -60px 0px'
  });

  items.forEach((item) => revealObserver.observe(item));
}

function observeReveal(scope) {
  if (!scope) return;

  if (!revealObserver) {
    scope.querySelectorAll('.reveal').forEach((item) => item.classList.add('is-visible'));
    return;
  }

  scope.querySelectorAll('.reveal:not(.is-visible)').forEach((item) => revealObserver.observe(item));
}

/* --- 3D tilt sulle card progetto --- */
function bindTilt(scope) {
  scope.querySelectorAll('.tilt').forEach((card) => {
    if (card.dataset.tiltBound === 'true') return;
    card.dataset.tiltBound = 'true';

    const maxDeg = 8;
    let frame = null;

    const handleMove = (event) => {
      const rect = card.getBoundingClientRect();
      const percentX = (event.clientX - rect.left) / rect.width;
      const percentY = (event.clientY - rect.top) / rect.height;
      const rotateX = (0.5 - percentY) * maxDeg * 2;
      const rotateY = (percentX - 0.5) * maxDeg * 2;

      if (frame) cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        card.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`;
      });
    };

    const handleLeave = () => {
      card.classList.remove('is-tilting');
      if (frame) cancelAnimationFrame(frame);
      card.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg)';
    };

    card.addEventListener('pointerenter', () => card.classList.add('is-tilting'));
    card.addEventListener('pointermove', handleMove);
    card.addEventListener('pointerleave', handleLeave);
  });
}

/* --- Bordo luminoso che segue il puntatore --- */
function bindGlow(scope) {
  scope.querySelectorAll('.glow-card').forEach((card) => {
    if (card.dataset.glowBound === 'true') return;
    card.dataset.glowBound = 'true';

    card.addEventListener('pointermove', (event) => {
      const rect = card.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width) * 100;
      const y = ((event.clientY - rect.top) / rect.height) * 100;
      card.style.setProperty('--gx', `${x}%`);
      card.style.setProperty('--gy', `${y}%`);
    });
  });
}

/* --- Cursor spotlight (alone che segue il mouse) --- */
function initSpotlight() {
  const spotlight = document.getElementById('spotlight');
  if (!spotlight) return;

  const finePointer = window.matchMedia('(pointer: fine)').matches;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!finePointer || reducedMotion) {
    spotlight.style.display = 'none';
    return;
  }

  let targetX = window.innerWidth * 0.5;
  let targetY = window.innerHeight * 0.25;
  let currentX = targetX;
  let currentY = targetY;
  let isActive = false;

  window.addEventListener('pointermove', (event) => {
    targetX = event.clientX;
    targetY = event.clientY;
    if (!isActive) {
      isActive = true;
      spotlight.classList.add('is-on');
    }
  }, { passive: true });

  const render = () => {
    currentX += (targetX - currentX) * 0.12;
    currentY += (targetY - currentY) * 0.12;
    spotlight.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
    requestAnimationFrame(render);
  };

  requestAnimationFrame(render);
}

/* --- Typewriter del sottotitolo hero --- */
const TYPE_PHRASES = [
  'Studente ITS Full Stack Developer',
  'Hardware, Diagnostica & Assemblaggio PC',
  'Sviluppo Web & Mobile con Ionic'
];

function initTypewriter() {
  const element = document.getElementById('typewriter');
  if (!element) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion) {
    element.textContent = TYPE_PHRASES[0];
    return;
  }

  let phraseIndex = 0;
  let charIndex = 0;
  let deleting = false;

  const tick = () => {
    const phrase = TYPE_PHRASES[phraseIndex];

    if (!deleting) {
      charIndex += 1;
      element.textContent = phrase.slice(0, charIndex);

      if (charIndex === phrase.length) {
        deleting = true;
        window.setTimeout(tick, 1700);
        return;
      }

      window.setTimeout(tick, 55 + Math.random() * 45);
    } else {
      charIndex -= 1;
      element.textContent = phrase.slice(0, charIndex);

      if (charIndex === 0) {
        deleting = false;
        phraseIndex = (phraseIndex + 1) % TYPE_PHRASES.length;
        window.setTimeout(tick, 280);
        return;
      }

      window.setTimeout(tick, 26);
    }
  };

  tick();
}

/* ==========================================================================
   8. TERMINALE INTERATTIVO
   ========================================================================== */
function initTerminal() {
  const output = document.getElementById('terminal-output');
  const form = document.getElementById('terminal-form');
  const input = document.getElementById('terminal-input');
  const chips = document.getElementById('terminal-chips');
  const terminal = document.getElementById('terminal');
  if (!output || !form || !input) return;

  let replyToken = 0;

  const scrollToBottom = () => {
    requestAnimationFrame(() => {
      output.scrollTop = output.scrollHeight;
    });
  };

  const appendUser = (text) => {
    const row = document.createElement('div');
    row.className = 't-user';

    const prompt = document.createElement('span');
    prompt.className = 't-prompt';
    prompt.textContent = 'visitor@portfolio:~$';

    const command = document.createElement('span');
    command.className = 't-cmd';
    command.textContent = text;

    row.append(prompt, command);
    output.appendChild(row);
    scrollToBottom();
  };

  const appendBot = (html) => {
    const block = document.createElement('div');
    block.className = 't-bot t-line';
    block.innerHTML = html;
    output.appendChild(block);
    scrollToBottom();
  };

  const appendTyping = () => {
    const box = document.createElement('div');
    box.className = 't-typing';
    box.innerHTML = '<span></span><span></span><span></span>';
    output.appendChild(box);
    scrollToBottom();
    return box;
  };

  const clearTerminal = () => {
    output.innerHTML = '';
    appendBot(BOT.welcome);
  };

  const run = (rawValue) => {
    const value = (rawValue || '').trim();
    if (!value) return;

    const normalized = normalizeText(value);
    const token = (replyToken += 1);

    appendUser(value);

    if (['clear', 'cls', 'pulisci', 'reset'].includes(normalized)) {
      clearTerminal();
      return;
    }

    const reply = getReply(normalized);
    const typing = appendTyping();

    window.setTimeout(() => {
      if (token !== replyToken) {
        typing.remove();
        return;
      }
      typing.remove();
      appendBot(reply);
    }, 420 + Math.random() * 260);
  };

  // Messaggio di benvenuto
  output.innerHTML = '';
  appendBot(BOT.welcome);

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const value = input.value;
    input.value = '';
    run(value);
  });

  if (chips) {
    chips.querySelectorAll('[data-cmd]').forEach((button) => {
      button.addEventListener('click', () => {
        run(button.dataset.cmd);
        input.focus();
      });
    });
  }

  // Cliccando sul terminale si riattiva l'input (tranne su link e pulsanti)
  if (terminal) {
    terminal.addEventListener('click', (event) => {
      if (event.target.closest('a, button, input')) return;
      input.focus();
    });
  }
}

/* ==========================================================================
   9. NAVBAR, EMAIL, TOAST, AVVIO
   ========================================================================== */
function initNav() {
  const shell = document.getElementById('nav-shell');
  const menu = document.getElementById('nav-menu');
  const toggle = document.getElementById('menu-toggle');
  if (!shell || !menu || !toggle) return;

  const iconUse = toggle.querySelector('use');

  const closeMenu = () => {
    menu.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Apri menu');
    if (iconUse) iconUse.setAttribute('href', '#i-menu');
  };

  toggle.addEventListener('click', () => {
    const isOpen = menu.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(isOpen));
    toggle.setAttribute('aria-label', isOpen ? 'Chiudi menu' : 'Apri menu');
    if (iconUse) iconUse.setAttribute('href', isOpen ? '#i-close' : '#i-menu');
  });

  menu.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));

  window.addEventListener('scroll', () => {
    shell.classList.toggle('is-scrolled', window.scrollY > 8);
  }, { passive: true });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeMenu();
  });
}

let toastTimer = null;

function showToast(message) {
  const toast = document.getElementById('toast');
  const text = document.getElementById('toast-text');
  if (!toast || !text) return;

  text.textContent = message;
  toast.classList.add('is-visible');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 2600);
}

function initEmail() {
  // Mostra l'email corrente in tutti i punti marcati con data-email
  document.querySelectorAll('[data-email]').forEach((element) => {
    element.textContent = EMAIL;
    if (element.tagName === 'A') {
      element.setAttribute('href', `mailto:${EMAIL}`);
    }
  });

  const copyButton = document.getElementById('copy-email');
  if (!copyButton) return;

  copyButton.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      showToast('Email copiata negli appunti');
    } catch (error) {
      // Fallback per browser senza Clipboard API / contesti non sicuri
      const helper = document.createElement('textarea');
      helper.value = EMAIL;
      helper.setAttribute('readonly', '');
      helper.style.position = 'fixed';
      helper.style.opacity = '0';
      document.body.appendChild(helper);
      helper.select();

      try {
        document.execCommand('copy');
        showToast('Email copiata negli appunti');
      } catch (fallbackError) {
        showToast('Copia non riuscita: ' + EMAIL);
      }

      helper.remove();
    }
  });
}

function setYear() {
  const year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
}

/* ==========================================================================
   AVVIO
   ========================================================================== */
function init() {
  initReveal();

  renderProjects('all');
  renderGallery();

  bindGlow(document);
  bindTilt(document);

  initFilters();
  initTypewriter();
  initSpotlight();
  initTerminal();
  initNav();
  initEmail();
  initLightbox();
  setYear();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
