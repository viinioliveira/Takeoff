"use client";

import { useEffect, useRef, type CSSProperties } from "react";

/**
 * Arte do hero: globo 3D de pontos (desktop) ou rede solta no fundo (celular).
 * A imagem estática fica como fallback quando WebGL não está disponível.
 */
export default function HeroGlobe() {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    let dispose = () => {};
    let cancelled = false;

    import("three").then((THREE) => {
      if (cancelled) return;
      dispose = mountGlobe(THREE, host);
    });

    return () => { cancelled = true; dispose(); };
  }, []);

  return (
    <div className="hero-art reveal" style={{ "--d": ".2s" } as CSSProperties} aria-hidden="true" ref={hostRef}>
      <img src="/images/sphere.webp" alt="" />
    </div>
  );
}

type Three = typeof import("three");

function mountGlobe(THREE: Three, host: HTMLElement): () => void {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const mq = window.matchMedia("(max-width: 960px)");
  let renderer: InstanceType<Three["WebGLRenderer"]>;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
  } catch {
    return () => {};
  }

  const canvas = renderer.domElement;
  canvas.className = "globe-canvas";
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setClearColor(0x000000, 0);
  host.appendChild(canvas);
  host.classList.add("has-gl");

  const R = 1.55, CAM = 6.2, REF = 520;
  const COLOR = new THREE.Vector3(1, 0x8f / 255, 0x1f / 255);
  const SOFT = new THREE.Vector3(1, 0xb8 / 255, 0x7a / 255);

  let seed = 11;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };

  const FRAG_POINT = `
    uniform vec3 uColor;
    uniform float uOpacity;
    varying float vA;
    void main() {
      float r = length(gl_PointCoord - 0.5);
      float a = smoothstep(0.5, 0.4, r);
      if (a <= 0.0) discard;
      gl_FragColor = vec4(uColor, a * vA * uOpacity);
    }`;

  const FRAG_LINE = `
    uniform vec3 uColor;
    uniform float uOpacity;
    varying float vA;
    void main() { gl_FragColor = vec4(uColor, vA * uOpacity); }`;

  const materials: InstanceType<Three["ShaderMaterial"]>[] = [];
  const geometries: InstanceType<Three["BufferGeometry"]>[] = [];

  function material(vert: string, frag: string, values: Record<string, unknown>) {
    const u: Record<string, { value: unknown }> = {
      uColor: { value: COLOR }, uCam: { value: CAM }, uR: { value: R },
      uPR: { value: renderer.getPixelRatio() }, uScale: { value: 1 }, uSide: { value: 1 }, uOpacity: { value: 1 }
    };
    for (const p in values) u[p].value = values[p];
    const m = new THREE.ShaderMaterial({ uniforms: u, vertexShader: vert, fragmentShader: frag, transparent: true, depthWrite: false, depthTest: false });
    materials.push(m);
    return m;
  }

  function buffers(pos: Float32Array, size: Float32Array, alpha: Float32Array) {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    geo.setAttribute("aSize", new THREE.BufferAttribute(size, 1));
    geo.setAttribute("aAlpha", new THREE.BufferAttribute(alpha, 1));
    geometries.push(geo);
    return geo;
  }

  type Mode = { resize(w: number, h: number): void; frame(t: number, dt: number, px: number, py: number): void };

  /* ================= globo 3D (computador) ================= */
  const VERT_GLOBE = `
    attribute float aSize;
    attribute float aAlpha;
    uniform float uCam, uR, uPR, uScale, uSide;
    varying float vA;
    void main() {
      vec4 mv = modelViewMatrix * vec4(position, 1.0);
      float depth = clamp((mv.z + uCam) / uR, -1.0, 1.0);
      float front = 0.22 + 0.78 * smoothstep(-1.0, 0.85, depth);
      float side = 1.0 - uSide * 0.85 * smoothstep(0.35, 1.0, mv.x / uR);
      vA = aAlpha * front * side;
      gl_PointSize = aSize * uPR * uScale * (uCam / -mv.z);
      gl_Position = projectionMatrix * mv;
    }`;

  const G: Mode = (() => {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
    camera.position.set(0, 0, CAM);

    const N = 110, GOLDEN = Math.PI * (3 - Math.sqrt(5));
    const base: InstanceType<Three["Vector3"]>[] = [];
    const phase = new Float32Array(N), sizes = new Float32Array(N), alphas = new Float32Array(N).fill(1);
    for (let i = 0; i < N; i++) {
      const y = 1 - ((i + 0.5) / N) * 2, rr = Math.sqrt(1 - y * y), th = i * GOLDEN;
      base.push(new THREE.Vector3(Math.cos(th) * rr + (rnd() - 0.5) * 0.14, y + (rnd() - 0.5) * 0.14, Math.sin(th) * rr + (rnd() - 0.5) * 0.14).normalize());
      phase[i] = rnd() * Math.PI * 2;
      sizes[i] = rnd() < 0.14 ? 16 + rnd() * 8 : 6 + rnd() * 6;
    }

    const seen: Record<string, 1> = {}, edges: number[] = [];
    for (let i = 0; i < N; i++) {
      const d: [number, number][] = [];
      for (let j = 0; j < N; j++) if (j !== i) d.push([base[i].distanceToSquared(base[j]), j]);
      d.sort((a, b) => a[0] - b[0]);
      for (let k = 0; k < 4; k++) {
        const a = Math.min(i, d[k][1]), b = Math.max(i, d[k][1]), key = a + "_" + b;
        if (!seen[key] && d[k][0] < 0.3) { seen[key] = 1; edges.push(a, b); }
      }
    }

    const globe = new THREE.Group();
    scene.add(globe);

    const nodePos = new Float32Array(N * 3);
    const nodeGeo = buffers(nodePos, sizes, alphas);
    const nodeMat = material(VERT_GLOBE, FRAG_POINT, {});
    globe.add(new THREE.Points(nodeGeo, nodeMat));

    const E = edges.length, linePos = new Float32Array(E * 3);
    const lineGeo = buffers(linePos, new Float32Array(E), new Float32Array(E).fill(1));
    globe.add(new THREE.LineSegments(lineGeo, material(VERT_GLOBE, FRAG_LINE, { uOpacity: 0.62 })));

    /* poeira que se desprende do lado direito (fixa em relação à câmera) */
    type Dust = { dir: InstanceType<Three["Vector3"]>; life: number; age: number; wob: number };
    const M = 46, dust: Dust[] = [], dustPos = new Float32Array(M * 3), dustSize = new Float32Array(M), dustAlpha = new Float32Array(M);
    function spawn(p: Dust, fresh: boolean) {
      const ang = (rnd() - 0.5) * Math.PI * 0.95, el = (rnd() - 0.5) * Math.PI * 0.5;
      p.dir = new THREE.Vector3(Math.cos(el) * Math.cos(ang), Math.sin(ang) * 0.95, Math.sin(el) * 0.6).normalize();
      if (p.dir.x < 0.35) p.dir.x = 0.35 + rnd() * 0.3;
      p.dir.normalize();
      p.life = 7 + rnd() * 7;
      p.age = fresh ? rnd() * p.life : 0;
      p.wob = rnd() * Math.PI * 2;
    }
    for (let i = 0; i < M; i++) { const p = {} as Dust; spawn(p, true); dust.push(p); dustSize[i] = 4 + rnd() * 6; }
    const dustGeo = buffers(dustPos, dustSize, dustAlpha);
    const dustMat = material(VERT_GLOBE, FRAG_POINT, { uSide: 0, uOpacity: 0.9 });
    const dustPts = new THREE.Points(dustGeo, dustMat);
    scene.add(dustPts);

    let spin = 0;
    return {
      resize(w, h) {
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        nodeMat.uniforms.uScale.value = dustMat.uniforms.uScale.value = w / REF;
      },
      frame(t, dt, px, py) {
        for (let i = 0; i < N; i++) {
          const b = base[i];
          const s = R * (1 + 0.035 * Math.sin(t * 0.9 + phase[i]) + 0.015 * Math.sin(t * 1.7 + phase[i] * 2.3));
          const o = i * 3;
          nodePos[o] = b.x * s; nodePos[o + 1] = b.y * s; nodePos[o + 2] = b.z * s;
        }
        for (let i = 0; i < E; i++) {
          const o = edges[i] * 3;
          linePos[i * 3] = nodePos[o]; linePos[i * 3 + 1] = nodePos[o + 1]; linePos[i * 3 + 2] = nodePos[o + 2];
        }
        nodeGeo.attributes.position.needsUpdate = true;
        lineGeo.attributes.position.needsUpdate = true;

        for (let i = 0; i < M; i++) {
          const p = dust[i];
          p.age += dt;
          if (p.age > p.life) spawn(p, false);
          const f = p.age / p.life, dist = R * (0.98 + f * 0.55);
          const o = i * 3;
          dustPos[o] = p.dir.x * dist + Math.sin(t * 0.6 + p.wob) * 0.03;
          dustPos[o + 1] = p.dir.y * dist + Math.cos(t * 0.5 + p.wob) * 0.03;
          dustPos[o + 2] = p.dir.z * dist;
          dustAlpha[i] = Math.sin(Math.PI * f) * 0.85;
        }
        dustGeo.attributes.position.needsUpdate = true;
        dustGeo.attributes.aAlpha.needsUpdate = true;

        spin += dt * 0.11;
        globe.rotation.x = 0.28 + Math.sin(t * 0.21) * 0.07 + py * 0.25;
        globe.rotation.y = spin + px * 0.45;
        globe.rotation.z = Math.sin(t * 0.13) * 0.05;
        globe.position.y = dustPts.position.y = Math.sin(t * 0.55) * 0.05;
        renderer.render(scene, camera);
      }
    };
  })();

  /* ================= rede solta no fundo (celular) ================= */
  const VERT_FIELD = `
    attribute float aSize;
    attribute float aAlpha;
    uniform float uPR;
    varying float vA;
    void main() {
      vA = aAlpha;
      gl_PointSize = aSize * uPR;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }`;

  const F: Mode = (() => {
    const MAX = 80, MAXL = MAX * 8;
    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, -10, 10);
    type Node = { x: number; y: number; vx: number; vy: number; ph: number };
    let nodes: Node[] = [], n = 0, W = 1, H = 1, LINK = 120;

    const pos = new Float32Array(MAX * 3), size = new Float32Array(MAX), alpha = new Float32Array(MAX);
    const geo = buffers(pos, size, alpha);
    scene.add(new THREE.Points(geo, material(VERT_FIELD, FRAG_POINT, { uColor: SOFT, uOpacity: 0.42 })));

    const lpos = new Float32Array(MAXL * 6), lalpha = new Float32Array(MAXL * 2);
    const lgeo = buffers(lpos, new Float32Array(MAXL * 2), lalpha);
    scene.add(new THREE.LineSegments(lgeo, material(VERT_FIELD, FRAG_LINE, { uColor: SOFT, uOpacity: 0.38 })));

    function build() {
      n = Math.max(26, Math.min(MAX, Math.round((W * H) / 5600)));
      LINK = Math.min(150, Math.max(110, W * 0.34));
      nodes = [];
      for (let i = 0; i < n; i++) {
        const ang = rnd() * Math.PI * 2, sp = 6 + rnd() * 12;
        nodes.push({ x: (rnd() - 0.5) * W, y: (rnd() - 0.5) * H, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp, ph: rnd() * Math.PI * 2 });
        size[i] = rnd() < 0.15 ? 11 + rnd() * 6 : 4 + rnd() * 4;
      }
      geo.setDrawRange(0, n);
      geo.attributes.aSize.needsUpdate = true;
    }

    return {
      resize(w, h) {
        const rebuild = !nodes.length || Math.abs(w * h - W * H) / (W * H) > 0.3;
        W = w; H = h;
        camera.left = -w / 2; camera.right = w / 2; camera.top = h / 2; camera.bottom = -h / 2;
        camera.updateProjectionMatrix();
        if (rebuild) build();
      },
      frame(t, dt) {
        const hw = W / 2 + 30, hh = H / 2 + 30;
        for (let i = 0; i < n; i++) {
          const a = nodes[i];
          a.x += (a.vx + Math.sin(t * 0.4 + a.ph) * 5) * dt;
          a.y += (a.vy + Math.cos(t * 0.35 + a.ph) * 5) * dt;
          if (a.x > hw) a.x = -hw; else if (a.x < -hw) a.x = hw;
          if (a.y > hh) a.y = -hh; else if (a.y < -hh) a.y = hh;
          const o = i * 3;
          pos[o] = a.x; pos[o + 1] = a.y; pos[o + 2] = 0;
          alpha[i] = 0.75 + 0.25 * Math.sin(t * 1.1 + a.ph);
        }
        let L = 0;
        const L2 = LINK * LINK;
        for (let i = 0; i < n && L < MAXL; i++) {
          const a = nodes[i];
          for (let j = i + 1; j < n && L < MAXL; j++) {
            const b = nodes[j];
            const dx = a.x - b.x, dy = a.y - b.y, d2 = dx * dx + dy * dy;
            if (d2 < L2) {
              const f = 1 - Math.sqrt(d2) / LINK;
              const o = L * 6;
              lpos[o] = a.x; lpos[o + 1] = a.y; lpos[o + 2] = 0;
              lpos[o + 3] = b.x; lpos[o + 4] = b.y; lpos[o + 5] = 0;
              lalpha[L * 2] = lalpha[L * 2 + 1] = Math.pow(f, 1.4);
              L++;
            }
          }
        }
        geo.attributes.position.needsUpdate = true;
        geo.attributes.aAlpha.needsUpdate = true;
        lgeo.setDrawRange(0, L * 2);
        lgeo.attributes.position.needsUpdate = true;
        lgeo.attributes.aAlpha.needsUpdate = true;
        renderer.render(scene, camera);
      }
    };
  })();

  /* ================= controle ================= */
  let mode = mq.matches ? F : G;
  let px = 0, py = 0, tx = 0, ty = 0, last = 0, clock = 0;

  const onPointer = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const r = host.getBoundingClientRect();
    tx = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / (r.width || 1)));
    ty = Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height / 2)) / (r.height || 1)));
  };
  window.addEventListener("pointermove", onPointer, { passive: true });

  function draw(dt: number) {
    px += (tx - px) * 0.035;
    py += (ty - py) * 0.035;
    mode.frame(clock, dt, px, py);
  }

  function resize() {
    const w = canvas.clientWidth || REF, h = canvas.clientHeight || w;
    renderer.setSize(w, h, false);
    mode.resize(w, h);
    if (reduce) draw(0);
  }

  const setMode = () => { mode = mq.matches ? F : G; resize(); };
  mq.addEventListener("change", setMode);

  resize();
  const ro = new ResizeObserver(resize);
  ro.observe(host);

  let visible = true, raf = 0, io: IntersectionObserver | null = null;
  function loop(now: number) {
    raf = 0;
    const t = now / 1000, dt = last ? Math.min(t - last, 0.05) : 0;
    last = t;
    clock += dt;
    draw(dt);
    if (visible) raf = requestAnimationFrame(loop);
  }
  if (!reduce) {
    io = new IntersectionObserver((en) => {
      visible = en[0].isIntersecting;
      if (visible && !raf) { last = 0; raf = requestAnimationFrame(loop); }
    });
    io.observe(host);
    raf = requestAnimationFrame(loop);
  }

  return () => {
    if (raf) cancelAnimationFrame(raf);
    io?.disconnect();
    ro.disconnect();
    mq.removeEventListener("change", setMode);
    window.removeEventListener("pointermove", onPointer);
    materials.forEach((m) => m.dispose());
    geometries.forEach((g) => g.dispose());
    renderer.dispose();
    canvas.remove();
    host.classList.remove("has-gl");
  };
}
