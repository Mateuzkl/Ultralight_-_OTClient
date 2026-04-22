/* ============================================
   Shared layout — injects header, sidebar, footer
   Keeps all pages DRY
   ============================================ */

const NAV_ITEMS = [
  { group: 'Introdução', items: [
    { href: 'index.html', num: '00', label: 'Visão Geral', key: 'index' },
    { href: 'pages/overview.html', num: '01', label: 'O que é Ultralight', key: 'overview' },
    { href: 'pages/architecture.html', num: '02', label: 'Arquitetura', key: 'architecture' },
  ]},
  { group: 'Integração C++', items: [
    { href: 'pages/cmake.html', num: '03', label: 'CMake & FindUltralight', key: 'cmake' },
    { href: 'pages/manager-header.html', num: '04', label: 'Manager Header', key: 'header' },
    { href: 'pages/manager-impl.html', num: '05', label: 'Manager Impl', key: 'impl' },
    { href: 'pages/app-integration.html', num: '06', label: 'App Integration', key: 'app' },
  ]},
  { group: 'Bridge & Lua', items: [
    { href: 'pages/lua-bindings.html', num: '07', label: 'Lua Bindings', key: 'lua-bindings' },
    { href: 'pages/lua-usage.html', num: '08', label: 'Usando no Lua', key: 'lua-usage' },
    { href: 'pages/js-lua-bridge.html', num: '09', label: 'Bridge JS ↔ Lua', key: 'bridge' },
  ]},
  { group: 'Build & Deploy', items: [
    { href: 'pages/build.html', num: '10', label: 'Como Compilar', key: 'build' },
    { href: 'pages/files-summary.html', num: '11', label: 'Resumo dos Arquivos', key: 'summary' },
    { href: 'pages/final-notes.html', num: '12', label: 'Considerações Finais', key: 'notes' },
  ]}
];

function getPathPrefix() {
  // Detect if we're in /pages/ or at root
  const path = window.location.pathname;
  return path.includes('/pages/') ? '../' : '';
}

function renderHeader(activeKey) {
  const prefix = getPathPrefix();
  return `
    <header class="header">
      <div class="header-inner">
        <a href="${prefix}index.html" class="logo">
          <div class="logo-mark">U</div>
          <div class="logo-text">
            <span class="title">Ultralight × OTClient</span>
            <span class="sub">v4.0 · Integration Guide</span>
          </div>
        </a>
        <nav class="nav">
          <a href="${prefix}index.html" class="${activeKey === 'index' ? 'active' : ''}">Home</a>
          <a href="${prefix}pages/overview.html" class="${activeKey === 'overview' ? 'active' : ''}">Docs</a>
          <a href="${prefix}pages/build.html" class="${activeKey === 'build' ? 'active' : ''}">Build</a>
          <a href="${prefix}pages/lua-usage.html" class="${activeKey === 'lua-usage' ? 'active' : ''}">Lua API</a>
        </nav>
        <div class="header-actions">
          <a href="https://ultralig.ht/" target="_blank" class="btn btn-ghost">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
            Ultralight SDK
          </a>
          <a href="${prefix}pages/build.html" class="btn btn-primary">
            Começar
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
          </a>
        </div>
      </div>
    </header>
  `;
}

function renderSidebar(activeKey) {
  const prefix = getPathPrefix();
  return `
    <aside class="sidebar">
      ${NAV_ITEMS.map(group => `
        <div class="sidebar-section">
          <div class="sidebar-title">${group.group}</div>
          <div class="sidebar-nav">
            ${group.items.map(item => `
              <a href="${prefix}${item.href}" class="${activeKey === item.key ? 'active' : ''}">
                <span class="num">${item.num}</span>
                <span>${item.label}</span>
              </a>
            `).join('')}
          </div>
        </div>
      `).join('')}
    </aside>
  `;
}

function renderFooter() {
  return `
    <footer class="footer">
      <div class="footer-inner">
        <p>Ultralight × OTClient 4.0 Integration Guide · Construído com ❤️ para a comunidade OT</p>
        <p style="font-size: 0.875rem; opacity: 0.8; margin-top: 0.5rem;">
          Tutorial por <a href="https://tibiadevs.com/forums/topic/1577-utiliza%C3%A7%C3%A3o-de-htmlcssjs-dentro-do-client-mehah-com-ultralight/" target="_blank" style="color: var(--accent-purple);">Zmovir</a> · 
          Layout por <a href="https://github.com/Mateuzkl" target="_blank" style="color: var(--accent-cyan);">Mateuzkl</a>
        </p>
        <div class="footer-links">
          <a href="https://ultralig.ht/" target="_blank">Ultralight</a>
          <a href="https://github.com/edubart/otclient" target="_blank">OTClient</a>
          <a href="https://docs.ultralig.ht/" target="_blank">Ultralight Docs</a>
          <a href="https://tibiadevs.com/forums/topic/1577-utiliza%C3%A7%C3%A3o-de-htmlcssjs-dentro-do-client-mehah-com-ultralight/#comment-8116" target="_blank">Tutorial Original</a>
        </div>
      </div>
    </footer>
  `;
}

function getPagination(activeKey) {
  const flat = NAV_ITEMS.flatMap(g => g.items);
  const idx = flat.findIndex(x => x.key === activeKey);
  if (idx === -1) return '';
  const prev = idx > 0 ? flat[idx-1] : null;
  const next = idx < flat.length - 1 ? flat[idx+1] : null;
  const prefix = getPathPrefix();

  const prevHtml = prev ? `
    <a href="${prefix}${prev.href}" class="prev">
      <span class="page-label">← Anterior</span>
      <span class="page-title">${prev.label}</span>
    </a>
  ` : '<div></div>';

  const nextHtml = next ? `
    <a href="${prefix}${next.href}" class="next">
      <span class="page-label">Próximo →</span>
      <span class="page-title">${next.label}</span>
    </a>
  ` : '<div></div>';

  return `<div class="pagination">${prevHtml}${nextHtml}</div>`;
}

// Mount function
function mountLayout(config) {
  const { activeKey, includeSidebar = true, includeTOC = true } = config;

  // Insert header
  const headerSlot = document.getElementById('header-slot');
  if (headerSlot) headerSlot.innerHTML = renderHeader(activeKey);

  // Insert sidebar
  const sidebarSlot = document.getElementById('sidebar-slot');
  if (sidebarSlot && includeSidebar) sidebarSlot.innerHTML = renderSidebar(activeKey);

  // Insert pagination
  const paginationSlot = document.getElementById('pagination-slot');
  if (paginationSlot && activeKey) paginationSlot.innerHTML = getPagination(activeKey);

  // Insert footer
  const footerSlot = document.getElementById('footer-slot');
  if (footerSlot) footerSlot.innerHTML = renderFooter();
}
