import './simulator.css';
import cases from '../../data/cases.json';
import { mountModelViewer } from '../../viewer3d/ModelViewer.js';
import { recordVisit } from '../../history/recentActivity.js';

// Pestaña "Simulator": a propósito NO es el simulador de anatomía interactivo
// del mockup (esqueleto/músculo/órganos, panel de entidad seleccionada). Es
// una base mínima que reutiliza el mismo visor simple de la pestaña Library,
// con un selector para elegir de qué caso cargar el modelo.
export function renderSimulatorScreen(container) {
  recordVisit({ type: 'screen', id: 'simulador', label: 'Simulador 3D', path: '/simulador' });

  container.innerHTML = `
    <header class="app-header">
      <h1>Simulador 3D</h1>
      <p class="subtitle">Elegí un caso para cargar su modelo y girarlo libremente.</p>
    </header>
    <main class="simulator-screen">
      <label class="simulator-select-label" for="simulator-case-select">Caso</label>
      <select id="simulator-case-select" class="simulator-select">
        ${cases.map((item) => `<option value="${item.id}">${item.title}</option>`).join('')}
      </select>
      <div id="simulator-viewer-slot" class="simulator-viewer"></div>
    </main>
  `;

  const select = container.querySelector('#simulator-case-select');
  const slot = container.querySelector('#simulator-viewer-slot');

  const loadCase = (id) => {
    slot.innerHTML = '';
    const item = cases.find((c) => c.id === id);
    mountModelViewer(slot, item.model3d);
  };

  select.addEventListener('change', () => loadCase(select.value));
  loadCase(select.value);
}
