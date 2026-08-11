import './login.css';

// Pantalla maquetada. A propósito no valida ni guarda nada: no hay backend
// de cuentas todavía. El submit solo evita que el navegador intente recargar
// la página con el formulario.
export function renderLoginScreen(container) {
  container.innerHTML = `
    <header class="app-header">
      <a class="back-link" href="#/">&larr; Inicio</a>
      <h1>Iniciar sesión</h1>
      <p class="subtitle">Accedé a tu cuenta de Bovinevet</p>
    </header>
    <main class="login-screen">
      <form class="login-form card" id="login-form">
        <label class="login-field">
          <span>Correo electrónico</span>
          <input type="email" name="email" placeholder="nombre@ejemplo.com" autocomplete="email" />
        </label>
        <label class="login-field">
          <span>Contraseña</span>
          <input type="password" name="password" placeholder="••••••••" autocomplete="current-password" />
        </label>
        <p class="login-notice">Función en desarrollo: todavía no hay cuentas, este formulario no envía datos a ningún lado.</p>
        <button type="submit" class="btn btn-primary btn-block">Iniciar sesión</button>
      </form>
    </main>
  `;

  container.querySelector('#login-form').addEventListener('submit', (event) => {
    event.preventDefault();
  });
}
