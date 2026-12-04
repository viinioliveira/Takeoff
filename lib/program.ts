/* ============================================================
   Take off CX · dados da programação
   Edite só este arquivo para horários, títulos e mediadores.
   Teste o "ao vivo" abrindo a página com ?agora=15:30
   ============================================================ */

export type SessionType = "palco" | "painel" | "premio" | "parceiro" | "pausa" | "festa";
export type Fill = "orange" | "white" | "dark" | "brown" | "ink" | "glass-left" | "glass-bottom";

export type Category = { n: string; shape: string; fill: Fill; tag: string; title: string; desc: string };

export type SessionInput = {
  time: string;
  dur: number;
  type: SessionType;
  track: string;
  title: string;
  sub?: string;
  people?: string;
  cat?: number;
  photos?: string[];
};

export type Session = Required<Omit<SessionInput, "cat">> & { cat?: number; start: number; end: number };

export const EVENT = { year: 2026, month: 12, day: 9 };

export const CATEGORIES: Category[] = [
  { n: "01", shape: "pic-pessoa", fill: "orange", tag: "Foco no Cliente · Um só Time", title: "Cliente em Time",
    desc: "Legado na jornada, vários escopos, novo fluxo ou solução que outros times usam." },
  { n: "02", shape: "pic-seta", fill: "white", tag: "Inovação · Mentalidade Vencedora", title: "Inovação Vencedora",
    desc: "Ideia nova + indicador de CX com resultado." },
  { n: "03", shape: "abs-ampulheta", fill: "orange", tag: "Excelência Operacional · Um só Time", title: "Excelência em Rede",
    desc: "Tempo, processo e escala: menos retrabalho." },
  { n: "04", shape: "pic-pessoa", fill: "orange", tag: "Satisfação do cliente · CSI", title: "CSI",
    desc: "Quem mais evoluiu o indicador de satisfação do cliente." }
];

/* type: palco | painel | premio | parceiro | pausa | festa */
const SESSIONS_INPUT: SessionInput[] = [
  { time: "14:00", dur: 15,  type: "palco",    track: "Palco principal", title: "Boas-vindas", sub: "", people: "Ernane Drumond · CX Head", photos: ["/images/speakers/ernane-drumond.webp"] },
  { time: "14:15", dur: 20,  type: "palco",    track: "Palco principal", title: "Alexandre Riccio", sub: "COO global abre o evento", people: "Alexandre Riccio · Global Chief Operating Officer (COO) and Vice Chair of the Board of Directors", photos: ["/images/speakers/alexandre-riccio.webp"] },
  { time: "14:35", dur: 20,  type: "painel",   track: "Painel 1", title: "Clientes", sub: "Clientes reais: percepções, expectativas e o que evoluir", people: "Moderator: Dayanne Moura · Customer Success Executive Manager", photos: ["/images/speakers/dayanne-moura.webp"] },
  { time: "14:55", dur: 15,  type: "premio",   track: "Premiação · Categoria 1", title: "Cliente em Time", sub: "", cat: 0, photos: [] },
  { time: "15:10", dur: 5,   type: "palco",    track: "Kahoot", title: "Kahoot", sub: "", photos: [] },
  { time: "15:15", dur: 30,  type: "painel",   track: "Painel 2", title: "Cognitive Change", sub: "Conectando Pessoas, Tecnologia e Transformação", people: "Moderator: Ernane Drumond · CX Head · Carlos Pedrosa · IT Director - Data & IT Strategy · Tiago Machado · IT Director - Digital Products", photos: ["/images/speakers/ernane-drumond.webp", "/images/speakers/carlos-pedrosa.webp", "/images/speakers/tiago-machado.webp"] },
  { time: "15:45", dur: 20,  type: "pausa",    track: "Intervalo", title: "Coffee Break", sub: "Cronômetro de 20 minutos", photos: [] },
  { time: "16:05", dur: 30,  type: "parceiro", track: "Parceiro no palco", title: "Salesforce", sub: "Atendimento agêntico: o que fazer quando mudam as regras, a tecnologia e o cliente", people: "Carlos Eduardo Callejo · Principal Solution Engineer", photos: ["/images/speakers/carlos-eduardo-callejo.webp"] },
  { time: "16:35", dur: 20,  type: "painel",   track: "Painel 3", title: "Atendentes", sub: "A voz da operação na construção da melhor experiência", people: "Moderator: Wagner Barbosa Oliveira · Customer Care Executive Manager", photos: ["/images/speakers/wagner-barbosa-oliveira.webp"] },
  { time: "16:55", dur: 20,  type: "parceiro", track: "Parceiro no palco", title: "ElevenLabs", sub: "IA potencializando o canal de Voz no Inter", people: "Ivan Preti · GTM Strategic Sales · Mark Stewart · Channels Manager", photos: ["/images/speakers/ivan-preti.webp", "/images/speakers/mark-stewart.webp"] },
  { time: "17:15", dur: 20,  type: "painel",   track: "Painel 4", title: "Entregas de negócio", sub: "Impactos gerados e evolução dos principais indicadores", people: "Moderator: Williton Brandão · Technology Manager · Ricardo José Caroni · Head - Operations Inter Pan · Luis Augusto Cordeiro · Head - Digital Account · Murilo Guimarães · Head - Credit Products Operations · Victor Hermsdorf · Head - Payments", photos: ["/images/speakers/williton-brandao.webp", "/images/speakers/ricardo-jose-caroni.webp", "/images/speakers/luis-augusto-cordeiro.webp", "/images/speakers/murilo-guimaraes.webp", "/images/speakers/victor-hermsdorf.webp"] },
  { time: "17:35", dur: 15,  type: "premio",   track: "Premiação · Categoria 2", title: "Inovação Vencedora", sub: "", cat: 1, photos: [] },
  { time: "17:50", dur: 5,   type: "palco",    track: "Kahoot", title: "Kahoot", sub: "", photos: [] },
  { time: "17:55", dur: 20,  type: "painel",   track: "Painel 5", title: "Interlove", sub: "Como fazer mais clientes escolherem o Inter como banco principal", people: "Moderator: Guilherme Nunes · Executive Manager · Danilo Borges do Couto · Executive Manager - Growth · Lucas Felipe Michel · Executive Manager - Insights · Iago Moura · IT Head - Customer Intelligence", photos: ["/images/speakers/guilherme-nunes.webp", "/images/speakers/danilo-borges-do-couto.webp", "/images/speakers/lucas-felipe-michel.webp", "/images/speakers/iago-moura.webp"] },
  { time: "18:15", dur: 15,  type: "premio",   track: "Premiação · Categoria 3", title: "Excelência em Rede", sub: "", cat: 2, photos: [] },
  { time: "18:30", dur: 5,   type: "palco",    track: "Kahoot", title: "Kahoot", sub: "", photos: [] },
  { time: "18:35", dur: 15,  type: "premio",   track: "Premiação · CSI", title: "CSI", sub: "Satisfação do cliente", cat: 3, photos: [] },
  { time: "18:50", dur: 10,  type: "palco",    track: "Palco principal", title: "Encerramento", sub: "Pri fecha o evento", people: "Priscila Salles · Executive Director · Ernane Drumond · CX Head", photos: ["/images/speakers/priscila-salles.webp", "/images/speakers/ernane-drumond.webp"] },
  { time: "19:00", dur: 240, type: "festa",    track: "Experience & Happy Hour", title: "Networking, música, drinks e ativações", sub: "", people: "Até as 23h", photos: [] }
];

