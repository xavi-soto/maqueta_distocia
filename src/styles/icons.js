// Íconos SVG inline compartidos por toda la app. Se usa currentColor para que
// hereden el color del texto/botón que los contiene (así también salen del
// sistema de variables: no hay colores de ícono sueltos en las pantallas).
// Sin dependencia externa: importante porque la app termina empaquetada como
// APK y se sirve sin conexión.

const svg = (paths, viewBox = '0 0 24 24') => `
  <svg viewBox="${viewBox}" width="1em" height="1em" fill="none" stroke="currentColor"
       stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    ${paths}
  </svg>
`;

export const icons = {
  library: svg(
    '<path d="M4 5.5C4 4.67 4.67 4 5.5 4H11v16H5.5A1.5 1.5 0 0 1 4 18.5v-13Z"/>' +
      '<path d="M20 5.5c0-.83-.67-1.5-1.5-1.5H13v16h5.5a1.5 1.5 0 0 0 1.5-1.5v-13Z"/>'
  ),
  simulator: svg(
    '<path d="M20 11a8 8 0 1 0-2.34 5.66"/>' + '<path d="M20 5v6h-6"/>'
  ),
  video: svg(
    '<rect x="3" y="6" width="12" height="12" rx="2"/>' +
      '<path d="M15 10.5 21 7v10l-6-3.5Z"/>'
  ),
  info: svg(
    '<circle cx="12" cy="12" r="9"/>' +
      '<path d="M12 11v5.5"/>' +
      '<path d="M12 7.5h.01"/>'
  ),
  search: svg('<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>'),
  bell: svg(
    '<path d="M6 9a6 6 0 0 1 12 0c0 4 1.5 5.5 1.5 5.5H4.5S6 13 6 9Z"/>' +
      '<path d="M10 18.5a2 2 0 0 0 4 0"/>'
  ),
  filter: svg('<path d="M4 5h16M7 12h10M10 19h4"/>'),
  play: svg('<circle cx="12" cy="12" r="10"/><path d="M10 8.5v7l6-3.5-6-3.5Z" fill="currentColor" stroke="none"/>'),
  check: svg('<path d="M20 6 9 17l-5-5"/>'),
  cow: svg(
    '<path d="M4 10c0-2 2-3 3-3 .5-1.5 2-2 3-1 1-1.5 3-1 3 1 1-1 3-.5 3 1 1 0 3 1 3 3 0 3-2 4-2 6 0 1-1 2-2 2H8c-1 0-2-1-2-2 0-2-2-3-2-6Z"/>' +
      '<circle cx="9.5" cy="11" r=".75" fill="currentColor" stroke="none"/>' +
      '<circle cx="14.5" cy="11" r=".75" fill="currentColor" stroke="none"/>'
  ),
  home: svg(
    '<path d="M4 11.5 12 4l8 7.5"/>' +
      '<path d="M6 9.5V19a1 1 0 0 0 1 1h3v-5.5h4V20h3a1 1 0 0 0 1-1V9.5"/>'
  ),
  profile: svg('<circle cx="12" cy="8" r="4"/><path d="M4 20c0-4.2 3.6-7 8-7s8 2.8 8 7"/>'),
  lock: svg(
    '<rect x="5" y="11" width="14" height="9" rx="2"/>' + '<path d="M8 11V7.5a4 4 0 0 1 8 0V11"/>'
  ),
};

/** Devuelve el markup del ícono ya envuelto en un span con la clase dada. */
export function iconHtml(name, className = 'icon') {
  return `<span class="${className}">${icons[name] ?? ''}</span>`;
}
