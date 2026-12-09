"use client";

import { useState } from "react";
import { useEventClock } from "./EventClock";
import { SESSIONS } from "@/lib/program";

/** Cartão flutuante "Ao vivo agora" */
export function NowWidget() {
  const { phase, mins, live, next } = useEventClock();
  const [closed, setClosed] = useState(false);
  const on = phase === "day" && !closed;

  const cur = live >= 0 ? SESSIONS[live] : null;
  const nx = live >= 0 ? SESSIONS[live + 1] : next >= 0 ? SESSIONS[next] : null;
  let k = "", t = "", s = "", w = "0%";
  if (on) {
    k = cur ? "Ao vivo agora" : "Em instantes";
    t = cur ? cur.track + " · " + cur.title : nx ? nx.track + " · " + nx.title : "";
    if (cur) {
      const left = Math.max(0, Math.ceil(cur.end - mins));
      s = (cur.type === "festa" ? "Até as 23h" : "Faltam " + left + " min") + (nx && cur.type !== "festa" ? " · A seguir: " + nx.title : "");
      w = (((mins - cur.start) / cur.dur) * 100).toFixed(1) + "%";
    } else {
      s = nx ? "Às " + nx.time : "";
    }
  }

  const goTo = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const target = document.querySelector(`#slots .slot[data-idx="${live >= 0 ? live : 0}"]`);
    target?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
  };

  return (
    <aside className={"now" + (on ? " on" : "")} id="now" aria-live="polite" onClick={goTo}>
      <button className="x" id="nowClose" type="button" aria-label="Fechar" onClick={(e) => { e.stopPropagation(); setClosed(true); }}>
        <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
      </button>
      <div className="k"><i></i><span id="nowK">{k}</span></div>
      <div className="t" id="nowT">{t}</div>
      <div className="s" id="nowS">{s}</div>
      <div className="bar"><i id="nowBar" style={{ width: w }}></i></div>
    </aside>
  );
}
