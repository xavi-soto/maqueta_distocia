import './library.css';
import cases from '../../data/cases.json';
import { iconHtml } from '../../styles/icons.js';
import { showInfoPopover } from '../../components/InfoPopover.js';
import { assetUrl } from '../../lib/assetUrl.js';

const LEVEL_THEME = {
  1: { chip: 'chip-level-1', card: 'card-accent-level-1' },
  2: { chip: 'chip-level-2', card: 'card-accent-level-2' },
  3: { chip: 'chip-level-3', card: 'card-accent-level-3' },
  4: { chip: 'chip-level-4', card: 'card-accent-level-4' },
};
const DEFAULT_THEME = { chip: 'chip-neutral', card: 'card-accent-neutral' };

export function renderLibraryScreen(container) {
  container.innerHTML = `
    <header class="app-header">
      <h1>Guía de Distocias</h1>
      <p class="subtitle">
        Explora los casos clínicos de malposiciones fetales bovinas. Guía técnica
        para intervenciones de emergencia y simulación 3D.
      </p>
      <button type="button" class="btn btn-ghost library-filter-btn" id="library-filter-btn">
        ${iconHtml('filter')} Filtrar
      </button>
    </header>
    <section class="case-list">
      ${cases.map(caseCardHtml).join('')}
    </section>
  `;

  container.querySelectorAll('.case-card-media img').forEach((img) => {
    img.addEventListener('error', () => {
      img.closest('.case-card-media').classList.add('case-card-media-fallback');
    });
  });

  const filterBtn = container.querySelector('#library-filter-btn');
  filterBtn.addEventListener('click', () => {
    showInfoPopover(filterBtn, 'Actualmente no hay tantos elementos para filtrar, espera la actualización.');
  });
}

function caseCardHtml(item) {
  const theme = LEVEL_THEME[item.level] ?? DEFAULT_THEME;
  const thumbSrc = item.media?.[0]?.src;

  return `
    <article class="case-card card ${theme.card}">
      <a class="case-card-media" href="#/caso/${item.id}">
        ${thumbSrc ? `<img src="${assetUrl(thumbSrc)}" alt="" loading="lazy" />` : ''}
        <span class="case-card-media-icon" aria-hidden="true">${iconHtml('cow')}</span>
      </a>
      <div class="case-card-body">
        <a class="case-card-title-link" href="#/caso/${item.id}">
          <h2>${item.title}</h2>
        </a>
        <p class="case-card-subtitle">${item.subtitle}</p>
        <span class="chip ${theme.chip} case-card-level-badge">${item.levelLabel}</span>
        <p class="case-card-description">${item.description}</p>
        <div class="case-card-actions">
          <a class="btn btn-primary btn-block" href="#/caso/${item.id}/modelo">Ver 3D</a>
          <a class="btn btn-secondary btn-block" href="#/caso/${item.id}">Instrucciones</a>
        </div>
      </div>
    </article>
  `;
}
