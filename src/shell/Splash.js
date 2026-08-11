import './splash.css';
import { assetUrl } from '../lib/assetUrl.js';

// Splash de inicio: logo → título → pausa → fade-out. Todo el ritmo sale de
// las variables --splash-* en styles/theme.css (única fuente de verdad para
// la duración); acá solo se lee ese valor, nunca se hardcodea un ms.
// Es un overlay position:fixed que se auto-destruye: no bloquea el arranque
// real de la app, que sigue montándose normalmente por debajo.
export function mountSplash(container) {
  container.innerHTML = `
    <div class="splash" id="app-splash">
      <img class="splash-logo" src="${assetUrl('/assets/logo.png')}" alt="" />
      <p class="splash-title">Bovinevet</p>
    </div>
  `;

  const splash = container.querySelector('.splash');
  const logo = splash.querySelector('.splash-logo');

  // Si todavía no existe public/assets/logo.png, no dejamos el ícono roto:
  // el título sigue su secuencia normal igual.
  logo.addEventListener('error', () => logo.remove());

  const fadeMs = readMs('--splash-fade-duration', 500);
  const staggerMs = readMs('--splash-stagger-delay', 250);
  const holdMs = readMs('--splash-hold-duration', 1200);

  requestAnimationFrame(() => {
    splash.classList.add('splash-show-logo');
  });

  const showTitleTimer = setTimeout(() => {
    splash.classList.add('splash-show-title');
  }, staggerMs);

  const hideTimer = setTimeout(() => {
    splash.classList.add('splash-hide');
  }, staggerMs + fadeMs + holdMs);

  splash.addEventListener('transitionend', (event) => {
    if (event.target === splash && event.propertyName === 'opacity' && splash.classList.contains('splash-hide')) {
      clearTimeout(showTitleTimer);
      clearTimeout(hideTimer);
      splash.remove();
    }
  });
}

function readMs(varName, fallback) {
  const raw = getComputedStyle(document.documentElement).getPropertyValue(varName).trim();
  if (!raw) return fallback;
  return raw.endsWith('ms') ? parseFloat(raw) : parseFloat(raw) * 1000;
}
