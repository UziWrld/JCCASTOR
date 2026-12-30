let cachedWebGLSupport: boolean | null = null;

interface NavigatorPerf extends Navigator {
  deviceMemory?: number;
  connection?: {
    saveData?: boolean;
    effectiveType?: string;
  };
}

/**
 * Detección segura de soporte WebGL2 / WebGL1 en cliente.
 * Desactiva WebGL automáticamente en modo ahorro de datos, redes 2G
 * o dispositivos de memoria muy limitada (<= 2 GB) para mantener carga ágil.
 */
export function hasWebGLSupport(): boolean {
  if (typeof window === "undefined") return false;
  if (cachedWebGLSupport !== null) return cachedWebGLSupport;

  const nav = navigator as NavigatorPerf;
  if (nav.connection?.saveData) {
    cachedWebGLSupport = false;
    return false;
  }
  const netType = nav.connection?.effectiveType;
  if (netType === "slow-2g" || netType === "2g") {
    cachedWebGLSupport = false;
    return false;
  }
  if (typeof nav.deviceMemory === "number" && nav.deviceMemory <= 2) {
    cachedWebGLSupport = false;
    return false;
  }

  try {
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl2", { failIfMajorPerformanceCaveat: true }) ??
      canvas.getContext("webgl", { failIfMajorPerformanceCaveat: true });
    cachedWebGLSupport = Boolean(gl);
    if (gl && "getExtension" in gl) {
      const ext = gl.getExtension("WEBGL_lose_context");
      ext?.loseContext();
    }
  } catch {
    cachedWebGLSupport = false;
  }

  return cachedWebGLSupport;
}
