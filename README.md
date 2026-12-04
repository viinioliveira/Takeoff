# Take Off CX · 09.12.26

Página do evento Take Off CX (Inter), em [Next.js](https://nextjs.org) (App Router + TypeScript).

## Rodando

```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm start   # produção
```

Para testar o modo "ao vivo", abra a página com `?agora=HH:MM`, por exemplo `/?agora=15:50` (coffee break) ou `/?agora=16:10`.

## Estrutura

| Caminho | O que é |
| --- | --- |
| `lib/program.ts` | **Dados da programação**: data do evento, categorias, sessões, filtros. Edite aqui horários, títulos e mediadores. |
| `lib/program.ts` → `LINKS` | Links do Kahoot e do álbum de fotos. Vazio mostra "Em breve"; com a URL o botão fica ativo. |
| `lib/shapes.ts` | Formas SVG da marca Inter. |
| `app/page.tsx` | Estrutura da página (hero, programação, parceiros, local). |
| `app/globals.css` | Estilos (fontes Citrina em `public/fonts`). |
| `components/EventClock.tsx` | Relógio compartilhado: fase do evento, sessão ao vivo e próxima. |
| `components/Agenda.tsx` | Filtros, linha do tempo e status ao vivo. |
| `components/Countdown.tsx` | Contagem regressiva do hero. |
| `components/LiveWidgets.tsx` | Cartão "Ao vivo agora" e cronômetro do coffee break. |
| `components/Extras.tsx` | Seções Kahoot e Fotos. |
| `components/HeroGlobe.tsx` | Globo 3D (three.js), carregado só no navegador. |
| `public/images` | Logos, fotos dos palestrantes e artes. |
