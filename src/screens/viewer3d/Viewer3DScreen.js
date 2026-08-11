import './viewer3d.css';
import cases from '../../data/cases.json';
import { mountModelViewer } from '../../viewer3d/ModelViewer.js';
import { recordVisit } from '../../history/recentActivity.js';

export function renderViewer3DScreen(container, params) {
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

  const placeholderBanner = item.model3d.isPlaceholder
    ? `<p class="placeholder-banner">Modelo de prueba (no anatómico) — usado solo para validar el visor. Pendiente el modelo real del cliente.</p>`
    : '';

  container.innerHTML = `
    <header class="app-header">
      <a class="back-link" href="#/caso/${item.id}">&larr; ${item.title}</a>
      <h1>Modelo 3D</h1>
    </header>
    ${placeholderBanner}
    <main class="viewer3d-screen">
      <div id="model-viewer-slot"></div>
    </main>
  `;

  const slot = container.querySelector('#model-viewer-slot');
  mountModelViewer(slot, item.model3d);
}
