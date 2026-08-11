import './shell.css';
import { iconHtml } from '../styles/icons.js';
import { showInfoPopover } from '../components/InfoPopover.js';
import { assetUrl } from '../lib/assetUrl.js';

// Barra superior de marca, persistente en toda la app (logo + perfil +
// notificaciones). El botón de perfil abre la pantalla de login maquetada;
// las notificaciones todavía no son un sistema real, solo un aviso puntual.
export function mountAppHeader(container) {
  container.innerHTML = `
    <header class="brand-bar">
      <a href="#/" class="brand">
        <img class="brand-logo" src="${assetUrl('/assets/logo.png')}" alt="Bovinevet" />
        Bovinevet
      </a>
      <div class="brand-actions">
        <a href="#/login" class="icon-button" aria-label="Perfil">${iconHtml('profile')}</a>
        <button type="button" class="icon-button" id="notifications-btn" aria-label="Notificaciones">${iconHtml('bell')}</button>
      </div>
    </header>
  `;

  // Mientras no exista public/assets/logo.png (todavía no se agregó el logo
  // real), ocultamos el <img> roto en vez de mostrar el ícono de imagen caída.
  const logo = container.querySelector('.brand-logo');
  logo.addEventListener('error', () => logo.remove());

  const notificationsBtn = container.querySelector('#notifications-btn');
  notificationsBtn.addEventListener('click', () => {
    showInfoPopover(notificationsBtn, 'No tienes tareas pendientes.');
  });
}
