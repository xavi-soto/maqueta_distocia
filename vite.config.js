import { defineConfig } from 'vite';

// Dos destinos, dos "base" distintos — nunca a mano, siempre por el modo:
//
// - Web / GitHub Pages: la app se sirve bajo /maqueta_distocia/ (subcarpeta
//   del dominio github.io), así que TODAS las rutas de assets necesitan ese
//   prefijo. Es el modo por defecto ("production"), el que usa `npm run build:web`.
//
// - APK / Capacitor: el WebView sirve los archivos desde su propia raíz
//   (https://localhost/ en Android), sin subcarpeta. Con base '/maqueta_distocia/'
//   ahí, la app buscaría todo un nivel más arriba de donde vive y quedaría
//   en blanco — por eso el APK necesita base '/'. Se activa con
//   `npm run build:apk` (usa --mode capacitor, ver package.json), o de
//   punta a punta con `npm run apk` (build + cap sync).
//
// El resto del código (src/lib/assetUrl.js) ya arma las rutas de imágenes/
// modelos/videos a partir de import.meta.env.BASE_URL, así que no hace
// falta tocar nada más al cambiar de modo.
export default defineConfig(({ mode }) => ({
  base: mode === 'capacitor' ? '/' : '/maqueta_distocia/',
}));
