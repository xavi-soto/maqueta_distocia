# App Distocia — guía del proyecto

App móvil educativa sobre distocia (parto difícil) en vacas.

## Stack

- **Vite** (vanilla JS, sin framework) para desarrollo web.
- **HTML / CSS / JavaScript** puro, sin TypeScript salvo que se decida lo contrario más adelante.
- **`@google/model-viewer`** (web component sobre three.js) para el visor 3D. Si en algún momento hace falta control fino de cámara/shaders/animación que model-viewer no ofrece, se reemplaza por una escena de three.js escrita a mano, pero solo dentro de `src/viewer3d/` — el resto de la app no debe enterarse del cambio.
- **`@fontsource/inter`** (Inter self-hosted, subsets latin/latin-ext) para tipografía. No se usa el `<link>` de Google Fonts porque la app se sirve offline empaquetada en la APK.
- Empaquetado final a **APK vía Capacitor** (no implementado todavía en este paso). Todo lo que vive en `public/` se copia tal cual al build y es lo que Capacitor termina embebiendo en el WebView.

## Sistema de diseño

Basado en el mockup de `design-reference/` (Stitch, marca "Bovinevet"). Toda la
app se apoya en un único archivo de variables — cambiar el look completo es
tocar `src/styles/theme.css`, nada más:

- **`src/styles/theme.css`** — única fuente de colores, tipografía, espaciado,
  radios y sombras (`--color-primary`, `--color-accent`, `--font-sans`, etc.),
  más las clases reutilizables: `.btn`/`.btn-primary`/`.btn-secondary`,
  `.chip`/`.chip-primary`/`.chip-accent`/`.chip-success`/`.chip-neutral`,
  `.card` y sus variantes `.card-accent-*`.
- **`src/styles/icons.js`** — set de íconos SVG inline (currentColor), sin
  dependencia externa ni fuente de íconos.
- Las pantallas y `style.css` **consumen** esas variables/clases; nunca
  redefinen un color o tamaño suelto.
- Navegación: barra inferior fija de 4 pestañas (Inicio / Librería / Simulador
  / Videos) en `src/shell/TabBar.js`, más una barra superior de marca (logo +
  perfil + notificaciones) en `src/shell/AppHeader.js`. Ambas son
  persistentes — viven fuera del `#router-outlet` para no desmontarse en cada
  navegación (ver `main.js`). El botón de perfil abre `#/login`, una pantalla
  maquetada sin backend.
- Sesión reciente: `src/history/recentActivity.js` guarda en `localStorage`
  (sin cuentas) los últimos casos/pantallas que el usuario visitó, y la
  pantalla de Inicio los lista. Ver detalle en la sección de rutas.

## Reglas del proyecto

1. **El código es la fuente de verdad.** No mantener documentos de diseño paralelos que puedan desincronizarse; si hace falta explicar una decisión no obvia, un comentario corto en el código alcanza.
2. **Los assets 3D van en formato glTF/GLB**, dentro de `public/assets/models/`.
3. **El contenido de los casos clínicos vive en datos, no en código.** Está en `src/data/cases.json`. Agregar un caso nuevo = agregar una entrada al JSON, no tocar las pantallas. Lo mismo aplica al catálogo de la pestaña Videos: vive en `src/data/videos.json`, independiente de `cases.json`.
4. **El módulo 3D está aislado.** Todo lo relacionado a three.js/model-viewer vive en `src/viewer3d/`. Las pantallas le piden a ese módulo que monte el visor; nunca importan `@google/model-viewer` directamente.
5. Mobile-first: se diseña pensando en una pantalla de teléfono (la app termina como APK).

## Estructura

```
index.html            # punto de entrada HTML, monta <div id="app">
src/
  main.js             # arma el shell (header + outlet + tab bar) y registra rutas
  style.css            # reset + layout del shell (consume theme.css)
  styles/
    theme.css           # ÚNICA fuente de colores/tipografía/espaciado/radios + clases reutilizables
    icons.js             # set de íconos SVG inline compartidos
  shell/
    AppHeader.js         # barra superior de marca (persistente)
    TabBar.js             # barra inferior de 4 pestañas (persistente)
  router/
    router.js          # router propio, basado en el hash de la URL (#/...)
  history/
    recentActivity.js   # "sesión reciente" en localStorage (sin backend/cuentas)
  data/
    cases.json          # contenido de los casos clínicos (datos, no código)
    videos.json          # catálogo de la pestaña Videos (independiente de cases.json)
  viewer3d/
    ModelViewer.js      # único módulo que sabe montar un <model-viewer>
    ModelViewer.css       # estilos propios del visor (tamaño, fallback)
  screens/
    home/                # pestaña Inicio: bienvenida + accesos + sesión reciente
    library/             # pestaña Librería: biblioteca de casos
    case-detail/          # detalle/instrucciones de un caso
    viewer3d/              # visor 3D de un caso puntual
    media/                 # fotos y videos de un caso
    simulator/             # pestaña Simulador: visor 3D simple con selector de caso
    videos/                # pestaña Videos: reproduce el catálogo de videos.json
    login/                 # pantalla de login maquetada (sin backend), vía ícono de perfil
public/
  assets/
    models/              # archivos .glb/.gltf referenciados desde cases.json
    media/                # imágenes/videos de casos, referenciados desde cases.json
    home/                 # imágenes de las tarjetas de Inicio (placeholders por ahora)
    videos/                # archivos .mp4/poster de la pestaña Videos, referenciados desde videos.json
```

