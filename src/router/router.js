// Router muy simple basado en el hash de la URL (ej. "#/caso/torsion-uterina").
//
// Por qué hash y no la History API (pushState): en una app empaquetada con
// Capacitor, el HTML se sirve desde el sistema de archivos local, no desde un
// servidor que pueda redirigir cualquier ruta hacia index.html. El hash
// ("#...") nunca se envía al servidor, así que la navegación siempre resuelve
// del lado del cliente sin configuración extra. Es el equivalente aproximado
// a manejar vos mismo la pila de rutas en Flutter con Navigator, pero acá el
// "historial" ya lo gestiona el navegador (atrás/adelante funcionan solos).

const routes = [];
let rootEl = null;
let notFoundRender = null;

/**
 * Registra una ruta. `pattern` admite segmentos dinámicos con ":nombre",
 * por ejemplo "/caso/:id".
 * `render(container, params)` es la función que dibuja la pantalla.
 */
export function registerRoute(pattern, render) {
  const paramNames = [];
  const regexBody = pattern
    .split('/')
    .map((segment) => {
      if (segment.startsWith(':')) {
        paramNames.push(segment.slice(1));
        return '([^/]+)';
      }
      return segment;
    })
    .join('/');

  routes.push({
    regex: new RegExp(`^${regexBody}$`),
    paramNames,
    render,
  });
}

/** Monta el router sobre un contenedor del DOM y arranca a escuchar cambios de hash. */
export function initRouter(container, onNotFound) {
  rootEl = container;
  notFoundRender = onNotFound;

  window.addEventListener('hashchange', renderCurrentRoute);
  renderCurrentRoute();
}

/** Navega por código, sin necesidad de un <a href="#...">. */
export function navigate(path) {
  window.location.hash = path;
}

function getCurrentPath() {
  const hash = window.location.hash.slice(1); // quita el "#"
  return hash === '' ? '/' : hash;
}

function renderCurrentRoute() {
  const path = getCurrentPath();

  for (const route of routes) {
    const match = path.match(route.regex);
    if (!match) continue;

    const params = {};
    route.paramNames.forEach((name, index) => {
      params[name] = decodeURIComponent(match[index + 1]);
    });

    rootEl.innerHTML = '';
    route.render(rootEl, params);
    window.scrollTo(0, 0);
    return;
  }

  rootEl.innerHTML = '';
  notFoundRender(rootEl);
}
