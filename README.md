# Ultralight × OTClient 4.0 — Integration Guide

**Construído com ❤️ para a comunidade OT**

Website interativo multi-página com o guia completo da integração do Ultralight no OTClient 4.0.

## 🎓 Tutorial Completo

Acesse o site com tutorial passo a passo: **[https://mateuzkl.github.io/Ultralight_-_OTClient/](https://mateuzkl.github.io/Ultralight_-_OTClient/)**

## 👥 Créditos

- **[Zmovir](https://tibiadevs.com/forums/topic/1577-utiliza%C3%A7%C3%A3o-de-htmlcssjs-dentro-do-client-mehah-com-ultralight/)** - Criador da integração original, biblioteca (libnero) e tutorial
- **Comunidade TibiaDevs** - Contribuições e suporte ao desenvolvimento
- **[Mateuzkl](https://github.com/Mateuzkl)** - Layout e design visual do site interativo

> 📖 Tutorial original por Zmovir disponível em: [TibiaDevs Forums](https://tibiadevs.com/forums/topic/1577-utiliza%C3%A7%C3%A3o-de-htmlcssjs-dentro-do-client-mehah-com-ultralight/#comment-8116)

## Como abrir

Por causa das chamadas `fetch`-like e paths relativos, abra via servidor HTTP local:

```bash
cd ultralight-guide
python3 -m http.server 8000
# depois abra: http://localhost:8000/
```

Ou com qualquer outro servidor estático (nginx, caddy, live-server, VS Code Live Server extension, etc.)

> **Dica:** Abrir `index.html` diretamente com `file://` também funciona, mas alguns navegadores restringem o carregamento de JS entre arquivos locais.

## Estrutura

```
ultralight-guide/
├── index.html              # landing page (hero + features + arquitetura + CTA)
├── css/
│   └── styles.css          # design system completo (modo Stripe/Vercel dark)
├── js/
│   ├── shared.js           # header/sidebar/footer compartilhados
│   └── app.js              # syntax highlighter + copy buttons + TOC spy
└── pages/
    ├── overview.html           # 01 · O que é Ultralight
    ├── architecture.html       # 02 · Arquitetura
    ├── cmake.html              # 03 · CMake & FindUltralight
    ├── manager-header.html     # 04 · Manager Header
    ├── manager-impl.html       # 05 · Manager Impl
    ├── app-integration.html    # 06 · App Integration
    ├── lua-bindings.html       # 07 · Lua Bindings
    ├── lua-usage.html          # 08 · Usando no Lua
    ├── js-lua-bridge.html      # 09 · Bridge JS ↔ Lua
    ├── build.html              # 10 · Como compilar
    ├── files-summary.html      # 11 · Resumo dos arquivos
    └── final-notes.html        # 12 · Considerações finais
```

## Features visuais

- **Dark mode premium** no estilo docs da Stripe/Vercel
- **Syntax highlighting** customizado para C++, Lua, JS, CMake e Bash
- **Copy-to-clipboard** em todos os blocos de código
- **TOC ativo** com scroll-spy no lado direito
- **Sidebar fixa** com 12 seções agrupadas
- **Paginação** prev/next entre páginas
- **Animações sutis** (fade-in on scroll, hover glow)
- **Responsive** (desktop, tablet, mobile)
- **Fontes**: Inter (sans) + JetBrains Mono (code) via Google Fonts

## Customização

Toda a paleta está em variáveis CSS no topo de `css/styles.css`:

```css
:root {
  --accent-purple: #a78bfa;
  --accent-blue: #60a5fa;
  --accent-cyan: #22d3ee;
  /* ... */
}
```

Altere esses valores para reskin completo.
