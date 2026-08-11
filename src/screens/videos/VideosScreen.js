import './videos.css';
import videos from '../../data/videos.json';
import { iconHtml } from '../../styles/icons.js';
import { recordVisit } from '../../history/recentActivity.js';
import { assetUrl } from '../../lib/assetUrl.js';

// Catálogo propio de la pestaña Videos (src/data/videos.json), independiente
// de los media de cases.json. Cada entrada:
//   { id, title, description?, category?, src, poster? }
// "src"/"poster" son rutas dentro de public/assets/videos/ (mismo mecanismo
// que public/assets/models y public/assets/media: el archivo se copia tal
// cual al build, acá solo se referencia por ruta absoluta).
//
// Cada tarjeta arranca mostrando el poster (miniatura); el <video> real
// recién se crea cuando el usuario toca la miniatura, así no se precargan
// todos los videos de la lista de una.
export function renderVideosScreen(container) {
  recordVisit({ type: 'screen', id: 'videos', label: 'Guías en Vídeo', path: '/videos' });

  container.innerHTML = `
    <header class="videos-hero">
      <span class="chip" style="background: var(--color-surface-solid); color: var(--color-accent);">Multimedia</span>
      <h1>Guías en Vídeo</h1>
      <p>Accede a nuestra biblioteca técnica de procedimientos clínicos bovinos, optimizada para visualización sin conexión.</p>
    </header>
    <div class="videos-info-strip">
      ${iconHtml('check')} Optimizado para el campo: descarga y visualiza sin conexión
    </div>
    ${videos.length === 0 ? emptyStateHtml() : `<ul class="video-list">${videos.map(videoCardHtml).join('')}</ul>`}
  `;

  container.querySelectorAll('.video-thumb-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.video-card');
      const video = videos.find((v) => v.id === card.dataset.videoId);
      if (video) playVideo(card, video);
    });
  });

  container.querySelectorAll('.video-thumb img').forEach((img) => {
    img.addEventListener('error', () => {
      img.closest('.video-thumb-btn').classList.add('video-thumb-fallback');
    });
  });
}

function emptyStateHtml() {
  return `
    <div class="video-empty">
      <p>Todavía no hay videos cargados.</p>
      <p>
        Agregalos en <code>src/data/videos.json</code> y poné los archivos
        en <code>public/assets/videos/</code>.
      </p>
    </div>
  `;
}

function videoCardHtml(video) {
  const categoryChip = video.category ? `<span class="chip chip-neutral">${video.category}</span>` : '';
  const description = video.description ? `<p>${video.description}</p>` : '';

  return `
    <li class="video-card card" data-video-id="${video.id}">
      <button type="button" class="video-thumb-btn" aria-label="Reproducir: ${video.title}">
        ${video.poster ? `<img src="${assetUrl(video.poster)}" alt="" loading="lazy" />` : ''}
        <span class="video-thumb-icon" aria-hidden="true">${iconHtml('cow')}</span>
        <span class="video-play-badge" aria-hidden="true">${iconHtml('play')}</span>
      </button>
      <div class="video-card-body">
        ${categoryChip}
        <h3>${video.title}</h3>
        ${description}
      </div>
      <p class="video-card-error-message">Este video todavía no está disponible.</p>
    </li>
  `;
}

// Reemplaza la miniatura por el <video> real y lo reproduce.
function playVideo(card, video) {
  const thumbBtn = card.querySelector('.video-thumb-btn');

  const player = document.createElement('video');
  player.className = 'video-player';
  player.src = assetUrl(video.src);
  player.controls = true;
  player.autoplay = true;
  player.playsInline = true;
  player.setAttribute('preload', 'metadata');

  player.addEventListener('error', () => {
    card.classList.add('video-card-error');
  });

  thumbBtn.replaceWith(player);
}
