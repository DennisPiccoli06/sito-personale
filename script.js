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
   0. DUE PERSONALITÀ — TECH ↔ RACE
   --------------------------------------------------------------------------
   La scelta viene salvata in localStorage e applicata con l'attributo
   data-persona su <html>. La visibilità dei blocchi è gestita dal CSS.
   ========================================================================== */
const PERSONA_KEY = 'persona';

const PERSONA_META = {
  tech: {
    title: 'Dennis Piccoli — Bench & Build | PC, diagnosi e codice',
    description: "Dennis Piccoli: assemblaggio e assistenza PC, sviluppo Full Stack all'ITS Smart Academy. La modalità TECH, tra banco, diagnosi e codice.",
    theme: '#090d16'
  },
  race: {
    title: 'Dennis Piccoli — Polini & Dirt | Minimoto e motocross',
    description: 'Dennis Piccoli: minimoto Polini, motocross e officina fai-da-te. La modalità RACE, tra polvere, carburazione e pista.',
    theme: '#0b0807'
  }
};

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
   Carica le foto nella cartella img/ e aggiorna gli oggetti qui sotto.
   Se un'immagine non esiste, la card mostra un segnaposto "Aggiungi qui
   la tua foto" con il percorso del file.

   Campi:
   - src: percorso dell'immagine (es. 'img/polini-01.jpg')
   - cat: 'bench' | 'polini' | 'motocross' (usato dai filtri)
   - alt: testo alternativo (accessibilità)
   - caption: didascalia mostrata sotto/sulla foto
   - tag: etichetta breve mostrata sulla card

   Esempio:
   { src: 'img/polini-01.jpg', cat: 'polini', alt: 'La mia Polini', caption: 'Dopo il tagliando', tag: 'Minimoto Polini' },
   ========================================================================== */
const GALLERY = [
  {
    src: 'img/tech-pc-01.jpg',
    cat: 'bench',
    alt: 'Il mio desktop appena assemblato',
    caption: 'Desktop principale, appena rimontato',
    tag: 'PC / Bench'
  },
  {
    src: 'img/polini-01.jpg',
    cat: 'polini',
    alt: 'La mia minimoto Polini',
    caption: 'La Polini dopo il tagliando',
    tag: 'Minimoto Polini'
  },
  {
    src: 'img/motocross-01.jpg',
    cat: 'motocross',
    alt: 'Una giornata di motocross',
    caption: 'Polvere, curve e sorrisi',
    tag: 'Motocross'
  }
];

/* ==========================================================================
   4. TERMINALE / CHATBOT — risposte in linguaggio naturale
   --------------------------------------------------------------------------
   Nessuna API: tutto gira in locale con matching di parole chiave.
   I testi sono HTML fidato (definito qui sotto), l'input utente viene
   sempre mostrato come testo semplice per evitare problemi di sicurezza.
   ========================================================================== */
