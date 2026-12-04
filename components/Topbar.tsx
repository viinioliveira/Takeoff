"use client";

import { useEffect, useState } from "react";

const LINKS = [
  { href: "#inicio", label: "Início" },
  { href: "#programacao", label: "Programação" },
  { href: "#kahoot", label: "Kahoot" },
  { href: "#fotos", label: "Fotos" },
  { href: "#parceiros", label: "Parceiros" },
  { href: "#local", label: "Local" }
];

/** Barra de leitura + topo fixo com a seção ativa destacada */
export default function Topbar() {
  const [progress, setProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const sections = LINKS.map((l) => document.querySelector<HTMLElement>(l.href));
    const onScroll = () => {
      const h = document.documentElement;
      setProgress(h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight));
      setScrolled(h.scrollTop > 8);
      const y = h.scrollTop + window.innerHeight * 0.35;
      let act = 0;
      sections.forEach((s, i) => { if (s && s.offsetTop <= y) act = i; });
      setActive(act);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div className="progress" aria-hidden="true"><i id="readBar" style={{ transform: `scaleX(${progress})` }}></i></div>
      <header className={"topbar" + (scrolled ? " scrolled" : "")} id="topbar">
        <div className="topbar-inner">
          <a className="brand" href="#inicio">
            <img src="/images/inter-logo.svg" alt="Inter" />
            <span className="bn"><b>Take off</b> &nbsp;·&nbsp; CX</span>
          </a>
          <nav className="nav" aria-label="Seções">
            {LINKS.map((l, i) => (
              <a key={l.href} href={l.href} className={[i === 0 ? "home" : "", i === active ? "active" : ""].join(" ").trim() || undefined}>{l.label}</a>
            ))}
            <a className="cta" href="#programacao">Ver programação</a>
          </nav>
        </div>
      </header>
    </>
  );
}
