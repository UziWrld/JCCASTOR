import type { MarbleTone, WoodTone } from "@/lib/three/textures";

export type ShowroomZoneId = "all" | "techos" | "paredes" | "pisos" | "led";
export type ShowroomPresetId = "nogal" | "nocturno" | "minimal";
export type LedKelvin = "3000K" | "6500K";

export interface ShowroomPreset {
  id: ShowroomPresetId;
  label: string;
  ceiling: "blanco" | "nogal";
  wpc: WoodTone;
  marble: MarbleTone;
  floor: WoodTone;
  trimColor: string;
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
  },
  nocturno: {
    id: "nocturno",
    label: "Nero & Teca",
    ceiling: "nogal",
    wpc: "teca",
    marble: "nero",
    floor: "ceniza",
    trimColor: "#D8A14B",
  },
  minimal: {
    id: "minimal",
    label: "Minimal Claro",
    ceiling: "blanco",
    wpc: "roble",
    marble: "calacatta",
    floor: "roble",
    trimColor: "#262A31",
  },
};
