import * as THREE from "three";

export interface PbrTextureSet {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
  roughnessMap?: THREE.CanvasTexture;
  dispose: () => void;
}

// Generador determinista liviano (Mulberry32) para evitar patrones aleatorios parpadeantes
function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function finalizeTexture(
  canvas: HTMLCanvasElement,
  options: { srgb?: boolean; repeatX?: number; repeatY?: number },
): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(options.repeatX ?? 1, options.repeatY ?? 1);
  tex.anisotropy = 4;
  tex.colorSpace = options.srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export type WoodTone =
  | "nogal"
  | "roble"
  | "robleClaro"
  | "teca"
  | "caoba"
  | "ceniza"
  | "negro";

const WOOD_PALETTES: Record<
  WoodTone,
  { base: string; mid: string; dark: string; highlight: string }
> = {
  nogal: {
    base: "#6B3F1F",
    mid: "#522E14",
    dark: "#2E1709",
    highlight: "#8A5630",
  },
  roble: {
    base: "#B98852",
    mid: "#9A6D3C",
    dark: "#704C26",
    highlight: "#D4A672",
  },
  robleClaro: {
    base: "#D4C2A6",
    mid: "#BEAA8C",
    dark: "#988469",
    highlight: "#E6DAC5",
  },
  teca: {
    base: "#9E6434",
    mid: "#7D4C23",
    dark: "#4E2B10",
    highlight: "#BC7F4A",
  },
  caoba: {
    base: "#8C3B22",
    mid: "#6E2B16",
    dark: "#46180B",
    highlight: "#AC5437",
  },
  ceniza: {
    base: "#8A8D92",
    mid: "#707378",
    dark: "#4B4E53",
    highlight: "#A7AAAF",
  },
  negro: {
    base: "#26282C",
    mid: "#1E2024",
    dark: "#131518",
    highlight: "#3A3D43",
  },
};

/**
 * Genera mapas PBR procedurales (color + relieve) para madera WPC, techo nogal o pisos SPC.
 */
export function createWoodTextures(opts: {
  tone: WoodTone;
  planks?: number;
  repeatX?: number;
  repeatY?: number;
  seed?: number;
}): PbrTextureSet {
  const size = 512;
  const palette = WOOD_PALETTES[opts.tone];
  const rand = mulberry32(opts.seed ?? 101);

  const colorCanvas = document.createElement("canvas");
  colorCanvas.width = size;
  colorCanvas.height = size;
  const ctx = colorCanvas.getContext("2d")!;

  const bumpCanvas = document.createElement("canvas");
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext("2d")!;

  ctx.fillStyle = palette.base;
  ctx.fillRect(0, 0, size, size);

  bCtx.fillStyle = "#888888";
  bCtx.fillRect(0, 0, size, size);

  // Vetas longitudinales orgánicas
  for (let i = 0; i < 160; i += 1) {
    const x = rand() * size;
    const width = 1 + rand() * 5;
    const wave = (rand() - 0.5) * 14;
    const color =
      i % 5 === 0 ? palette.highlight : i % 2 === 0 ? palette.mid : palette.dark;

    ctx.strokeStyle = color;
    ctx.globalAlpha = 0.14 + rand() * 0.28;
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.bezierCurveTo(
      x + wave,
      size * 0.33,
      x - wave,
      size * 0.66,
      x + wave * 0.4,
      size,
    );
    ctx.stroke();

    bCtx.strokeStyle = i % 2 === 0 ? "#A8A8A8" : "#606060";
    bCtx.globalAlpha = 0.18 + rand() * 0.22;
    bCtx.lineWidth = Math.max(1, width * 0.65);
    bCtx.beginPath();
    bCtx.moveTo(x, 0);
    bCtx.bezierCurveTo(
      x + wave,
      size * 0.33,
      x - wave,
      size * 0.66,
      x + wave * 0.4,
      size,
    );
    bCtx.stroke();
  }

  ctx.globalAlpha = 1;
  bCtx.globalAlpha = 1;

  // Juntas de tablas / machihembrado opcional
  const planks = opts.planks ?? 0;
  if (planks > 0) {
    const step = size / planks;
    for (let p = 0; p < planks; p += 1) {
      const px = Math.round(p * step);
      // Variación tonal sutil por tabla
      ctx.fillStyle = p % 2 === 0 ? "rgba(255,255,255,0.035)" : "rgba(0,0,0,0.045)";
      ctx.fillRect(px, 0, step, size);

      // Junta longitudinal
      ctx.fillStyle = "rgba(12, 8, 5, 0.55)";
      ctx.fillRect(px, 0, 3, size);
      bCtx.fillStyle = "#181818";
      bCtx.fillRect(px, 0, 4, size);

      // Junta transversal escalonada (para SPC)
      if (planks >= 4) {
        const crossY = Math.round(((p * 173 + 90) % size));
        ctx.fillStyle = "rgba(12, 8, 5, 0.45)";
        ctx.fillRect(px, crossY, step, 2);
        bCtx.fillStyle = "#222222";
        bCtx.fillRect(px, crossY, step, 3);
      }
    }
  }

  const map = finalizeTexture(colorCanvas, {
    srgb: true,
    repeatX: opts.repeatX ?? 1,
    repeatY: opts.repeatY ?? 1,
  });
  const bumpMap = finalizeTexture(bumpCanvas, {
    srgb: false,
    repeatX: opts.repeatX ?? 1,
    repeatY: opts.repeatY ?? 1,
  });

  return {
    map,
    bumpMap,
    dispose: () => {
      map.dispose();
      bumpMap.dispose();
    },
  };
}

