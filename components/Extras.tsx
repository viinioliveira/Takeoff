import type { CSSProperties } from "react";
import Shape from "./Shape";
import { LINKS, SESSIONS } from "@/lib/program";
import type { Fill } from "@/lib/program";

const d = (v: string) => ({ "--d": v }) as CSSProperties;

const KAHOOT_TIMES = SESSIONS.filter((s) => s.title.toLowerCase() === "kahoot").map((s) => s.time);

function SoonButton({ href, label, dark }: { href: string; label: string; dark?: boolean }) {
  if (href) {
    return (
      <a className={"soon-btn is-on" + (dark ? " dark" : "")} href={href} target="_blank" rel="noopener noreferrer">
        {label}
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9" /></svg>
      </a>
    );
  }
  return (
    <span className={"soon-btn" + (dark ? " dark" : "")} aria-disabled="true">
      <i aria-hidden="true"></i>Link em breve
    </span>
  );
}

/* ================= KAHOOT ================= */
export function KahootSection() {
  return (
    <section className="kahoot" id="kahoot">
      <div className="shell">
        <div className="kahoot-card reveal">
          <div className="kahoot-copy">
            <div className="eyebrow">Kahoot</div>
            <h2 className="h-lg">Jogue com a gente <b>ao vivo</b></h2>
            <p className="lead">
              Separe o celular: são {KAHOOT_TIMES.length} rodadas de perguntas durante o evento. O link para entrar no jogo aparece aqui.
            </p>
            <div className="kahoot-times">
              {KAHOOT_TIMES.map((t, i) => (
                <span key={t}><small>Rodada {i + 1}</small>{t}</span>
              ))}
            </div>
            <SoonButton href={LINKS.kahoot} label="Entrar no Kahoot" dark />
          </div>
          <div className="kahoot-art" aria-hidden="true">
            <Shape name="pic-seta" fill="dark" className="k1" />
            <Shape name="abs-quarto-circulo" fill="glass-left" className="k2" gscale={1.2} gx={0.2} />
            <Shape name="pic-mais" fill="white" className="k3" />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ================= FOTOS ================= */
const TILES: { name: string; fill: Fill; cls: string }[] = [
  { name: "h-quarto-circulo", fill: "glass-left", cls: "t-wide" },
  { name: "v-arcada", fill: "orange", cls: "t-tall" },
  { name: "pic-pessoa", fill: "ink", cls: "" },
  { name: "pic-coracao", fill: "brown", cls: "" }
];

export function PhotosSection() {
  return (
    <section className="photos" id="fotos">
      <div className="shell">
        <header className="photos-head">
          <div>
            <div className="eyebrow reveal">Fotos</div>
            <h2 className="h-lg reveal" style={d(".1s")}>Os melhores <b>momentos</b></h2>
          </div>
          <p className="lead reveal" style={d(".2s")}>As fotos do Take off CX chegam aqui logo depois do evento.</p>
        </header>
        <div className="photo-grid reveal" style={d(".25s")}>
          {TILES.map((t, i) => (
            <div key={i} className={"photo-tile " + t.cls} aria-hidden="true">
              <Shape name={t.name} fill={t.fill} />
            </div>
          ))}
          <div className="photo-soon">
            {LINKS.fotos
              ? <SoonButton href={LINKS.fotos} label="Ver álbum" />
              : <span className="soon-chip"><i></i>Em breve</span>}
          </div>
        </div>
      </div>
    </section>
  );
}