const BOT = {
  welcome: `Ciao, sono il terminale di Dennis. La versione sintetica del sito: chiedimi quello che vuoi, senza formalità.\nProva con <span class="t-accent">chi-sei</span>, <span class="t-accent">competenze</span>, <span class="t-accent">hardware</span>, <span class="t-accent">motori</span> o scrivi una domanda in italiano.`,
  who: `Sono Dennis Piccoli, 20 anni, studente Full Stack Developer all'ITS Smart Academy.\nHo due passioni che si assomigliano più di quanto sembri: l'informatica (assemblaggio, diagnosi e assistenza PC) e i motori (minimoto Polini e motocross).\nIl mio punto forte non è (ancora) il codice perfetto: è il modo in cui affronto i problemi. Smonto, diagnostico, provo e rimonto finché non funziona. Dal ferro al software, dalla pista all'officina.`,
  skills: `Quello che so fare oggi:\n- Hardware e sistemi: diagnostica guasti, assemblaggio e upgrade, dischi e partizioni, Windows 11\n- Frontend: HTML5, CSS3, JavaScript, design responsive\n- Mobile: basi di Ionic e sviluppo cross-platform\n- Workflow: Git, GitHub, GitHub Desktop, VS Code\nIl backend e la logica applicativa li sto costruendo un passo alla volta.`,
  hardware: `Qui mi sento a casa. Assemblo, diagnostico e riparo PC: capisco il guasto, scelgo i componenti giusti e rimetto tutto in piedi.\nUso un desktop aggiornato pezzo per pezzo, con Windows 11 e SSD. Prima di sostituire un componente, misuro e verifico. Non vado a tentativi.`,
  motors: `L'altra metà del tempo: minimoto Polini e motocross. In garage faccio manutenzione, carburazione e rapporti; in pista cerco di migliorare un giro alla volta.\nSe vuoi vedere qualcosa, passa alla modalità RACE o dai un'occhiata alla galleria.`,
  stage: `Sì, sto cercando uno stage curriculare. Cerco un'azienda dove si lavora su progetti reali e dove posso imparare da chi ne sa più di me.\nSono disponibile a raccontarti cosa so fare e cosa voglio imparare. Scrivimi: l'email è nella sezione contatti.`,
  contacts: `Puoi scrivermi a <span class="t-accent">${EMAIL}</span> oppure trovarmi su GitHub: <a href="${GITHUB_URL}" target="_blank" rel="noopener noreferrer">github.com/DennisPiccoli06</a>.\nPer lo stage sono raggiungibile quando vuoi, senza giri di parole.`,
  passions: `Fuori dal PC: la minimoto Polini, il motocross e qualsiasi cosa si possa smontare o costruire a mano. Mi piacciono i progetti reali, quelli che poi usi davvero.\nNon mi interessa sembrare più bravo di quello che sono: mi interessa capire come funzionano le cose.`,
  projects: `Ne trovi tre in evidenza: un'app mobile con Ionic, un sito aziendale responsive e il mio CV.\nIl portfolio è pensato per crescere: ogni card nasce da un oggetto JavaScript in <span class="t-accent">script.js</span>, quindi aggiungere un progetto è questione di minuti.`,
  studies: `Frequento ITS Smart Academy, indirizzo Full Stack Developer. Un percorso che unisce basi solide e pratica, dove sto mettendo ordine a quello che imparo da autodidatta.\nL'obiettivo è uno stage curriculare per fare esperienza vera.`,
  age: `Ho 20 anni. Abbastanza per aver già lavorato in magazzino, produzione e lavori stagionali; abbastanza giovane per imparare in fretta.`,
  cv: `Il CV aggiornato è in <span class="t-accent">assets/CV_Dennis_Piccoli.pdf</span>. Puoi aprirlo dal pulsante "Apri Curriculum" nella hero o dalla card del progetto.\nDentro trovi percorso ITS, competenze tecniche, hardware ed esperienze lavorative.`,
  help: `Comandi rapidi: <span class="t-accent">chi-sei</span>, <span class="t-accent">competenze</span>, <span class="t-accent">hardware</span>, <span class="t-accent">motori</span>, <span class="t-accent">stage</span>, <span class="t-accent">passioni</span>, <span class="t-accent">progetti</span>, <span class="t-accent">contatti</span>, <span class="t-accent">clear</span>.\nPuoi anche scrivere una domanda in italiano: provo a rispondere come farebbe Dennis.`,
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
  { keys: ['motori', 'moto', 'polini', 'minimoto', 'motocross', 'cross', 'carburazione', 'rapporti', 'pista', 'officina', 'garage', 'due tempi'], reply: 'motors' },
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
  const buttons = document.querySelectorAll('.projects-filter');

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
   6. GALLERIA — rendering + filtri + lightbox
   ========================================================================== */
const GALLERY_LABELS = {
  bench: 'PC / Bench',
  polini: 'Minimoto Polini',
  motocross: 'Motocross'
};

let galleryFilter = 'all';
let lightboxItems = [];
let lightboxIndex = 0;
let lightboxOpener = null;

function escapeHtml(value) {
  return String(value == null ? '' : value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function galleryHintMarkup() {
  return `
    <div class="gallery-hint reveal">
      <div class="gallery-hint-icon">${iconSvg('i-camera')}</div>
      <div>
        <h4>Come aggiungere le tue foto</h4>
        <p>Metti i file nella cartella <code>img/</code> e aggiorna l'array
          <code>GALLERY</code> in <code>script.js</code>. Nomi consigliati:
          <code>img/tech-pc-01.jpg</code>, <code>img/polini-01.jpg</code>,
          <code>img/motocross-01.jpg</code>.</p>
        <code class="code-snippet">// script.js
const GALLERY = [
  { src: 'img/polini-01.jpg', cat: 'polini', alt: 'La mia Polini', caption: 'Dopo il tagliando', tag: 'Minimoto Polini' }
];</code>
      </div>
    </div>`;
}

function buildGalleryCard(item, index) {
  const label = item.tag || GALLERY_LABELS[item.cat] || '';
  return `
    <figure class="gallery-card reveal" data-cat="${escapeHtml(item.cat || 'all')}" data-src="${escapeHtml(item.src)}" tabindex="0" role="button" aria-label="Apri foto: ${escapeHtml(item.caption || item.alt || 'galleria')}" style="transition-delay:${Math.min(index * 60, 300)}ms">
      <img src="${escapeHtml(item.src)}" alt="${escapeHtml(item.alt || '')}" loading="lazy" decoding="async" />
      <figcaption class="gallery-cap">
        ${label ? `<span class="gallery-tag">${escapeHtml(label)}</span>` : ''}
        <span>${escapeHtml(item.caption || '')}</span>
      </figcaption>
    </figure>`;
}

function bindGalleryCards(grid) {
  grid.querySelectorAll('.gallery-card').forEach((card) => {
    const image = card.querySelector('img');
    const src = card.getAttribute('data-src') || '';

    const markLoaded = () => {
      card.dataset.loaded = 'true';
      card.classList.add('is-loaded');
    };

    const markMissing = () => {
      card.dataset.loaded = 'false';
      card.classList.add('is-missing');
      card.removeAttribute('tabindex');
      card.removeAttribute('role');
      card.removeAttribute('aria-label');
      card.innerHTML = `
        <div class="gallery-ph">
          ${iconSvg('i-camera')}
          <span>Aggiungi qui la tua foto</span>
          <small>${escapeHtml(src)}</small>
        </div>`;
    };

    if (image) {
      image.addEventListener('load', markLoaded);
      image.addEventListener('error', markMissing);
      if (image.complete) {
        if (image.naturalWidth > 0) markLoaded();
        else markMissing();
      }
    }

    const open = () => {
      if (card.dataset.loaded === 'true') openLightbox(src, card);
    };

    card.addEventListener('click', open);
    card.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        open();
      }
    });
  });
}

