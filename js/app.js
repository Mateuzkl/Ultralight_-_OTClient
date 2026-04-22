/* ============================================
   App JS — navigation, TOC, copy, highlighting
   ============================================ */

// --- Syntax Highlighter (lightweight, custom) ---
const SYNTAX = {
  cpp: {
    keywords: ['bool','void','int','float','double','char','auto','const','static','struct','class','public','private','protected','namespace','using','return','if','else','for','while','do','switch','case','break','continue','new','delete','true','false','nullptr','this','template','typename','virtual','override','inline','constexpr','noexcept','enum','union','typedef','include'],
    types: ['String','RefPtr','View','Renderer','Config','ViewConfig','Painter','Color','Fw','RectF','CoordsBuffer','DrawMode','CompositionMode','BitmapSurface','UltraLightManager','std','string','vector','pair'],
    macros: ['#include','#define','#ifdef','#ifndef','#endif','#if','#else','#elif','#pragma']
  },
  lua: {
    keywords: ['function','end','local','return','if','then','else','elseif','for','while','do','in','and','or','not','true','false','nil','break','repeat','until'],
    types: ['g_ultralight','g_window','g_lua','g_ui','print']
  },
  js: {
    keywords: ['function','var','let','const','return','if','else','for','while','do','switch','case','break','continue','new','this','true','false','null','undefined','class','extends','import','export','from','async','await','try','catch','finally','throw','typeof','instanceof'],
    types: ['document','window','console','JSON','String','Number','Array','Object','Math']
  },
  cmake: {
    keywords: ['if','else','endif','foreach','endforeach','function','endfunction','macro','endmacro','set','find_package','find_path','find_library','include','message','target_link_libraries','target_include_directories','add_library','add_executable','project','cmake_minimum_required','option','list','string','REQUIRED','QUIET','STATUS','WARNING','BOOL','NAMES','HINTS'],
    types: ['CMAKE_SOURCE_DIR','ULTRALIGHT_SDK_PATH','Ultralight_FOUND','Ultralight_INCLUDE_DIR','Ultralight_LIBRARY','UltralightCore_LIBRARY','WebCore_LIBRARY','AppCore_LIBRARY','SOURCE_FILES']
  },
  bash: {
    keywords: ['cmake','cd','mkdir','cp','mv','rm','ls','echo','export','sudo','apt-get'],
    types: []
  }
};

function escapeHtml(str) {
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function highlight(code, lang) {
  if (!SYNTAX[lang]) return escapeHtml(code);

  const spec = SYNTAX[lang];
  // Token-based lexer (order-sensitive)
  const tokens = [];
  let i = 0;
  const n = code.length;

  const isIdentStart = c => /[A-Za-z_]/.test(c);
  const isIdent = c => /[A-Za-z0-9_]/.test(c);

  while (i < n) {
    const c = code[i];
    const rest = code.slice(i);

    // Line comment
    if (rest.startsWith('//') || (lang === 'lua' && rest.startsWith('--')) ||
        (lang === 'cmake' && c === '#') || (lang === 'bash' && c === '#')) {
      const end = code.indexOf('\n', i);
      const stop = end === -1 ? n : end;
      tokens.push({ type: 'c', value: code.slice(i, stop) });
      i = stop;
      continue;
    }

    // Block comment /* */
    if (rest.startsWith('/*')) {
      const end = code.indexOf('*/', i + 2);
      const stop = end === -1 ? n : end + 2;
      tokens.push({ type: 'c', value: code.slice(i, stop) });
      i = stop;
      continue;
    }

    // Preprocessor line (C++)
    if (lang === 'cpp' && c === '#' && (i === 0 || code[i-1] === '\n')) {
      const end = code.indexOf('\n', i);
      const stop = end === -1 ? n : end;
      tokens.push({ type: 'm', value: code.slice(i, stop) });
      i = stop;
      continue;
    }

    // String " ... "
    if (c === '"' || c === "'") {
      const quote = c;
      let j = i + 1;
      while (j < n && code[j] !== quote) {
        if (code[j] === '\\') j += 2;
        else j++;
      }
      tokens.push({ type: 's', value: code.slice(i, Math.min(j+1, n)) });
      i = Math.min(j+1, n);
      continue;
    }

    // Number
    if (/[0-9]/.test(c)) {
      let j = i;
      while (j < n && /[0-9.xXaAbBcCdDeEfF]/.test(code[j])) j++;
      tokens.push({ type: 'num', value: code.slice(i, j) });
      i = j;
      continue;
    }

    // Identifier
    if (isIdentStart(c)) {
      let j = i;
      while (j < n && isIdent(code[j])) j++;
      const word = code.slice(i, j);
      // Check if function call
      let k = j;
      while (k < n && code[k] === ' ') k++;
      const isFunc = code[k] === '(';

      if (spec.keywords.includes(word)) {
        tokens.push({ type: 'k', value: word });
      } else if (spec.types && spec.types.includes(word)) {
        tokens.push({ type: 't', value: word });
      } else if (isFunc) {
        tokens.push({ type: 'n', value: word });
      } else {
        tokens.push({ type: 'plain', value: word });
      }
      i = j;
      continue;
    }

    // Operators / punctuation
    if (/[{}()\[\];,.:=<>+\-*/&|!?~^%]/.test(c)) {
      tokens.push({ type: 'p', value: c });
      i++;
      continue;
    }

    // Fallback
    tokens.push({ type: 'plain', value: c });
    i++;
  }

  return tokens.map(t => {
    const v = escapeHtml(t.value);
    if (t.type === 'plain') return v;
    return `<span class="tok-${t.type}">${v}</span>`;
  }).join('');
}

// Apply highlighting to all code blocks
function initHighlighting() {
  document.querySelectorAll('pre code[data-lang]').forEach(el => {
    const lang = el.getAttribute('data-lang');
    const raw = el.textContent;
    el.innerHTML = highlight(raw, lang);
  });
}

// Copy-to-clipboard buttons
function initCopyButtons() {
  document.querySelectorAll('.copy-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const block = btn.closest('.code-block');
      const code = block.querySelector('pre code');
      if (!code) return;
      const text = code.textContent;
      navigator.clipboard.writeText(text).then(() => {
        const original = btn.innerHTML;
        btn.classList.add('copied');
        btn.innerHTML = '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg> Copiado';
        setTimeout(() => {
          btn.classList.remove('copied');
          btn.innerHTML = original;
        }, 1800);
      });
    });
  });
}

// TOC scroll-spy (right sidebar)
function initTocSpy() {
  const tocLinks = document.querySelectorAll('.toc-list a');
  if (tocLinks.length === 0) return;

  const headings = [...document.querySelectorAll('.content h2[id], .content h3[id]')];
  if (headings.length === 0) return;

  const onScroll = () => {
    const scrollY = window.scrollY + 120;
    let current = headings[0].id;
    headings.forEach(h => {
      if (h.offsetTop <= scrollY) current = h.id;
    });
    tocLinks.forEach(a => {
      a.classList.toggle('active', a.getAttribute('href') === '#' + current);
    });
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

// Animate fade-in on intersection
function initFadeIn() {
  const els = document.querySelectorAll('[data-fade]');
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('fade-in');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });
  els.forEach(el => io.observe(el));
}

// Boot
document.addEventListener('DOMContentLoaded', () => {
  initHighlighting();
  initCopyButtons();
  initTocSpy();
  initFadeIn();
});
