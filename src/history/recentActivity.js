// Historial de "sesión reciente": qué casos/pantallas consultó el usuario.
// Vive en localStorage del dispositivo, sin cuentas ni backend — por eso no
// está en cases.json (eso es contenido; esto es actividad del dispositivo).

const STORAGE_KEY = 'bovinevet:recent-activity';
const MAX_ENTRIES = 8;

/**
 * Registra (o actualiza) una visita. Si ya existía una entrada con el mismo
 * type+id, se reemplaza y sube al principio en vez de duplicarse.
 * `entry` = { type: 'case' | 'screen', id, label, path }
 */
export function recordVisit(entry) {
  const entries = readAll().filter((e) => !(e.type === entry.type && e.id === entry.id));
  entries.unshift({ ...entry, visitedAt: Date.now() });
  writeAll(entries.slice(0, MAX_ENTRIES));
}

/** Devuelve las visitas guardadas, más reciente primero. */
export function getRecentVisits() {
  return readAll();
}

function readAll() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    // localStorage puede fallar (modo privado, cuota llena, etc.): sin
    // historial no rompe la app, simplemente no se muestra nada.
    return [];
  }
}

function writeAll(entries) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  } catch {
    // idem: si no se puede guardar, seguimos sin romper la navegación.
  }
}