### Por qué `public/` para los assets 3D y de media

En Vite, todo lo que está en `public/` se copia sin procesar a la raíz del build y se referencia por ruta absoluta (`/assets/models/x.glb`). Es lo más parecido a declarar `assets:` en `pubspec.yaml` en Flutter, pero sin manifiesto: alcanza con poner el archivo ahí y usar la ruta. Como `cases.json` es data (no importado como módulo de JS), sus rutas a `.glb`/imágenes/videos deben apuntar a `public/`, no a `src/`.

### Rutas de la app (hash router)

- `#/` — pestaña **Inicio** (bienvenida, accesos rápidos, sesión reciente) — pantalla principal al abrir la app
- `#/biblioteca` — pestaña **Librería** (lista de casos)
- `#/caso/:id` — detalle/instrucciones del caso
- `#/caso/:id/modelo` — visor 3D del caso
- `#/caso/:id/media` — fotos y videos del caso
- `#/simulador` — pestaña **Simulador** (visor 3D simple con selector de caso)
- `#/videos` — pestaña **Videos**
- `#/login` — login maquetado (sin backend), fuera de la tab bar, se abre desde el ícono de perfil del header

Se usa hash routing (`#/...`) y no la History API porque, empaquetada con Capacitor, la app se sirve desde el sistema de archivos local sin un servidor que redirija rutas desconocidas hacia `index.html`. El hash resuelve siempre del lado del cliente.

### Sesión reciente

`src/history/recentActivity.js` expone `recordVisit({ type, id, label, path })`
y `getRecentVisits()` sobre `localStorage` (clave `bovinevet:recent-activity`,
sin cuentas ni backend). Cada pantalla de contenido llama a `recordVisit` al
renderizarse: `CaseDetailScreen`, `Viewer3DScreen` y `MediaScreen` registran
`type: 'case'`; `SimulatorScreen` y `VideosScreen` registran `type: 'screen'`.
Una visita repetida al mismo `id` se actualiza y sube al principio en vez de
duplicarse. `HomeScreen` lee `getRecentVisits()` en cada render y muestra la
lista (o un estado vacío si no hay nada todavía).

### Catálogo de videos

`src/data/videos.json` es un array de objetos:

```json
{
  "id": "id-unico",
  "title": "Título del video",
  "description": "Bajada corta (opcional)",
  "category": "Etiqueta corta (opcional, se muestra como chip)",
  "src": "/assets/videos/archivo.mp4",
  "poster": "/assets/videos/archivo.jpg"
}
```

`description`, `category` y `poster` son opcionales — si faltan, simplemente no se muestran. `VideosScreen.js` renderiza cada entrada como un `<video controls>` real (reproduce nativo, sin reproductor a medida); si `src` no existe todavía, se muestra un aviso en vez de un reproductor roto. Con el array vacío, la pantalla muestra un estado vacío explicando dónde cargar contenido.

## Estado actual

Estructura, router, sistema de diseño (`theme.css`) y navegación con barra
inferior de 4 pestañas (Inicio/Librería/Simulador/Videos) ya andando, más
login maqueta y sesión reciente en `localStorage`. `cases.json` tiene 4 casos
reales de distocia bovina con texto clínico verbatim del cliente. Ninguno
tiene todavía `.glb` real conectado (se agregarán después) — las pantallas de
visor 3D muestran el aviso de "no disponible" en los 4. Las tarjetas de
Inicio ("Lab Digital" y "Test") están bloqueadas a propósito, pendientes de
una próxima actualización. `videos.json` arranca vacío (sin videos de
ejemplo inventados) — la pestaña Videos muestra el estado vacío hasta que se
cargue el primero.