function renderGallery() {
  const grid = document.getElementById('gallery-grid');
  const hint = document.getElementById('gallery-hint');
  if (!grid || !hint) return;

  const list = galleryFilter === 'all'
    ? GALLERY
    : GALLERY.filter((item) => item.cat === galleryFilter);

  if (!list.length) {
    grid.innerHTML = '<p class="projects-empty">Nessuna foto in questa categoria, per ora.</p>';
  } else {
    grid.innerHTML = list.map(buildGalleryCard).join('');
    bindGalleryCards(grid);
  }

  hint.innerHTML = galleryHintMarkup();

  observeReveal(grid);
  observeReveal(hint);
}

function initGalleryFilters() {
  const buttons = document.querySelectorAll('.gallery-filter');

  buttons.forEach((button) => {
    button.setAttribute('aria-pressed', button.classList.contains('is-active') ? 'true' : 'false');

    button.addEventListener('click', () => {
      buttons.forEach((other) => {
        other.classList.remove('is-active');
        other.setAttribute('aria-pressed', 'false');
      });
      button.classList.add('is-active');
      button.setAttribute('aria-pressed', 'true');
      galleryFilter = button.dataset.galleryFilter || 'all';
      renderGallery();
    });
  });
}

function showLightboxAt(index) {
  const lightbox = document.getElementById('lightbox');
  const image = document.getElementById('lightbox-img');
  const caption = document.getElementById('lightbox-caption');
  const counter = document.getElementById('lightbox-counter');
  const prev = document.getElementById('lightbox-prev');
  const next = document.getElementById('lightbox-next');
  if (!lightbox || !image || !lightboxItems.length) return;

  lightboxIndex = (index + lightboxItems.length) % lightboxItems.length;
  const item = lightboxItems[lightboxIndex];

  image.setAttribute('src', item.src);
  image.setAttribute('alt', item.alt || '');
  if (caption) caption.textContent = item.caption || item.alt || '';
  if (counter) counter.textContent = `${lightboxIndex + 1} / ${lightboxItems.length}`;

  const single = lightboxItems.length < 2;
  if (prev) prev.style.visibility = single ? 'hidden' : 'visible';
  if (next) next.style.visibility = single ? 'hidden' : 'visible';
}

