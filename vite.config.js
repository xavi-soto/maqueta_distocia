import { defineConfig } from 'vite';

// GitHub Pages sirve el proyecto bajo /NOMBRE-DEL-REPO/, no en la raíz del
// dominio (a menos que el repo se llame "usuario.github.io"). "base" le dice
// a Vite (y a la app, vía import.meta.env.BASE_URL) ese subdirectorio para
// que assets/rutas se armen bien.
//
// 👉 Reemplazá NOMBRE-DEL-REPO por el nombre real de tu repositorio de
// GitHub antes de publicar (ej: si el repo se llama "app-distocia", dejá
// base: '/app-distocia/').
export default defineConfig({
  base: '/maqueta_distocia/',
});
