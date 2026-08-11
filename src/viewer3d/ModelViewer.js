// Módulo del visor 3D. Es el único lugar del proyecto que sabe cómo mostrar
// un glTF/GLB. El resto de la app (pantallas, router) no importa three.js ni
// model-viewer directamente: le pide a este módulo que monte el visor.
//
// Usamos <model-viewer> (el web component de Google, hecho sobre three.js)
// en vez de escribir la escena de three.js a mano. Nos da controles de
// órbita, carga de glTF/GLB y AR listos para usar. El día que haga falta
// control fino (cámaras personalizadas, shaders, animaciones por código),
// se reemplaza SOLO el contenido de este archivo por una escena de three.js;
// el resto de la app no se entera del cambio.
import '@google/model-viewer';
import './ModelViewer.css';
import { assetUrl } from '../lib/assetUrl.js';

/**
 * Crea y monta un <model-viewer> dentro de `container`.
 * `model3d` es el objeto { file, poster, alt } que viene de cases.json.
 * Devuelve el elemento <model-viewer> por si el llamador necesita más control.
 */
export function mountModelViewer(container, model3d) {
  const viewer = document.createElement('model-viewer');
  viewer.classList.add('model-viewer-el');
  viewer.setAttribute('src', assetUrl(model3d.file));
  viewer.setAttribute('alt', model3d.alt ?? 'Modelo 3D del caso clínico');
  viewer.setAttribute('camera-controls', '');
  viewer.setAttribute('auto-rotate', '');
  viewer.setAttribute('autoplay', '');
  viewer.setAttribute('shadow-intensity', '1');
  viewer.setAttribute('exposure', '1');
  if (model3d.poster) {
    viewer.setAttribute('poster', assetUrl(model3d.poster));
  }
  // Si cases.json indica qué animación usar, se la pedimos puntualmente.
  // Si no la indica, "autoplay" ya hace que model-viewer reproduzca la
  // primera animación del archivo por defecto.
  if (model3d.animationName) {
    viewer.setAttribute('animation-name', model3d.animationName);
  }

  const fallback = document.createElement('div');
  fallback.className = 'model-viewer-fallback';
  fallback.hidden = true;
  fallback.innerHTML = `
    <p>No se pudo cargar el modelo 3D todavía.</p>
    <p class="model-viewer-fallback-path">Se esperaba en: <code>${model3d.file}</code></p>
  `;

  // Si el .glb todavía no existe (como en este primer scaffolding),
  // mostramos un mensaje en vez de dejar el visor roto en blanco.
  viewer.addEventListener('error', () => {
    viewer.hidden = true;
    fallback.hidden = false;
  });

  // Confirma por consola cuántas animaciones trae el modelo (y sus nombres),
  // para poder elegir una puntual vía model3d.animationName en cases.json.
  viewer.addEventListener('load', () => {
    const animations = viewer.availableAnimations ?? [];
    console.log(
      `[ModelViewer] ${model3d.file}: ${animations.length} animación(es) detectada(s)`,
      animations
    );
  });

  container.appendChild(viewer);
  container.appendChild(fallback);

  return viewer;
}
