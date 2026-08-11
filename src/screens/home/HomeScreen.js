import './home.css';
import { iconHtml } from '../../styles/icons.js';
import { getRecentVisits } from '../../history/recentActivity.js';
import { showInfoPopover } from '../../components/InfoPopover.js';
import { assetUrl } from '../../lib/assetUrl.js';

const LOCKED_MESSAGE = 'Esta sección estará disponible en la próxima actualización.';

// Copia de las 4 tarjetas de presentación. Es contenido de interfaz (no
// clínico), así que vive acá como el resto de las pantallas maquetadas
// (Videos, About en su momento) — cases.json sigue siendo solo para casos.
const FEATURE_CARDS = [
  {
    id: 'aprende',
    title: 'Aprende',
    image: '/assets/home/aprende.png',
    description: 'Visita los recursos de casos clínicos de distocia bovina, con guía técnica paso a paso.',
    cta: 'Ir a la librería',
    href: '#/biblioteca',
  },
  {
    id: 'explora',
    title: 'Explora',
    image: '/assets/home/3d.png',
    description: 'Girá y explorá el modelo 3D de cada caso desde cualquier ángulo.',
    cta: 'Ir al simulador',
    href: '#/simulador',
  },
  {
    id: 'lab-digital',
    title: 'Lab Digital',
    image: '/assets/home/lab.png',
    description: 'Prácticas virtuales',
    cta: 'Entrar al laboratorio',
    locked: true,
  },
  {
    id: 'test',
    title: 'Test',
    image: '/assets/home/test.png',
    description: 'Evaluá lo que aprendiste con preguntas sobre los casos clínicos.',
    cta: 'Comenzar una prueba',
    locked: true,
  },
];

export function renderHomeScreen(container) {
  container.innerHTML = `
    <header class="app-header">
      <h1>Bienvenido</h1>
      <p class="subtitle">Tu guía técnica de distocias bovinas, siempre a mano.</p>
    </header>
    <main class="home-screen">
      <section class="home-cards">
        ${FEATURE_CARDS.map(cardHtml).join('')}
      </section>
      <section class="recent-section">
        <h2 class="home-section-title">Sesión reciente</h2>
        ${recentActivityHtml()}
      </section>
    </main>
  `;

  container.querySelectorAll('.home-card-media img').forEach((img) => {
    img.addEventListener('error', () => {
      img.closest('.home-card-media').classList.add('home-card-media-fallback');
    });
  });

  container.querySelectorAll('.home-card-locked-btn').forEach((btn) => {
    btn.addEventListener('click', () => showInfoPopover(btn, LOCKED_MESSAGE));
  });
}

function cardHtml(card) {
  const cta = card.locked
    ? `<button type="button" class="btn btn-primary btn-block home-card-locked-btn">${card.cta}</button>`
    : `<a class="btn btn-primary btn-block" href="${card.href}">${card.cta}</a>`;

  return `
    <article class="home-card card ${card.locked ? 'home-card-locked' : ''}">
      <div class="home-card-media">
        <img src="${assetUrl(card.image)}" alt="" loading="lazy" />
        <span class="home-card-media-icon" aria-hidden="true">${iconHtml('cow')}</span>
        ${card.locked ? `<span class="home-card-lock" aria-hidden="true">${iconHtml('lock')}</span>` : ''}
      </div>
      <div class="home-card-body">
        <h2>${card.title}</h2>
        <p>${card.description}</p>
        ${cta}
      </div>
    </article>
  `;
}

function recentActivityHtml() {
  const visits = getRecentVisits();

  if (visits.length === 0) {
    return `
      <div class="recent-empty">
        <p>Aún no consultaste nada, empezá por <a href="#/biblioteca">Aprende</a>.</p>
      </div>
    `;
  }

  return `
    <ul class="recent-list">
      ${visits.map(recentItemHtml).join('')}
    </ul>
  `;
}

function recentItemHtml(visit) {
  return `
    <li class="recent-item">
      <a href="#${visit.path}">
        <span class="recent-item-label">${visit.label}</span>
        <span class="recent-item-time">${formatRelativeTime(visit.visitedAt)}</span>
      </a>
    </li>
  `;
}

function formatRelativeTime(timestamp) {
  const diffMin = Math.round((Date.now() - timestamp) / 60000);
  if (diffMin < 1) return 'ahora mismo';
  if (diffMin < 60) return `hace ${diffMin} min`;
  const diffHr = Math.round(diffMin / 60);
  if (diffHr < 24) return `hace ${diffHr} h`;
  const diffDay = Math.round(diffHr / 24);
  return `hace ${diffDay} d`;
}
