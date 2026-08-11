// Resuelve una ruta absoluta de public/ (ej. "/assets/models/x.glb", tal
// como vienen guardadas en cases.json/videos.json) contra el "base" real de
// Vite (import.meta.env.BASE_URL).
//
// Por qué hace falta: en dev, base es "/" y "/assets/x.glb" ya apunta bien.
// Pero GitHub Pages publica el proyecto bajo "/NOMBRE-DEL-REPO/", así que
// esa misma ruta absoluta terminaría pidiendo el archivo un nivel arriba de
// donde vive. Vite reescribe automáticamente los imports que él procesa
// (JS, CSS, <script>/<link> de index.html), pero NO puede tocar strings que
// viven como datos (JSON) o que arma el propio JS en tiempo de ejecución —
// esas hay que pasarlas por acá antes de usarlas como src/href.
export function assetUrl(path) {
  if (!path) return path;
  const base = import.meta.env.BASE_URL; // siempre termina en "/"
  return path.startsWith('/') ? base + path.slice(1) : base + path;
}
