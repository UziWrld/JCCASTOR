import type { CeilingTone, MarbleTone, WoodTone } from "@/lib/three/textures";

export type ShowroomZoneId = "all" | "techos" | "paredes" | "pisos" | "led";
export type ShowroomPresetId =
  | "nogal"
  | "nocturno"
  | "nordico"
  | "urbano"
  | "caoba"
  | "turquesa";
export type LedKelvin = "3000K" | "6500K";

export interface ShowroomPreset {
  id: ShowroomPresetId;
  label: string;
  ceiling: CeilingTone;
  wpc: WoodTone;
  marble: MarbleTone;
  floor: WoodTone;
  trimColor: string;
  corniceColor: string;
  /** Dos muestras de color representativas (pared WPC + lámina UV) para el selector */
  swatches: [string, string];
}

export const SHOWROOM_PRESETS: Record<ShowroomPresetId, ShowroomPreset> = {
  nogal: {
    id: "nogal",
    label: "Nogal & Calacatta",
    ceiling: "blanco",
    wpc: "nogal",
    marble: "calacatta",
    floor: "roble",
    trimColor: "#C68A38",
    corniceColor: "#F1F0EC",
    swatches: ["#6B3F1F", "#ECEAE4"],
  },
  nocturno: {
    id: "nocturno",
    label: "Nero & Cedro",
    ceiling: "nogal",
    wpc: "teca",
    marble: "nero",
    floor: "ceniza",
    trimColor: "#D8A14B",
    corniceColor: "#5D3518",
    swatches: ["#1D2026", "#9E6434"],
  },
  nordico: {
    id: "nordico",
    label: "Nórdico Claro",
    ceiling: "blanco",
    wpc: "robleClaro",
    marble: "calacatta",
    floor: "robleClaro",
    trimColor: "#3A3D43",
    corniceColor: "#F1F0EC",
    swatches: ["#D4C2A6", "#F7F6F2"],
  },
  urbano: {
    id: "urbano",
    label: "Gris Urbano",
    ceiling: "gris",
    wpc: "negro",
    marble: "grisOro",
    floor: "ceniza",
    trimColor: "#C68A38",
    corniceColor: "#B8BABC",
    swatches: ["#26282C", "#C8C9CB"],
  },
  caoba: {
    id: "caoba",
    label: "Caoba & Oro",
    ceiling: "caoba",
    wpc: "caoba",
    marble: "calacatta",
    floor: "caoba",
    trimColor: "#D8A14B",
    corniceColor: "#6E2B16",
    swatches: ["#8C3B22", "#D8A14B"],
  },
  turquesa: {
    id: "turquesa",
    label: "Turquesa & Roble",
    ceiling: "blanco",
    wpc: "roble",
    marble: "turquesa",
    floor: "robleClaro",
    trimColor: "#C68A38",
    corniceColor: "#F1F0EC",
    swatches: ["#4E9AA6", "#B98852"],
  },
};
