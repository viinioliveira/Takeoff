import { useId, type CSSProperties } from "react";
import { SHAPES } from "@/lib/shapes";
import type { Fill } from "@/lib/program";

const GLASS: Record<string, { src: string; ratio: number }> = {
  "glass-left": { src: "/images/glass-left.webp", ratio: 1537 / 1080 },
  "glass-bottom": { src: "/images/glass-bottom.webp", ratio: 1812 / 1060 }
};

type Opts = { gscale?: number; gx?: number; gy?: number };

function shapeSvg(name: string, fill: Fill, clipId: string, opts: Opts = {}) {
  const s = SHAPES[name];
  if (!s) return "";
  let svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${s.w} ${s.h}" preserveAspectRatio="none">`;
  const g = GLASS[fill];
  if (g) {
    const scale = opts.gscale ?? 1, gx = opts.gx ?? 0.5, gy = opts.gy ?? 0.5;
    let iw: number, ih: number;
    if (s.w / s.h > g.ratio) { iw = s.w; ih = s.w / g.ratio; } else { ih = s.h; iw = s.h * g.ratio; }
    iw *= scale; ih *= scale;
    svg += `<defs><clipPath id="${clipId}">${s.svg}</clipPath></defs>` +
      `<g clip-path="url(#${clipId})"><rect class="gbase" width="${s.w}" height="${s.h}"/>` +
      `<image href="${g.src}" x="${(s.w - iw) * gx}" y="${(s.h - ih) * gy}" width="${iw}" height="${ih}" preserveAspectRatio="none"/>` +
      `<rect width="${s.w}" height="${s.h}" fill="url(#gShade)"/></g>`;
  } else {
    svg += `<g class="f-${fill}">${s.svg}</g>`;
  }
  return svg + "</svg>";
}

/** Forma da marca Inter renderizada como <i class="sh">, igual ao HTML original. */
export default function Shape({ name, fill, className = "", ...opts }: { name: string; fill: Fill; className?: string } & Opts) {
  const clipId = "cp" + useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const s = SHAPES[name];
  const style: CSSProperties = { aspectRatio: s ? String(s.w / s.h) : "1" };
  return (
    <i
      className={("sh " + className).trim()}
      aria-hidden="true"
      style={style}
      dangerouslySetInnerHTML={{ __html: shapeSvg(name, fill, clipId, opts) }}
    />
  );
}