function openLightbox(src, opener) {
  const lightbox = document.getElementById('lightbox');
  if (!lightbox) return;

  const cards = Array.from(document.querySelectorAll('.gallery-card'))
    .filter((card) => card.dataset.loaded === 'true');

  lightboxItems = cards.map((card) => {
    const match = GALLERY.find((item) => item.src === card.getAttribute('data-src'));
    return {
      src: card.getAttribute('data-src') || '',
      alt: (match && match.alt) || '',
      caption: (match && match.caption) || ''
    };
  });

  if (!lightboxItems.length) return;

  let start = lightboxItems.findIndex((item) => item.src === src);
  if (start < 0) start = 0;

  lightboxOpener = opener || document.activeElement;
  showLightboxAt(start);

  lightbox.classList.add('is-open');
  lightbox.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';

  const closeButton = document.getElementById('lightbox-close');
  if (closeButton) closeButton.focus();
}

function closeLightbox() {
  const lightbox = document.getElementById('lightbox');
  const image = document.getElementById('lightbox-img');
  if (!lightbox || !lightbox.classList.contains('is-open')) return;

  lightbox.classList.remove('is-open');
  lightbox.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  if (image) image.setAttribute('src', '');

  if (lightboxOpener && typeof lightboxOpener.focus === 'function') {
    lightboxOpener.focus();
  }
  lightboxOpener = null;
}

