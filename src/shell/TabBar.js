import './shell.css';
import { iconHtml } from '../styles/icons.js';

const TABS = [
  { path: '/', label: 'Inicio', icon: 'home' },
  { path: '/biblioteca', label: 'Librería', icon: 'library' },
  { path: '/simulador', label: 'Simulador', icon: 'simulator' },
  { path: '/videos', label: 'Videos', icon: 'video' },
];

// Barra inferior fija de 4 pestañas. Vive fuera del router-outlet para no
// desmontarse en cada navegación; escucha "hashchange" ella sola para saber
// qué pestaña resaltar, en vez de depender de que cada pantalla se lo avise.
export function mountTabBar(container) {
  container.innerHTML = `
    <nav class="tab-bar">
      ${TABS.map(tabHtml).join('')}
    </nav>
  `;

  const links = container.querySelectorAll('.tab-item');
  const updateActiveTab = () => {
    const path = getCurrentPath();
    links.forEach((link) => {
      link.classList.toggle('active', isTabActive(link.dataset.path, path));
    });
  };

  window.addEventListener('hashchange', updateActiveTab);
  updateActiveTab();
}

function tabHtml(tab) {
  return `
    <a class="tab-item" href="#${tab.path}" data-path="${tab.path}">
      ${iconHtml(tab.icon, 'icon tab-icon')}
      <span>${tab.label}</span>
    </a>
  `;
}

function getCurrentPath() {
  const hash = window.location.hash.slice(1);
  return hash === '' ? '/' : hash;
}

function isTabActive(tabPath, currentPath) {
  if (tabPath === '/') {
    return currentPath === '/';
  }
  if (tabPath === '/biblioteca') {
    return currentPath === '/biblioteca' || currentPath.startsWith('/caso');
  }
  return currentPath === tabPath || currentPath.startsWith(`${tabPath}/`);
}
