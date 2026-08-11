import './case-detail.css';
import cases from '../../data/cases.json';
import { recordVisit } from '../../history/recentActivity.js';

const LEVEL_CHIP = {
  1: 'chip-level-1',
  2: 'chip-level-2',
  3: 'chip-level-3',
  4: 'chip-level-4',
};

export function renderCaseDetailScreen(container, params) {
  const item = cases.find((c) => c.id === params.id);

  if (!item) {
    container.innerHTML = `
      <div class="not-found">
        <h1>Caso no encontrado</h1>
        <a href="#/biblioteca">Volver a la librería</a>
      </div>
    `;
    return;
  }

  recordVisit({ type: 'case', id: item.id, label: item.title, path: `/caso/${item.id}` });

  const levelChip = LEVEL_CHIP[item.level] ?? 'chip-neutral';

  container.innerHTML = `
    <header class="app-header">
      <a class="back-link" href="#/biblioteca">&larr; Librería</a>
      <h1>${item.title}</h1>
      <p class="subtitle">${item.subtitle}</p>
      <span class="chip ${levelChip} case-detail-level-badge">${item.levelLabel}</span>
    </header>
    <main class="case-detail">
      <section class="case-detail-field">
        <h2 class="field-label">Presentación</h2>
        <p>${item.presentation}</p>
      </section>
      <section class="case-detail-field">
        <h2 class="field-label">Posición</h2>
        <p>${item.position}</p>
      </section>
      <section class="case-detail-field">
        <h2 class="field-label">Postura</h2>
        <p>${item.posture}</p>
      </section>
      <section class="case-detail-field">
        <h2 class="field-label">Descripción</h2>
        <p>${item.description}</p>
      </section>
      <section class="case-detail-field">
        <h2 class="field-label">Riesgo</h2>
        <p>${item.risk}</p>
      </section>
      <section class="case-detail-field">
        <h2 class="field-label">Manejo</h2>
        <p>${item.management}</p>
      </section>
      <nav class="case-detail-actions">
        <a class="btn btn-primary btn-block" href="#/caso/${item.id}/modelo">Ver modelo 3D</a>
        <a class="btn btn-secondary btn-block" href="#/caso/${item.id}/media">Fotos y videos</a>
      </nav>
    </main>
  `;
}
