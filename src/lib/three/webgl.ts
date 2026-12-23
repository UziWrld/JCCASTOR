let cachedWebGLSupport: boolean | null = null;

/**
 * Detección segura de soporte WebGL2 / WebGL1 en cliente.
 * Retorna false en SSR o cuando el navegador bloquea contextos 3D.
 */
export function hasWebGLSupport(): boolean {
  if (typeof window === "undefined") return false;
  if (cachedWebGLSupport !== null) return cachedWebGLSupport;

  try {
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl2", { failIfMajorPerformanceCaveat: false }) ??
      canvas.getContext("webgl", { failIfMajorPerformanceCaveat: false });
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