export type Filter = { id: string; label: string; types?: SessionType[] };

export const FILTERS: Filter[] = [
  { id: "all", label: "Tudo" },
  { id: "painel", label: "Painéis" },
  { id: "premio", label: "Premiações" },
  { id: "parceiro", label: "Parceiros" },
  { id: "pausa", label: "Intervalos", types: ["pausa", "festa"] }
];

export const SHAPE_BY_TYPE: Record<SessionType, [string, Fill]> = {
  palco:    ["abs-quarto-circulo", "orange"],
  painel:   ["abs-arcada", "orange"],
  premio:   ["pic-seta", "dark"],
  parceiro: ["abs-quadrado-canto", "brown"],
  pausa:    ["abs-pilares", "ink"],
  festa:    ["h-quarto-circulo", "glass-left"]
};

/* ---------- utilitários ---------- */
export function pad(n: number) { return (n < 10 ? "0" : "") + n; }
export function toMin(t: string) { const p = t.split(":"); return (+p[0]) * 60 + (+p[1]); }
export function fmtTime(m: number) { return pad(Math.floor(m / 60) % 24) + ":" + pad(m % 60); }
export function fmtDur(m: number) { return m >= 60 ? Math.floor(m / 60) + "h" + (m % 60 ? pad(m % 60) : "") : m + " min"; }

export function filterTypes(f: Filter): SessionType[] | null {
  return f.types || (f.id === "all" ? null : [f.id as SessionType]);
}

export function defaultWho(s: Session) {
  if (s.type === "premio") return CATEGORIES[s.cat || 0].tag;
  if (s.type === "parceiro") return s.dur + " minutos de apresentação do parceiro";
  return "";
}

/* ---------- sessões normalizadas e ordenadas ---------- */
export const SESSIONS: Session[] = SESSIONS_INPUT.map((s) => {
  const m = /^(\d{1,2}):(\d{2})$/.exec(String(s.time || "").trim());
  const type: SessionType = SHAPE_BY_TYPE[s.type] ? s.type : "painel";
  const time = m ? pad(+m[1]) + ":" + m[2] : "00:00";
  const dur = Math.max(1, Math.min(600, +s.dur || 15));
  const start = toMin(time);
  const out: Session = {
    time, dur, type, start, end: start + dur,
    track: String(s.track || ""),
    title: String(s.title || ""),
    sub: String(s.sub || ""),
    people: String(s.people || ""),
    photos: Array.isArray(s.photos) ? s.photos : []
  };
  if (type === "premio") out.cat = CATEGORIES[+(s.cat ?? 0)] ? +(s.cat ?? 0) : 0;
  return out;
}).sort((a, b) => a.start - b.start);

function dateAt(min: number) {
  return new Date(EVENT.year, EVENT.month - 1, EVENT.day, Math.floor(min / 60), min % 60, 0, 0);
}

const firstMin = SESSIONS.length ? SESSIONS[0].start : 14 * 60;
const lastMin = SESSIONS.length ? Math.max(...SESSIONS.map((s) => s.end)) : 23 * 60;

/** Início e fim do evento em hora local do navegador. */
export function eventBounds() {
  return { start: dateAt(firstMin), end: dateAt(lastMin) };
}
export function eventDateAt(h: number, m: number) {
  return new Date(EVENT.year, EVENT.month - 1, EVENT.day, h, m, 0, 0);
}

/* ---------- links que chegam depois ----------
   Deixe "" enquanto não houver link: a página mostra "Em breve".
   Quando tiver, cole a URL aqui e o botão passa a funcionar. */
export const LINKS = {
  kahoot: "",
  fotos: ""
};