export type MarbleTone = "calacatta" | "nero" | "grisOro" | "turquesa";

/**
 * Genera mapas PBR procedurales para lámina PVC Mármol UV de alto brillo.
 */
export function createMarbleTextures(opts: {
  tone: MarbleTone;
  seed?: number;
}): PbrTextureSet {
  const size = 512;
  const rand = mulberry32(opts.seed ?? 303);

  const colorCanvas = document.createElement("canvas");
  colorCanvas.width = size;
  colorCanvas.height = size;
  const ctx = colorCanvas.getContext("2d")!;

  const bumpCanvas = document.createElement("canvas");
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext("2d")!;

  const grad = ctx.createLinearGradient(0, 0, size, size);
  if (opts.tone === "nero") {
    grad.addColorStop(0, "#15171B");
    grad.addColorStop(0.5, "#1D2026");
    grad.addColorStop(1, "#111317");
  } else if (opts.tone === "grisOro") {
    grad.addColorStop(0, "#D3D5D7");
    grad.addColorStop(0.5, "#C2C5C9");
    grad.addColorStop(1, "#CDD0D3");
  } else if (opts.tone === "turquesa") {
    grad.addColorStop(0, "#F3F6F6");
    grad.addColorStop(0.5, "#E4EFEF");
    grad.addColorStop(1, "#EEF4F4");
  } else {
    grad.addColorStop(0, "#F7F6F2");
    grad.addColorStop(0.5, "#ECEBE6");
    grad.addColorStop(1, "#F3F2EE");
  }
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  bCtx.fillStyle = "#909090";
  bCtx.fillRect(0, 0, size, size);

  // Nubes minerales suaves
  for (let i = 0; i < 24; i += 1) {
    const cx = rand() * size;
    const cy = rand() * size;
    const r = 45 + rand() * 110;
    const cloud = ctx.createRadialGradient(cx, cy, 4, cx, cy, r);
    if (opts.tone === "nero") {
      cloud.addColorStop(0, "rgba(65, 72, 84, 0.16)");
      cloud.addColorStop(1, "rgba(65, 72, 84, 0)");
    } else if (opts.tone === "turquesa") {
      cloud.addColorStop(0, "rgba(72, 162, 174, 0.18)");
      cloud.addColorStop(1, "rgba(72, 162, 174, 0)");
    } else if (opts.tone === "grisOro") {
      cloud.addColorStop(0, "rgba(130, 136, 145, 0.18)");
      cloud.addColorStop(1, "rgba(130, 136, 145, 0)");
    } else {
      cloud.addColorStop(0, "rgba(182, 188, 196, 0.14)");
      cloud.addColorStop(1, "rgba(182, 188, 196, 0)");
    }
    ctx.fillStyle = cloud;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Vetas principales y secundarias diagonales
  const drawVein = (
    startX: number,
    startY: number,
    strokeStyle: string,
    width: number,
    alpha: number,
  ) => {
    ctx.save();
    ctx.strokeStyle = strokeStyle;
    ctx.lineWidth = width;
    ctx.globalAlpha = alpha;
    ctx.lineCap = "round";
    ctx.beginPath();

    bCtx.save();
    bCtx.strokeStyle = "#767676";
    bCtx.lineWidth = Math.max(1, width * 0.6);
    bCtx.globalAlpha = 0.25;
    bCtx.beginPath();

    let x = startX;
    let y = startY;
    ctx.moveTo(x, y);
    bCtx.moveTo(x, y);

    const steps = 14;
    for (let s = 0; s < steps; s += 1) {
      x += 34 + (rand() - 0.35) * 32;
      y += 26 + (rand() - 0.45) * 36;
      const cx = x - 12 + (rand() - 0.5) * 26;
      const cy = y - 10 + (rand() - 0.5) * 26;
      ctx.quadraticCurveTo(cx, cy, x, y);
      bCtx.quadraticCurveTo(cx, cy, x, y);
    }
    ctx.stroke();
    bCtx.stroke();
    ctx.restore();
    bCtx.restore();
  };

  for (let v = 0; v < 9; v += 1) {
    const sx = -40 + rand() * size * 0.6;
    const sy = -40 + rand() * size * 0.7;
    if (opts.tone === "nero") {
      drawVein(sx, sy, "#D69E4E", 1.4 + rand() * 2.4, 0.48 + rand() * 0.25);
      if (v % 2 === 0) {
        drawVein(sx + 12, sy - 8, "#E5E7EB", 1 + rand() * 1.5, 0.24);
      }
    } else if (opts.tone === "turquesa") {
      drawVein(sx, sy, "#3E8E9E", 2.4 + rand() * 3.4, 0.42 + rand() * 0.22);
      if (v % 2 === 0) {
        drawVein(sx + 14, sy + 8, "#C9963B", 1.3 + rand() * 1.9, 0.38);
      }
    } else if (opts.tone === "grisOro") {
      drawVein(sx, sy, "#6E747E", 2.2 + rand() * 3.2, 0.38 + rand() * 0.22);
      if (v % 2 === 0) {
        drawVein(sx + 12, sy + 6, "#C9963B", 1.4 + rand() * 2.0, 0.44);
      }
    } else {
      drawVein(sx, sy, "#7E8691", 2.2 + rand() * 3.5, 0.35 + rand() * 0.25);
      if (v % 3 === 0) {
        drawVein(sx + 16, sy + 10, "#C68A38", 1.2 + rand() * 1.8, 0.32);
      }
    }
  }

  const map = finalizeTexture(colorCanvas, { srgb: true });
  const bumpMap = finalizeTexture(bumpCanvas, { srgb: false });

  return {
    map,
    bumpMap,
    dispose: () => {
      map.dispose();
      bumpMap.dispose();
    },
  };
}

export type CeilingTone = "blanco" | "nogal" | "caoba" | "gris";

/**
 * Genera mapas PBR para cielorraso machihembrado en PVC (blanco, nogal, caoba o gris).
 */
export function createPvcCeilingTextures(opts: {
  variant: CeilingTone;
  planks?: number;
}): PbrTextureSet {
  if (opts.variant === "nogal" || opts.variant === "caoba") {
    return createWoodTextures({
      tone: opts.variant,
      planks: opts.planks ?? 6,
      repeatX: 1,
      repeatY: 1,
      seed: opts.variant === "caoba" ? 433 : 417,
    });
  }

  const size = 512;
  const planks = opts.planks ?? 6;
  const step = size / planks;

  const colorCanvas = document.createElement("canvas");
  colorCanvas.width = size;
  colorCanvas.height = size;
  const ctx = colorCanvas.getContext("2d")!;

  const bumpCanvas = document.createElement("canvas");
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext("2d")!;

  const isGray = opts.variant === "gris";
  ctx.fillStyle = isGray ? "#C2C3C5" : "#F4F3F0";
  ctx.fillRect(0, 0, size, size);
  bCtx.fillStyle = "#A0A0A0";
  bCtx.fillRect(0, 0, size, size);

  for (let p = 0; p < planks; p += 1) {
    const px = Math.round(p * step);
    const panelGrad = ctx.createLinearGradient(px, 0, px + step, 0);
    if (isGray) {
      panelGrad.addColorStop(0, "#B0B2B5");
      panelGrad.addColorStop(0.08, "#CBCCCE");
      panelGrad.addColorStop(0.92, "#C0C1C3");
      panelGrad.addColorStop(1, "#A8AAAC");
    } else {
      panelGrad.addColorStop(0, "#E4E3DF");
      panelGrad.addColorStop(0.08, "#F8F8F6");
      panelGrad.addColorStop(0.92, "#F2F1EE");
      panelGrad.addColorStop(1, "#DEDDD8");
    }
    ctx.fillStyle = panelGrad;
    ctx.fillRect(px, 0, step, size);

    ctx.fillStyle = isGray ? "#8A8C90" : "#B8B7B2";
    ctx.fillRect(px, 0, 3, size);

    bCtx.fillStyle = "#262626";
    bCtx.fillRect(px, 0, 4, size);
  }

  const map = finalizeTexture(colorCanvas, { srgb: true });
  const bumpMap = finalizeTexture(bumpCanvas, { srgb: false });

  return {
    map,
    bumpMap,
    dispose: () => {
      map.dispose();
      bumpMap.dispose();
    },
  };
}
