"use client";

import type { CSSProperties } from "react";
import { useEventClock } from "./EventClock";
import { pad } from "@/lib/program";

export default function Countdown() {
  const { now, phase, eventStart } = useEventClock();
  let d = "0", h = "00", m = "00", s = "00";
  let k = "Faltam", v = "para decolar";
  if (now && phase === "pre") {
    const t = Math.floor(Math.max(0, +eventStart - +now) / 1000);
    d = String(Math.floor(t / 86400)); h = pad(Math.floor((t % 86400) / 3600));
    m = pad(Math.floor((t % 3600) / 60)); s = pad(t % 60);
  } else if (now) {
    k = phase === "day" ? "Acontecendo" : "Encerrado";
    v = phase === "day" ? "agora" : "até o próximo Take off";
  }
  return (
    <div className={"count reveal" + (now && phase !== "pre" ? " started" : "")} id="count" style={{ "--d": ".48s" } as CSSProperties} aria-live="polite">
      <div className="ck"><span id="countK">{k}</span><b id="countV">{v}</b></div>
      <div className="u"><strong id="cdD">{d}</strong><small>dias</small></div>
      <div className="u"><strong id="cdH">{h}</strong><small>horas</small></div>
      <div className="u"><strong id="cdM">{m}</strong><small>min</small></div>
      <div className="u"><strong id="cdS">{s}</strong><small>seg</small></div>
    </div>
  );
}