function initLightbox() {
  const lightbox = document.getElementById('lightbox');
  const closeButton = document.getElementById('lightbox-close');
  const prevButton = document.getElementById('lightbox-prev');
  const nextButton = document.getElementById('lightbox-next');
  if (!lightbox || !closeButton) return;

  closeButton.addEventListener('click', closeLightbox);
  if (prevButton) prevButton.addEventListener('click', () => showLightboxAt(lightboxIndex - 1));
  if (nextButton) nextButton.addEventListener('click', () => showLightboxAt(lightboxIndex + 1));

  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', (event) => {
    if (!lightbox.classList.contains('is-open')) return;

    if (event.key === 'Escape') {
      closeLightbox();
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      showLightboxAt(lightboxIndex - 1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      showLightboxAt(lightboxIndex + 1);
    } else if (event.key === 'Tab') {
      const focusables = lightbox.querySelectorAll('button');
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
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

/* --- Typewriter dei sottotitoli hero (una frase per modalità) --- */
const TYPE_PHRASES = {
  tech: [
    'Assemblaggio & assistenza PC',
    'Diagnostica guasti hardware',
    'Full Stack in formazione',
    'Windows 11, SSD e upgrade'
  ],
  race: [
    'Minimoto Polini, motocross e officina',
    'Carburazione & rapporti',
    'Manutenzione fai-da-te',
    'Polvere, curve e testa bassa'
  ]
};

function startTypewriter(element, phrases) {
  if (!element || !phrases || !phrases.length) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion) {
    element.textContent = phrases[0];
    return;
  }

  let phraseIndex = 0;
  let charIndex = 0;
  let deleting = false;

  const tick = () => {
    const phrase = phrases[phraseIndex];

    if (!deleting) {
      charIndex += 1;
      element.textContent = phrase.slice(0, charIndex);

      if (charIndex === phrase.length) {
        deleting = true;
        window.setTimeout(tick, 1900);
        return;
      }

      window.setTimeout(tick, 55 + Math.random() * 45);
    } else {
      charIndex -= 1;
      element.textContent = phrase.slice(0, charIndex);

      if (charIndex === 0) {
        deleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        window.setTimeout(tick, 300);
        return;
      }

      window.setTimeout(tick, 26);
    }
  };

  tick();
}

function initTypewriter() {
  startTypewriter(document.getElementById('typewriter'), TYPE_PHRASES.tech);
  startTypewriter(document.getElementById('typewriter-race'), TYPE_PHRASES.race);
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
   10. PERSONALITÀ — cambio modalità e persistenza
   ========================================================================== */
function getStoredPersona() {
  try {
    const stored = window.localStorage.getItem(PERSONA_KEY);
    if (stored === 'race' || stored === 'tech') return stored;
  } catch (error) {
    /* localStorage non disponibile */
  }
  return document.documentElement.getAttribute('data-persona') === 'race' ? 'race' : 'tech';
}

function revealActiveBlocks(persona) {
  window.requestAnimationFrame(() => {
    document.querySelectorAll('.reveal:not(.is-visible)').forEach((element) => {
      const scope = element.closest('[data-persona-only]');
      if (scope && scope.getAttribute('data-persona-only') !== persona) return;

      const rect = element.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        element.classList.add('is-visible');
      }
    });
  });
}

function applyPersona(persona, options) {
  const settings = options || {};
  const safe = persona === 'race' ? 'race' : 'tech';

  document.documentElement.setAttribute('data-persona', safe);

  document.querySelectorAll('[data-persona-btn]').forEach((button) => {
    const isActive = button.getAttribute('data-persona-btn') === safe;
    button.setAttribute('aria-checked', String(isActive));
    button.setAttribute('tabindex', isActive ? '0' : '-1');
    button.classList.toggle('is-active', isActive);
  });

  const meta = PERSONA_META[safe];
  if (meta) {
    document.title = meta.title;
    const description = document.querySelector('meta[name="description"]');
    if (description) description.setAttribute('content', meta.description);
    const themeColor = document.querySelector('meta[name="theme-color"]');
    if (themeColor) themeColor.setAttribute('content', meta.theme);
  }

  if (settings.persist !== false) {
    try {
      window.localStorage.setItem(PERSONA_KEY, safe);
    } catch (error) {
      /* ignora: la scelta vale solo per questa visita */
    }
  }

  revealActiveBlocks(safe);
}

function initPersonaSwitch() {
  const buttons = Array.from(document.querySelectorAll('[data-persona-btn]'));

  if (!buttons.length) {
    applyPersona(getStoredPersona(), { persist: false });
    return;
  }

  const activate = (persona) => applyPersona(persona);

  buttons.forEach((button, index) => {
    button.addEventListener('click', () => activate(button.getAttribute('data-persona-btn')));

    button.addEventListener('keydown', (event) => {
      const keys = ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End'];
      if (!keys.includes(event.key)) return;

      event.preventDefault();
      let nextIndex = index;

      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
        nextIndex = (index + 1) % buttons.length;
      } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
        nextIndex = (index - 1 + buttons.length) % buttons.length;
      } else if (event.key === 'Home') {
        nextIndex = 0;
      } else if (event.key === 'End') {
        nextIndex = buttons.length - 1;
      }

      const target = buttons[nextIndex];
      activate(target.getAttribute('data-persona-btn'));
      target.focus();
    });
  });

  applyPersona(getStoredPersona(), { persist: false });
}

/* ==========================================================================
   AVVIO
   ========================================================================== */
function init() {
  initPersonaSwitch();
  initReveal();

  renderProjects('all');
  renderGallery();

  bindGlow(document);
  bindTilt(document);

  initFilters();
  initGalleryFilters();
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
