import type { CSSProperties } from "react";
import Topbar from "@/components/Topbar";
import HeroGlobe from "@/components/HeroGlobe";
import Countdown from "@/components/Countdown";
import Agenda, { StatusChip } from "@/components/Agenda";
import { CoffeeClock, NowWidget } from "@/components/LiveWidgets";
import { EventClockProvider } from "@/components/EventClock";
import { KahootSection, PhotosSection } from "@/components/Extras";

const d = (v: string) => ({ "--d": v }) as CSSProperties;

export default function Home() {
  return (
    <EventClockProvider>
      {/* gradientes usados pelas formas da marca (.sh .f-*) */}
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
        <defs>
          <linearGradient id="gOrange" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ff9a2e" /><stop offset=".55" stopColor="#ea7100" /><stop offset="1" stopColor="#c85a00" /></linearGradient>
          <linearGradient id="gBrown" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#4b3f3a" /><stop offset="1" stopColor="#3c3330" /></linearGradient>
          <linearGradient id="gInk" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ece4dc" /><stop offset="1" stopColor="#ddd2c8" /></linearGradient>
          <linearGradient id="gShade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffffff" stopOpacity=".4" /><stop offset=".55" stopColor="#ffffff" stopOpacity="0" /></linearGradient>
        </defs>
      </svg>

      <Topbar />

      <main>
        {/* ================= HERO ================= */}
        <section className="hero" id="inicio">
          <div className="bgfx"></div>
          <div className="shell hero-grid">
            <div>
              <div className="hero-kicker reveal">
                Cultura &nbsp;·&nbsp; Inovação &nbsp;·&nbsp; Futuro
              </div>
              <div className="hero-lock reveal" style={d(".08s")}>
                <i className="hero-dash" aria-hidden="true"></i>
                <div className="hero-row">
                  <h1 className="hero-take">Take</h1>
                  <p className="hero-makers">We are<br />experience<br />makers <b>|</b></p>
                </div>
                <div className="hero-off-row">
                  <img className="mini-sphere" src="/images/sphere.webp" alt="" />
                  <div className="hero-off">ff CX</div>
                </div>
              </div>
              <div className="hero-tags reveal" style={d(".18s")}><b>[People]</b> [Culture] [AI]</div>
              <p className="pitch reveal" style={d(".28s")}>Inteligência que transforma experiências.<span>Como IA, dados e pessoas estão construindo o futuro de CX.</span></p>
              <div className="save reveal" style={d(".38s")}>
                <div className="date">09<i>.</i>12<i>.</i>26</div>
                <div className="sep"></div>
                <div className="where"><b>Espaço Meet</b>A partir das 14h</div>
              </div>
              <Countdown />
            </div>
            <HeroGlobe />
          </div>
          <div className="cross" style={{ left: 24, top: "calc(var(--nav-h) + 24px)" }}></div>
          <div className="cross" style={{ right: 24, top: "calc(var(--nav-h) + 24px)" }}></div>
        </section>

        {/* ================= PROGRAMAÇÃO ================= */}
        <section className="agenda" id="programacao">
          <div className="shell">
            <header className="agenda-head">
              <div>
                <div className="eyebrow reveal">Programação</div>
                <h2 className="h-lg reveal" style={d(".1s")}>O que vamos<br />ver <b>no dia</b></h2>
              </div>
              <StatusChip />
            </header>
            <Agenda />
          </div>
        </section>

        <KahootSection />
        <PhotosSection />

        {/* ================= PARCEIROS ================= */}
        <section className="partners" id="parceiros">
          <div className="shell">
            <header className="partners-head">
              <div className="eyebrow reveal">Parceiros</div>
              <h2 className="h-lg reveal" style={d(".1s")}>Quem constrói <b>junto</b></h2>
            </header>
            <div className="partner-grid">
              <article className="partner-card reveal" style={d(".15s")}>
                <img src="/images/partners/inter.png" alt="Inter" />
              </article>
              <article className="partner-card reveal" style={d(".2s")}>
                <img src="/images/partners/salesforce.png" alt="Salesforce" />
              </article>
              <article className="partner-card partner-el reveal" style={d(".25s")}>
                <img src="/images/partners/elevenlabs.png" alt="ElevenLabs" />
              </article>
            </div>
          </div>
        </section>

        {/* ================= LOCAL ================= */}
        <section className="venue" id="local">
          <div className="shell">
            <div className="venue-card reveal">
              <div className="venue-copy">
                <div className="eyebrow">Onde e quando</div>
                <h2 className="h-lg">Nos vemos no <b>Espaço Meet</b></h2>
                <div className="venue-rows">
                  <div><span>Data</span>Quarta-feira, 09 de dezembro de 2026</div>
                  <div><span>Conteúdo</span>14h às 19h</div>
                  <div><span>Experience</span>19h às 23h</div>
                  <div><span>Local</span><a href="https://lpeventos.grupoporcao.com.br/" target="_blank" rel="noopener noreferrer">Espaço Meet</a></div>
                  <div><span>Estacionamento</span>Privado, pago à parte</div>
                  <div><span>Instagram</span><a href="https://www.instagram.com/takeoff.cx/" target="_blank" rel="noopener noreferrer">@takeoff.cx</a></div>
                </div>
              </div>
              <div className="venue-art" aria-hidden="true"><img src="/images/glass-bottom.webp" alt="" /></div>
            </div>
          </div>
        </section>
      </main>

      <footer className="hud">
        <span><span className="dot"></span><b>Inter</b></span><div className="line"></div><span>Take off CX &nbsp;·&nbsp; <b>Customer Experience</b></span>
        <a className="hud-ig" href="https://www.instagram.com/takeoff.cx/" target="_blank" rel="noopener noreferrer" >
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4.2" /><circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none" /></svg>
          <span>Acesse o Instagram oficial do evento</span>
          <b>@takeoff.cx</b>
        </a>
      </footer>
      <NowWidget />
      <CoffeeClock />
    </EventClockProvider>
  );
}
