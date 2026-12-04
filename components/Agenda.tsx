"use client";

import { useState, type CSSProperties } from "react";
import Shape from "./Shape";
import { useEventClock } from "./EventClock";
import {
  FILTERS, SESSIONS, SHAPE_BY_TYPE, defaultWho, filterTypes, fmtDur, fmtTime, pad, type Session
} from "@/lib/program";

/* numeração: intervalos não contam */
const LABELS: (number | null)[] = (() => {
  let num = 0;
  return SESSIONS.map((s) => (s.type === "pausa" ? null : ++num));
})();

/* layout: duas colunas + a festa (última) em largura total */
const LAYOUT = (() => {
  const n = SESSIONS.length;
  let lastFesta = -1;
  for (let i = n - 1; i >= 0; i--) if (SESSIONS[i].type === "festa") { lastFesta = i; break; }
  const cut = lastFesta >= 0 ? lastFesta : n;
  const mid = Math.ceil(cut / 2) || 0;
  const range = (a: number, b: number) => Array.from({ length: Math.max(0, b - a) }, (_, k) => a + k);
  return { col1: range(0, mid), col2: range(mid, cut), full: lastFesta >= 0 ? range(lastFesta, n) : [] };
})();

export function StatusChip() {
  const { now, phase } = useEventClock();
  const live = phase === "day";
  let text = "Programação do dia";
  if (now) {
    if (phase === "pre") text = "Começa às " + SESSIONS[0].time;
    else if (phase === "day") text = "Ao vivo · " + pad(now.getHours()) + ":" + pad(now.getMinutes());
    else text = "Evento encerrado";
  }
  return (
    <div className={"status-chip reveal" + (live ? " live" : "")} id="statusChip" style={{ "--d": ".3s" } as CSSProperties}>
      <i></i><span id="statusText">{text}</span>
    </div>
  );
}

function Slot({ s, i, hidden }: { s: Session; i: number; hidden: boolean }) {
  const { now, phase, mins, live, next } = useEventClock();
  const sh = SHAPE_BY_TYPE[s.type] || ["abs-arcada", "orange"];
  const isFesta = s.type === "festa", isPause = s.type === "pausa";
  const noMed = isFesta || isPause;
  const whoText = s.people || defaultWho(s);
  const showIcon = s.type === "painel" || s.type === "palco";

  const done = !!now && (phase === "post" || (phase === "day" && mins >= s.end));
  const isLive = i === live;
  const isNext = (i === next && live < 0) || (live >= 0 && i === live + 1);
  const p = isLive ? (mins - s.start) / s.dur : 0;

  const cls = ["slot", "t-" + s.type];
  if (hidden) cls.push("hide");
  if (done) cls.push("is-done");
  if (isLive) cls.push("is-live");
  if (isNext) cls.push("is-next");

  const style = { "--fill": done ? 1 : isLive ? p.toFixed(3) : 0, "--p": p.toFixed(3) } as CSSProperties;

  return (
    <article className={cls.join(" ")} data-type={s.type} data-idx={i} style={style}>
      <div className="slot-time"><b>{s.time}</b><small>até {fmtTime(s.end)}</small></div>
      <div className="slot-rail"><span className="dot"></span></div>
      <div className="slot-card">
        {isFesta && <Shape name="h-quarto-circulo" fill="glass-left" className="glass" gscale={1.15} gx={0} gy={0.45} />}
        <div className={"no" + (s.type === "premio" ? "" : " gtext")}>
          {LABELS[i] == null ? <Shape name="pic-casa" fill="ink" /> : pad(LABELS[i] as number)}
        </div>
        <div className="info">
          <p className="tr">{s.track}</p>
          <h3>{s.title}</h3>
          {!noMed && s.type !== "premio" && s.sub && <p className="sub">{s.sub}</p>}
          {!noMed && (
            <p className="who">
              {showIcon && <Shape name="pic-pessoa" fill="orange" />}
              <span>{whoText}</span>
            </p>
          )}
          {!noMed && s.type !== "premio" && s.photos.length > 0 && (
            <div className="faces">
              {s.photos.map((src, k) => (
                <span className="face" key={k}><img src={src} alt="" /></span>
              ))}
            </div>
          )}
        </div>
        {isFesta ? (
          <div className="side"><span className="pill"><span className="du">{fmtTime(s.start)} – 23:00</span></span></div>
        ) : (
          <div className="side">
            <Shape name={sh[0]} fill={sh[1]} />
            <span className="pill"><span className="lv">Ao vivo</span><span className="nx">A seguir </span><span className="du">{fmtDur(s.dur)}</span></span>
          </div>
        )}
        <div className="prog"><i></i></div>
      </div>
    </article>
  );
}

export default function Agenda() {
  const [cur, setCur] = useState("all");
  const f = FILTERS.find((x) => x.id === cur) || FILTERS[0];
  const types = filterTypes(f);
  const isHidden = (i: number) => !!types && types.indexOf(SESSIONS[i].type) < 0;
  const col = (idx: number[]) => idx.map((i) => <Slot key={i} s={SESSIONS[i]} i={i} hidden={isHidden(i)} />);

  return (
    <>
      <div className="filters reveal" id="filters" role="group" aria-label="Filtrar programação" style={{ "--d": ".35s" } as CSSProperties}>
        {FILTERS.map((fl) => {
          const t = filterTypes(fl);
          const n = t ? SESSIONS.filter((s) => t.indexOf(s.type) >= 0).length : SESSIONS.length;
          return (
            <button key={fl.id} type="button" data-f={fl.id} aria-pressed={fl.id === cur} onClick={() => setCur(fl.id)}>
              {fl.label}<small>{n}</small>
            </button>
          );
        })}
      </div>
      <div className="slots" id="slots">
        <div className="slots-col">{col(LAYOUT.col1)}</div>
        <div className="slots-col">{col(LAYOUT.col2)}</div>
        {LAYOUT.full.length > 0 && <div className="slots-full">{col(LAYOUT.full)}</div>}
      </div>
    </>
  );
}
