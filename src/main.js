// Solo los subconjuntos latin/latin-ext: alcanza para español y evita sumar
// a la APK los glifos cirílicos/griegos/vietnamitas que trae Inter completo.
import '@fontsource/inter/latin-400.css';
import '@fontsource/inter/latin-500.css';
import '@fontsource/inter/latin-600.css';
import '@fontsource/inter/latin-700.css';
import '@fontsource/inter/latin-800.css';
import '@fontsource/inter/latin-ext-400.css';
import '@fontsource/inter/latin-ext-500.css';
import '@fontsource/inter/latin-ext-600.css';
import '@fontsource/inter/latin-ext-700.css';
import '@fontsource/inter/latin-ext-800.css';
import './styles/theme.css';
import './style.css';

import { registerRoute, initRouter } from './router/router.js';
import { mountAppHeader } from './shell/AppHeader.js';
import { mountTabBar } from './shell/TabBar.js';
import { mountSplash } from './shell/Splash.js';

import { renderHomeScreen } from './screens/home/HomeScreen.js';
import { renderLibraryScreen } from './screens/library/LibraryScreen.js';
import { renderCaseDetailScreen } from './screens/case-detail/CaseDetailScreen.js';
import { renderViewer3DScreen } from './screens/viewer3d/Viewer3DScreen.js';
import { renderMediaScreen } from './screens/media/MediaScreen.js';
import { renderSimulatorScreen } from './screens/simulator/SimulatorScreen.js';
import { renderVideosScreen } from './screens/videos/VideosScreen.js';
import { renderLoginScreen } from './screens/login/LoginScreen.js';

// Shell persistente: header de marca + tab bar quedan fijos; solo el
// contenido de #router-outlet cambia entre pantallas.
const app = document.querySelector('#app');
app.innerHTML = `
  <div id="app-header-slot"></div>
  <main id="router-outlet"></main>
  <div id="tab-bar-slot"></div>
`;

mountAppHeader(document.querySelector('#app-header-slot'));
mountTabBar(document.querySelector('#tab-bar-slot'));

registerRoute('/', renderHomeScreen);
registerRoute('/biblioteca', renderLibraryScreen);
registerRoute('/caso/:id', renderCaseDetailScreen);
registerRoute('/caso/:id/modelo', renderViewer3DScreen);
registerRoute('/caso/:id/media', renderMediaScreen);
registerRoute('/simulador', renderSimulatorScreen);
registerRoute('/videos', renderVideosScreen);
registerRoute('/login', renderLoginScreen);

const outlet = document.querySelector('#router-outlet');

initRouter(outlet, (container) => {
  container.innerHTML = `
    <div class="not-found">
      <h1>404</h1>
      <p>Esa pantalla no existe.</p>
      <a href="#/">Volver al inicio</a>
    </div>
  `;
});

// El splash es un overlay aparte, montado sobre <body> (no dentro de #app):
// la app de arriba ya terminó de armarse y navega con normalidad por debajo;
// el splash solo se autodestruye cuando termina su secuencia.
const splashRoot = document.createElement('div');
document.body.appendChild(splashRoot);
mountSplash(splashRoot);
