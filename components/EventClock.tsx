"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { SESSIONS, eventBounds, eventDateAt } from "@/lib/program";

export type Phase = "pre" | "day" | "post";

export type ClockState = {
  /** null até o componente montar no navegador (evita divergência de hidratação). */
  now: Date | null;
  phase: Phase;
  /** minutos desde 00:00 do dia (com fração de segundos) */
  mins: number;
  live: number;
  next: number;
  eventStart: Date;
};

const bounds = eventBounds();

function compute(d: Date | null): ClockState {
  if (!d) return { now: null, phase: "pre", mins: 0, live: -1, next: -1, eventStart: bounds.start };
  const phase: Phase = d < bounds.start ? "pre" : d >= bounds.end ? "post" : "day";
  const mins = d.getHours() * 60 + d.getMinutes() + d.getSeconds() / 60;
  let live = -1, next = -1;
  if (phase === "day") {
    SESSIONS.forEach((s, i) => {
      if (mins >= s.start && mins < s.end) live = i;
      if (next < 0 && s.start > mins) next = i;
    });
  }
  return { now: d, phase, mins, live, next, eventStart: bounds.start };
}

const Ctx = createContext<ClockState>(compute(null));

export function EventClockProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<ClockState>(() => compute(null));

  useEffect(() => {
    /* modo teste: ?agora=HH:MM */
    const fake = new URLSearchParams(window.location.search).get("agora");
    let base: { at: number; d: Date } | null = null;
    if (fake && /^\d{1,2}:\d{2}$/.test(fake)) {
      const [h, m] = fake.split(":").map(Number);
      base = { at: Date.now(), d: eventDateAt(h, m) };
    }
    const now = () => (base ? new Date(base.d.getTime() + (Date.now() - base.at)) : new Date());
    const tick = () => setState(compute(now()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  return <Ctx.Provider value={state}>{children}</Ctx.Provider>;
}

export function useEventClock() {
  return useContext(Ctx);
}
