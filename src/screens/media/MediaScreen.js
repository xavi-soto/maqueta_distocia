import './media.css';
import cases from '../../data/cases.json';
import { recordVisit } from '../../history/recentActivity.js';
import { assetUrl } from '../../lib/assetUrl.js';

export function renderMediaScreen(container, params) {
  const item = cases.find((c) => c.id === params.id);

  if (!item) {
    container.innerHTML = `
      <div class="not-found">
        <h1>Caso no encontrado</h1>
        <a href="#/biblioteca">Volver a la biblioteca</a>
      </div>
    `;
    return;
  }

  recordVisit({ type: 'case', id: item.id, label: item.title, path: `/caso/${item.id}` });

  container.innerHTML = `
    <header class="app-header">
      <a class="back-link" href="#/caso/${item.id}">&larr; ${item.title}</a>
      <h1>Fotos y videos</h1>
    </header>
    <main>
      <ul class="media-grid">
        ${item.media.map(mediaItemHtml).join('')}
      </ul>
    </main>
  `;

  // Los archivos reales todavía no existen en este primer paso: si fallan
  // al cargar, mostramos un aviso en vez de un ícono de imagen rota.
  container.querySelectorAll('.media-item img, .media-item video').forEach((el) => {
    el.addEventListener('error', () => {
      el.closest('.media-item').classList.add('media-item-error');
    });
  });
}

function mediaItemHtml(item) {
  const media =
    item.type === 'video'
      ? `<video src="${assetUrl(item.src)}" controls playsinline></video>`
      : `<img src="${assetUrl(item.src)}" alt="${item.caption ?? ''}" loading="lazy" />`;

  const badge = item.isPlaceholder
    ? '<span class="chip chip-accent media-badge">Explora la galería</span>'
    : '';

  return `
    <li class="media-item">
      <div class="media-frame">
        ${media}
        ${badge}
      </div>
      <p class="media-caption">${item.caption ?? ''}</p>
    </li>
  `;
}
