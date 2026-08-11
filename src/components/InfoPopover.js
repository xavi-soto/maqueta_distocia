import './InfoPopover.css';

// Panel chico y descartable, anclado debajo del elemento que lo dispara.
// Compartido por cualquier botón que solo necesite mostrar un aviso puntual
// (campana de notificaciones, "Filtrar" en Librería, etc.) sin construir
// ningún sistema real detrás.
//
// Se cierra solo con la X, tocando cualquier parte de la pantalla, con
// Escape, o apenas el usuario hace scroll (no lo seguimos mientras se
// desplaza la pantalla; se corta al toque).

let activePopover = null;

/** Muestra `message` anclado debajo de `anchorEl`. Reemplaza cualquier popover ya abierto. */
export function showInfoPopover(anchorEl, message) {
  closeActivePopover();

  const popover = document.createElement('div');
  popover.className = 'info-popover';
  popover.setAttribute('role', 'status');
  popover.innerHTML = `
    <p>${message}</p>
    <button type="button" class="info-popover-close" aria-label="Cerrar aviso">&times;</button>
  `;

  document.body.appendChild(popover);
  positionPopover(popover, anchorEl);

  const reposition = () => positionPopover(popover, anchorEl);

  const close = () => {
    popover.remove();
    document.removeEventListener('click', onOutsideClick);
    document.removeEventListener('keydown', onKeydown);
    window.removeEventListener('resize', reposition);
    // capture:true: los scroll de elementos internos (como #router-outlet)
    // no burbujean, pero sí se pueden escuchar en fase de captura desde window.
    window.removeEventListener('scroll', close, true);
    if (activePopover === popover) activePopover = null;
  };

  const onOutsideClick = (event) => {
    if (!popover.contains(event.target) && event.target !== anchorEl && !anchorEl.contains(event.target)) {
      close();
    }
  };
  const onKeydown = (event) => {
    if (event.key === 'Escape') close();
  };

  popover.querySelector('.info-popover-close').addEventListener('click', close);
  // El listener de "click afuera" se suma recién en el próximo tick: si no,
  // el mismo click que abre el popover (que todavía está burbujeando hacia
  // document) lo cerraría en el acto.
  setTimeout(() => document.addEventListener('click', onOutsideClick), 0);
  window.addEventListener('resize', reposition);
  window.addEventListener('scroll', close, true);
  document.addEventListener('keydown', onKeydown);

  activePopover = popover;
}

function closeActivePopover() {
  activePopover?.remove();
  activePopover = null;
}

function positionPopover(popover, anchorEl) {
  const margin = 8;
  const anchorRect = anchorEl.getBoundingClientRect();
  const popoverRect = popover.getBoundingClientRect();

  // Si el disparador vive dentro de la barra superior fija, despegamos el
  // popover de TODA la barra (no solo del botón) para que no le quede
  // encimado por el padding de la barra.
  const clearanceRect = (anchorEl.closest('.brand-bar') ?? anchorEl).getBoundingClientRect();

  const maxLeft = window.innerWidth - popoverRect.width - margin;
  const left = Math.min(Math.max(anchorRect.left, margin), maxLeft);
  const top = clearanceRect.bottom + margin;

  popover.style.left = `${left}px`;
  popover.style.top = `${top}px`;
}
