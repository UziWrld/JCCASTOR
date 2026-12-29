export type ResolvedTheme = "light" | "dark";
export type StoredTheme = ResolvedTheme | null;

const STORAGE_KEY = "jc-color-scheme";

export function getSystemTheme(): ResolvedTheme {
  if (typeof window === "undefined") return "light";
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

export function getStoredTheme(): StoredTheme {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw === "dark" || raw === "light" ? raw : null;
  } catch {
    return null;
  }
}

export function getResolvedTheme(): ResolvedTheme {
  return getStoredTheme() ?? getSystemTheme();
}

/**
 * Aplica el tema actualizando `<meta name="color-scheme">` y `data-theme` en `<html>`
 * según el modelo de 2 estados de Modern Web Guidance (`dark-mode-toggle`).
 */
export function applyThemeToDom(stored: StoredTheme): ResolvedTheme {
  const resolved = stored ?? getSystemTheme();
  if (typeof document === "undefined") return resolved;

  const meta = document.querySelector<HTMLMetaElement>(
    'meta[name="color-scheme"]',
  );
  if (meta) {
    meta.content = stored ?? "light dark";
  }

  const root = document.documentElement;
  if (stored) {
    root.dataset.theme = stored;
  } else {
    delete root.dataset.theme;
  }
  root.dataset.resolvedTheme = resolved;

  const themeColorMeta = document.querySelector<HTMLMetaElement>(
    'meta[name="theme-color"]',
  );
  if (themeColorMeta) {
    themeColorMeta.content = resolved === "dark" ? "#0A0A0B" : "#0A0A0B";
  }

  return resolved;
}

/**
 * Alterna entre claro y oscuro usando el patrón de 2 estados:
 * - Si el tema destino coincide con el del sistema, elimina la preferencia fija
 *   para volver a seguir automáticamente el sistema (`light dark`).
 * - Si difiere, guarda el valor literal (`"light"` o `"dark"`).
 */
export function computeNextStoredTheme(): {
  nextStored: StoredTheme;
  nextResolved: ResolvedTheme;
} {
  const current = getResolvedTheme();
  const target: ResolvedTheme = current === "dark" ? "light" : "dark";
  const system = getSystemTheme();
  const nextStored: StoredTheme = target === system ? null : target;
  return { nextStored, nextResolved: target };
}

export function persistTheme(stored: StoredTheme): void {
  if (typeof window === "undefined") return;
  try {
    if (stored === null) {
      window.localStorage.removeItem(STORAGE_KEY);
    } else {
      window.localStorage.setItem(STORAGE_KEY, stored);
    }
  } catch {
    // Modo privado / almacenamiento bloqueado: aplica en memoria sin romper
  }
}

export function getThemeStorageKey(): string {
  return STORAGE_KEY;
}
