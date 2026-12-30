import { useRef, useState } from "react";
import { Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

interface ClockTimePickerProps {
  value: string; // "HH:MM" en 24h
  label: string;
  onChange: (nextValue: string) => void;
}

type DialMode = "hours" | "minutes";
type Period = "AM" | "PM";

const HOURS_12 = [12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11] as const;
const MINUTES_5 = [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55] as const;

const DIAL_SIZE = 248;
const DIAL_CENTER = DIAL_SIZE / 2;
const NUMBER_RADIUS = 94;
const HAND_LENGTH = 78;

function parse24h(hhmm: string): { hour12: number; minute: number; period: Period } {
  const [hStr, mStr] = hhmm.split(":");
  const h24 = Math.min(23, Math.max(0, Number(hStr) || 0));
  const minute = Math.min(59, Math.max(0, Number(mStr) || 0));
  const period: Period = h24 >= 12 ? "PM" : "AM";
  const hour12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return { hour12, minute, period };
}

function to24h(hour12: number, minute: number, period: Period): string {
  let h24 = hour12 % 12;
  if (period === "PM") h24 += 12;
  return `${String(h24).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;
}

export function formatTime12h(hhmm: string): string {
  const { hour12, minute, period } = parse24h(hhmm);
  const mm = String(minute).padStart(2, "0");
  return `${hour12}:${mm} ${period === "AM" ? "a. m." : "p. m."}`;
}

export function ClockTimePicker({
  value,
  label,
  onChange,
}: ClockTimePickerProps) {
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<DialMode>("hours");
  const [hour12, setHour12] = useState<number>(() => parse24h(value).hour12);
  const [minute, setMinute] = useState<number>(() => parse24h(value).minute);
  const [period, setPeriod] = useState<Period>(() => parse24h(value).period);
  const [dragging, setDragging] = useState(false);
  const dialRef = useRef<HTMLDivElement | null>(null);

  const handleOpen = () => {
    const parsed = parse24h(value);
    setHour12(parsed.hour12);
    setMinute(parsed.minute);
    setPeriod(parsed.period);
    setMode("hours");
    setOpen(true);
  };

  const applyAngleFromPointer = (
    clientX: number,
    clientY: number,
    currentMode: DialMode,
  ) => {
    const el = dialRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = clientX - (rect.left + rect.width / 2);
    const dy = clientY - (rect.top + rect.height / 2);
    // 0 deg = 12 en punto, sentido horario
    let deg = (Math.atan2(dy, dx) * 180) / Math.PI + 90;
    if (deg < 0) deg += 360;

    if (currentMode === "hours") {
      const idx = Math.round(deg / 30) % 12;
      setHour12(idx === 0 ? 12 : idx);
    } else {
      const idx = Math.round(deg / 30) % 12;
      setMinute(idx * 5);
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    applyAngleFromPointer(e.clientX, e.clientY, mode);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    applyAngleFromPointer(e.clientX, e.clientY, mode);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    applyAngleFromPointer(e.clientX, e.clientY, mode);
    setDragging(false);
    if (mode === "hours") {
      setMode("minutes");
    }
  };

  const handleConfirm = () => {
    onChange(to24h(hour12, minute, period));
    setOpen(false);
  };

  const handAngle =
    mode === "hours" ? (hour12 % 12) * 30 : (minute / 60) * 360;

  return (
    <>
      <button
        type="button"
        onClick={handleOpen}
        aria-label={`${label}: ${formatTime12h(value)}`}
        className="inline-flex h-11 min-w-[144px] items-center justify-between gap-2.5 rounded-md border border-stone-300 bg-white px-3 text-sm font-medium text-carbon-950 shadow-xs transition-colors hover:border-brand-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500 cursor-pointer tabular-nums"
      >
        <span>{formatTime12h(value)}</span>
        <Clock className="h-4 w-4 text-brand-ink shrink-0" aria-hidden="true" />
      </button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-[348px] p-0 overflow-hidden gap-0 [&>button[aria-label='Cerrar']]:text-stone-300 [&>button[aria-label='Cerrar']]:hover:bg-white/10 [&>button[aria-label='Cerrar']]:hover:text-paper-50">
          {/* Encabezado digital del reloj */}
          <div className="dark-surface bg-graphite-900 px-5 pt-5 pb-4 text-paper-50">
            <DialogHeader className="pr-8">
              <DialogTitle className="font-mono text-xs uppercase tracking-widest text-stone-300 font-semibold">
                {label}
              </DialogTitle>
              <DialogDescription className="sr-only">
                Selecciona hora, minutos y período AM o PM en el reloj.
              </DialogDescription>
            </DialogHeader>

            <div className="mt-3 flex items-center justify-between gap-3">
              <div className="flex items-baseline gap-1 font-display text-5xl font-bold tabular-nums leading-none">
                <button
                  type="button"
                  onClick={() => setMode("hours")}
                  aria-label="Seleccionar hora"
                  className={cn(
                    "rounded-md px-2 py-1 transition-colors cursor-pointer",
                    mode === "hours"
                      ? "bg-brand-500/20 text-brand-500"
                      : "text-stone-300 hover:text-paper-50",
                  )}
                >
                  {String(hour12).padStart(2, "0")}
                </button>
                <span className="text-stone-400">:</span>
                <button
                  type="button"
                  onClick={() => setMode("minutes")}
                  aria-label="Seleccionar minutos"
                  className={cn(
                    "rounded-md px-2 py-1 transition-colors cursor-pointer",
                    mode === "minutes"
                      ? "bg-brand-500/20 text-brand-500"
                      : "text-stone-300 hover:text-paper-50",
                  )}
                >
                  {String(minute).padStart(2, "0")}
                </button>
              </div>

              <div className="inline-flex rounded-md border border-graphite-700 bg-carbon-950/60 p-0.5">
                {(["AM", "PM"] as const).map((p) => {
                  const active = period === p;
                  return (
                    <button
                      key={p}
                      type="button"
                      onClick={() => setPeriod(p)}
                      className={cn(
                        "min-h-11 rounded px-2.5 font-mono text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer",
                        active
                          ? "bg-brand-500 text-carbon-950"
                          : "text-stone-300 hover:text-paper-50",
                      )}
                    >
                      {p === "AM" ? "a. m." : "p. m."}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Esfera analógica interactiva */}
          <div className="flex flex-col items-center gap-4 bg-white px-5 py-5">
            <div className="flex items-center gap-2 text-xs font-medium text-stone-600">
              <span>
                {mode === "hours"
                  ? "1. Toca o arrastra para elegir la hora"
                  : "2. Toca o arrastra para elegir los minutos"}
              </span>
            </div>

            <div
              ref={dialRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              style={{ width: DIAL_SIZE, height: DIAL_SIZE }}
              className="relative rounded-full bg-stone-100 border border-stone-300 select-none touch-none cursor-pointer"
              role="group"
              aria-label={mode === "hours" ? "Reloj de horas" : "Reloj de minutos"}
            >
              {/* Manecilla */}
              <div
                style={{
                  left: DIAL_CENTER,
                  top: DIAL_CENTER,
                  height: HAND_LENGTH,
                  transform: `translate(-50%, -100%) rotate(${handAngle}deg)`,
                  transformOrigin: "50% 100%",
                }}
                className={cn(
                  "pointer-events-none absolute w-0.5 bg-brand-500",
                  !dragging && "transition-transform duration-200 motion-reduce:transition-none",
                )}
              />

              {/* Punto central */}
              <div
                style={{ left: DIAL_CENTER, top: DIAL_CENTER }}
                className="pointer-events-none absolute h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-500"
              />

              {/* Números alrededor de la esfera */}
              {(mode === "hours" ? HOURS_12 : MINUTES_5).map((num, idx) => {
                const rad = ((idx * 30 - 90) * Math.PI) / 180;
                const x = DIAL_CENTER + NUMBER_RADIUS * Math.cos(rad);
                const y = DIAL_CENTER + NUMBER_RADIUS * Math.sin(rad);
                const isSelected =
                  mode === "hours" ? hour12 === num : minute === num;
                const text =
                  mode === "hours" ? String(num) : String(num).padStart(2, "0");

                return (
                  <button
                    key={num}
                    type="button"
                    tabIndex={0}
                    onPointerDown={(e) => e.stopPropagation()}
                    onClick={() => {
                      if (mode === "hours") {
                        setHour12(num);
                        setMode("minutes");
                      } else {
                        setMinute(num);
                      }
                    }}
                    style={{ left: x, top: y }}
                    className={cn(
                      "absolute -translate-x-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full text-sm font-semibold tabular-nums transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-brand-500",
                      isSelected
                        ? "bg-brand-500 text-carbon-950 font-bold shadow-sm"
                        : "text-carbon-950 hover:bg-brand-500/15",
                    )}
                  >
                    {text}
                  </button>
                );
              })}
            </div>

            <div className="flex w-full items-center justify-end gap-2 border-t border-stone-200 pt-3">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setOpen(false)}
              >
                Cancelar
              </Button>
              <Button type="button" size="sm" onClick={handleConfirm}>
                Aceptar
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
