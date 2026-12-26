// LÓGICA JAVASCRIPT (MOTORES + GRÁFICOS + KATEX)
    /* =========================================================================
     * 1. UTILITÁRIOS DE RENDERIZAÇÃO
     * ========================================================================= */
    function renderMath(target = document.body) {
      if (typeof renderMathInElement === 'function') {
        try {
          renderMathInElement(target, {
            delimiters: [
              { left: '$$', right: '$$', display: true },
              { left: '$', right: '$', display: false },
              { left: '\\[', right: '\\]', display: true },
              { left: '\\(', right: '\\)', display: false }
            ],
            throwOnError: false,
            strict: false
          });
        } catch (err) {
          console.error('Erro ao renderizar KaTeX:', err);
        }
      }
    }
 
    /* =========================================================================
     * 2. TEMA CLARO / ESCURO E MENU MOBILE
     * ========================================================================= */
    const themeToggleBtn = document.getElementById('themeToggle');
    themeToggleBtn.addEventListener('click', () => {
      const isDark = document.documentElement.classList.toggle('dark');
      try {
        localStorage.setItem('lni-theme', isDark ? 'dark' : 'light');
      } catch (_) {}
    });
 
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    const menuIconOpen = document.getElementById('menuIconOpen');
    const menuIconClose = document.getElementById('menuIconClose');
 
    function toggleMobileMenu(forceState) {
      const willOpen = typeof forceState === 'boolean' ? forceState : mobileMenu.classList.contains('hidden');
      mobileMenu.classList.toggle('hidden', !willOpen);
      menuIconOpen.classList.toggle('hidden', willOpen);
      menuIconClose.classList.toggle('hidden', !willOpen);
      mobileMenuBtn.setAttribute('aria-expanded', String(willOpen));
    }
 
    mobileMenuBtn.addEventListener('click', () => toggleMobileMenu());
    document.querySelectorAll('.mobile-link').forEach((link) => {
      link.addEventListener('click', () => toggleMobileMenu(false));
    });
 
    /* =========================================================================
     * 3. HERO PREVIEW INTERATIVO (4 ABAS)
     * ========================================================================= */
    function buildHeroPolySVG() {
      // Plota P(x) = 8x^3 - 6x - 1 em x ∈ [-1.25, 1.25], y ∈ [-5, 5]
      const w = 440, h = 195;
      const xMin = -1.25, xMax = 1.25, yMin = -5.2, yMax = 5.2;
      const sx = (x) => ((x - xMin) / (xMax - xMin)) * w;
      const sy = (y) => h - ((y - yMin) / (yMax - yMin)) * h;
 
      const f = (x) => 8 * x * x * x - 6 * x - 1;
      const df = (x) => 24 * x * x - 6;
 
      let pathF = '', pathDF = '';
      for (let i = 0; i <= 180; i++) {
        const x = xMin + (i / 180) * (xMax - xMin);
        const yf = Math.max(yMin - 2, Math.min(yMax + 2, f(x)));
        const ydf = Math.max(yMin - 2, Math.min(yMax + 2, df(x) * 0.45)); // escala suave p/ preview
        pathF += (i === 0 ? 'M' : 'L') + `${sx(x).toFixed(1)},${sy(yf).toFixed(1)} `;
        pathDF += (i === 0 ? 'M' : 'L') + `${sx(x).toFixed(1)},${sy(ydf).toFixed(1)} `;
      }
 
      // Raízes reais de 8x^3 - 6x - 1 = 0: cos(20°), cos(100°), cos(140°)
      const roots = [Math.cos(20 * Math.PI / 180), Math.cos(100 * Math.PI / 180), Math.cos(140 * Math.PI / 180)];
      const rootDots = roots.map((r) => `
        <circle cx="${sx(r).toFixed(1)}" cy="${sy(0).toFixed(1)}" r="4.5" fill="#10b981" stroke="#0b1120" stroke-width="1.5" />
      `).join('');
 
      return `
        <svg viewBox="0 0 ${w} ${h}" class="w-full h-auto rounded-xl bg-[#0b1120] border border-slate-800">
          <!-- Grade -->
          ${[-1, -0.5, 0.5, 1].map(gx => `<line x1="${sx(gx)}" y1="0" x2="${sx(gx)}" y2="${h}" stroke="#1e293b" stroke-width="1"/>`).join('')}
          ${[-4, -2, 2, 4].map(gy => `<line x1="0" y1="${sy(gy)}" x2="${w}" y2="${sy(gy)}" stroke="#1e293b" stroke-width="1"/>`).join('')}
          <!-- Eixos -->
          <line x1="0" y1="${sy(0)}" x2="${w}" y2="${sy(0)}" stroke="#475569" stroke-width="1.2"/>
          <line x1="${sx(0)}" y1="0" x2="${sx(0)}" y2="${h}" stroke="#475569" stroke-width="1.2"/>
          <!-- Curvas -->
          <path d="${pathDF}" fill="none" stroke="#34d399" stroke-width="1.5" stroke-dasharray="4 4" opacity="0.75"/>
          <path d="${pathF}" fill="none" stroke="#38bdf8" stroke-width="2.4"/>
          ${rootDots}
          <text x="${w - 10}" y="18" text-anchor="end" fill="#38bdf8" font-family="JetBrains Mono, monospace" font-size="10.5">P(x) = 8x³ − 6x − 1</text>
          <text x="${w - 10}" y="33" text-anchor="end" fill="#34d399" font-family="JetBrains Mono, monospace" font-size="10">3 raízes reais irracionais</text>
        </svg>
      `;
    }
 
    function getHeroTabs() {
      return {
        tfa: {
          accent: 'border-blue-600 text-blue-600 dark:text-blue-400 bg-white dark:bg-slate-900',
          html: `
            <div class="space-y-3.5">
              <div class="flex items-center justify-between gap-2">
                <span class="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">${t('heroTab.tfa.kicker')}</span>
                <span class="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-700 dark:bg-rose-950/70 dark:text-rose-300">$\\sqrt{2} \\in \\mathbb{R} \\setminus \\mathbb{Q}$</span>
              </div>
              <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                ${t('heroTab.tfa.p1')}
              </p>
              <div class="rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 p-3 text-sm math-scroll">
                $$2 \\cdot b^2 = a^2$$
              </div>
              <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                ${t('heroTab.tfa.p2')}
              </p>
            </div>
            <div class="pt-4 mt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
              <span class="text-slate-500 dark:text-slate-400">${t('heroTab.tfa.footnote')}</span>
              <a href="https://kacheetado.github.io/Laborat-rio-de-N-meros-Irracionais/?tab=tfa" target="_blank" rel="noopener noreferrer" class="font-semibold text-blue-600 dark:text-blue-400 hover:underline">${t('heroTab.tfa.cta')}</a>
            </div>
          `
        },
        poly: {
          accent: 'border-emerald-600 text-emerald-600 dark:text-emerald-400 bg-white dark:bg-slate-900',
          html: `
            <div class="space-y-3">
              <div class="flex items-center justify-between gap-2">
                <span class="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">${t('heroTab.poly.kicker')}</span>
                <span class="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-300">${t('heroTab.poly.badge')}</span>
              </div>
              ${buildHeroPolySVG()}
              <p class="text-xs text-slate-600 dark:text-slate-300">
                ${t('heroTab.poly.p1')}
              </p>
            </div>
            <div class="pt-3 mt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
              <span class="text-slate-500 dark:text-slate-400">${t('heroTab.poly.footnote')}</span>
              <a href="https://kacheetado.github.io/Laborat-rio-de-N-meros-Irracionais/?tab=solver" target="_blank" rel="noopener noreferrer" class="font-semibold text-emerald-600 dark:text-emerald-400 hover:underline">${t('heroTab.poly.cta')}</a>
            </div>
          `
        },
        trig: {
          accent: 'border-indigo-600 text-indigo-600 dark:text-indigo-400 bg-white dark:bg-slate-900',
          html: `
            <div class="space-y-3.5">
              <div class="flex items-center justify-between gap-2">
                <span class="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">${t('heroTab.trig.kicker')}</span>
                <span class="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-indigo-100 text-indigo-700 dark:bg-indigo-950/70 dark:text-indigo-300">$\\cos(20^\\circ) \\notin \\mathbb{Q}$</span>
              </div>
              <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                ${t('heroTab.trig.p1')}
              </p>
              <div class="rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 p-3 text-sm math-scroll">
                $$4x^3 - 3x = \\frac{1}{2} \\iff 8x^3 - 6x - 1 = 0$$
              </div>
              <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                ${t('heroTab.trig.p2')}
              </p>
            </div>
            <div class="pt-4 mt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
              <span class="text-slate-500 dark:text-slate-400">${t('heroTab.trig.footnote')}</span>
              <a href="https://kacheetado.github.io/Laborat-rio-de-N-meros-Irracionais/?tab=trig" target="_blank" rel="noopener noreferrer" class="font-semibold text-indigo-600 dark:text-indigo-400 hover:underline">${t('heroTab.trig.cta')}</a>
            </div>
          `
        },
        log: {
          accent: 'border-amber-600 text-amber-600 dark:text-amber-400 bg-white dark:bg-slate-900',
          html: `
            <div class="space-y-3.5">
              <div class="flex items-center justify-between gap-2">
                <span class="text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">${t('heroTab.log.kicker')}</span>
                <span class="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-700 dark:bg-amber-950/70 dark:text-amber-300">$\\log_{10}(2) \\notin \\mathbb{Q}$</span>
              </div>
              <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                ${t('heroTab.log.p1')}
              </p>
              <div class="rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 p-3 text-sm math-scroll">
                $$10^p = 2^q \\implies 2^p \\cdot 5^p = 2^q$$
              </div>
              <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                ${t('heroTab.log.p2')}
              </p>
            </div>
            <div class="pt-4 mt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
              <span class="text-slate-500 dark:text-slate-400">${t('heroTab.log.footnote')}</span>
              <a href="https://kacheetado.github.io/Laborat-rio-de-N-meros-Irracionais/?tab=log" target="_blank" rel="noopener noreferrer" class="font-semibold text-amber-600 dark:text-amber-400 hover:underline">${t('heroTab.log.cta')}</a>
            </div>
          `
        }
      };
    }
 
    let currentHeroTab = 'tfa';
 
    function selectHeroTab(key) {
      currentHeroTab = key;
      const container = document.getElementById('heroPreviewContent');
      const HERO_TABS = getHeroTabs();
      document.querySelectorAll('.hero-tab-btn').forEach((btn) => {
        const isActive = btn.dataset.heroTab === key;
        btn.className = 'hero-tab-btn py-2.5 px-2 text-center border-b-2 transition-colors ' + (
          isActive
            ? HERO_TABS[key].accent
            : 'border-transparent text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
        );
      });
      container.innerHTML = HERO_TABS[key].html;
      renderMath(container);
    }
 
    document.querySelectorAll('.hero-tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => selectHeroTab(btn.dataset.heroTab));
    });
 
    /* =========================================================================
     * 4. NAVEGAÇÃO ENTRE MÓDULOS (ÂNCORA NA PRÉVIA)
     * ========================================================================= */
    function openModule(tabKey) {
      selectHeroTab(tabKey);
      const ws = document.getElementById('workspace');
      if (ws) {
        ws.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
 
    /* =========================================================================
     * 9. INICIALIZAÇÃO APÓS CARREGAMENTO COMPLETO (INCLUINDO KATEX)
     * ========================================================================= */
    window.addEventListener('load', () => {
      applyTranslations();
    });