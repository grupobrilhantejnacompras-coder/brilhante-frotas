/* ============================================================
   PDF A4 — padrão de impressão do Grupo Brilhante
   Um só kit para TODAS as telas: sistema de OS e módulos embutidos
   (Combustível, Market Intelligence, Consulta de frota).
   - folha A4 (retrato ou paisagem, conforme a tela);
   - cabeçalho institucional: logo, título, data/hora e quem gerou;
   - rodapé com "Página X de Y";
   - cores preservadas na impressão;
   - painéis largos são reduzidos para caber na largura da folha.
   O PDF sai pela janela de impressão do navegador: Destino → "Salvar como PDF".
   Este arquivo também é embutido nas páginas dos módulos (build.py), por isso
   não depende de nada do sistema (App, UI, Estado...).
   ============================================================ */
const BrilhanteA4 = (() => {
  // Largura útil da folha A4 em px CSS (96 px/pol) descontando 10 mm de margem de cada lado.
  const UTIL = { landscape: 1047, portrait: 718 };
  // Altura útil (10 mm em cima, 13 mm embaixo) menos o espaço do cabeçalho institucional.
  const ALTURA = { landscape: 707 - 78, portrait: 1035 - 78 };
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const cssStr = s => String(s == null ? '' : s).replace(/["\\\n\r]/g, ' ');
  const agora = () => {
    const d = new Date(), p = n => String(n).padStart(2, '0');
    return `${p(d.getDate())}/${p(d.getMonth() + 1)}/${d.getFullYear()} ${p(d.getHours())}:${p(d.getMinutes())}`;
  };

  function limpar(doc) {
    ['gb-a4-style', 'gb-a4-cab'].forEach(id => { const e = doc.getElementById(id); if (e) e.remove(); });
  }

  /** Deixa o documento pronto para sair em A4. Não altera nada na tela (só vale na impressão). */
  function preparar(doc, cfg) {
    cfg = cfg || {};
    limpar(doc);
    const ori = cfg.orientacao === 'portrait' ? 'portrait' : 'landscape';
    const titulo = cfg.titulo || doc.title || 'Grupo Brilhante';
    const logo = cfg.logo || (doc.defaultView && doc.defaultView.LOGO_SVG) || '';
    // Redução proporcional: telas montadas por script (gráficos, painéis React) não se
    // reorganizam sozinhas na hora da impressão; encolher mantém tudo inteiro na folha.
    let zoom = 1;
    if (cfg.ajustar) {
      const larg = Math.max(doc.documentElement.scrollWidth, doc.body ? doc.body.scrollWidth : 0);
      let z = larg > UTIL[ori] ? UTIL[ori] / larg : 1;
      // painel de TV (cabe numa tela só): reduz também pela altura, para sair numa folha só
      if (cfg.umaPagina) {
        const alt = Math.max(doc.documentElement.scrollHeight, doc.body ? doc.body.scrollHeight : 0);
        if (alt * z > ALTURA[ori]) z = ALTURA[ori] / alt;
      }
      if (z < 1) zoom = Math.max(0.4, Math.floor(z * 1000) / 1000);
    }
    const st = doc.createElement('style');
    st.id = 'gb-a4-style';
    st.textContent = `
@page{size:A4 ${ori};margin:10mm 10mm 13mm 10mm;
  @bottom-left{content:"Grupo Brilhante · ${cssStr(titulo)}";font:500 7.5pt Montserrat,Arial,sans-serif;color:#6B7280}
  @bottom-right{content:"Página " counter(page) " de " counter(pages);font:500 7.5pt Montserrat,Arial,sans-serif;color:#6B7280}}
#gb-a4-cab{display:none}
@media print{
  html{-webkit-print-color-adjust:exact;print-color-adjust:exact}
  ${cfg.fundo === 'manter' ? '' : 'html,body{background:#fff !important}'}
  body{display:block !important;min-width:0 !important}
  ${zoom < 1 ? `body{zoom:${zoom}}` : ''}
  ${cfg.expandir ? `html,body,#root,#app,main{height:auto !important;min-height:0 !important;max-height:none !important;overflow:visible !important}
  .h-screen,.min-h-screen,.overflow-hidden,.overflow-auto,.overflow-y-auto,.overflow-y-scroll{height:auto !important;min-height:0 !important;max-height:none !important;overflow:visible !important}
  .sticky,.fixed{position:static !important}` : ''}
  #gb-a4-cab{display:flex !important;align-items:center;gap:12px;${zoom < 1 ? `zoom:${(1 / zoom).toFixed(4)};` : ''}
    margin:0 0 5mm;padding:0 0 3mm;border-bottom:2px solid #3D459F;background:#fff;font-family:Montserrat,Arial,sans-serif;color:#1F2557;
    break-inside:avoid;page-break-inside:avoid;break-after:avoid}
  #gb-a4-cab .gb-logo{width:40px;height:40px;border-radius:9px;background:#292F73;display:flex;align-items:center;justify-content:center;flex:none}
  #gb-a4-cab .gb-logo svg{width:28px;height:28px;color:#fff;fill:currentColor}
  #gb-a4-cab .gb-t{flex:1;min-width:0}
  #gb-a4-cab .gb-t1{font-size:8pt;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#3D459F}
  #gb-a4-cab .gb-t2{font-size:14pt;font-weight:700;line-height:1.2;color:#1F2557}
  #gb-a4-cab .gb-m{text-align:right;font-size:7.5pt;line-height:1.5;color:#4B5563}
  #gb-a4-cab .gb-m b{color:#1F2557}
}`;
    (doc.head || doc.documentElement).appendChild(st);
    const cab = doc.createElement('div');
    cab.id = 'gb-a4-cab';
    cab.setAttribute('aria-hidden', 'true');
    cab.innerHTML = `${logo ? `<div class="gb-logo">${logo}</div>` : ''}
      <div class="gb-t"><div class="gb-t1">Grupo Brilhante${cfg.secao ? ' · ' + esc(cfg.secao) : ''}</div><div class="gb-t2">${esc(titulo)}</div></div>
      <div class="gb-m">Gerado em <b>${agora()}</b>${cfg.usuario ? `<br>por <b>${esc(cfg.usuario)}</b>` : ''}<br>Juína · Mato Grosso</div>`;
    if (doc.body) doc.body.insertBefore(cab, doc.body.firstChild);
    return { orientacao: ori, zoom };
  }

  /** Prepara e abre a impressão de uma janela (a própria ou a de um módulo embutido). */
  function imprimir(win, cfg) {
    const doc = win.document;
    preparar(doc, cfg);
    const fim = () => { win.removeEventListener('afterprint', fim); setTimeout(() => limpar(doc), 300); };
    win.addEventListener('afterprint', fim);
    setTimeout(() => { try { win.focus(); } catch (e) { } win.print(); }, 80);
  }

  /** Para páginas abertas sozinhas (ex.: /mercado/ na TV): Ctrl+P já sai em A4 com cabeçalho.
      Se quem chamou a impressão já preparou a folha (o sistema), não refaz. */
  function automatico(cfg) {
    window.addEventListener('beforeprint', () => {
      if (document.getElementById('gb-a4-cab')) return;
      preparar(document, cfg);
      const fim = () => { window.removeEventListener('afterprint', fim); setTimeout(() => limpar(document), 300); };
      window.addEventListener('afterprint', fim);
    });
  }

  return { preparar, imprimir, limpar, automatico, UTIL };
})();
if (typeof window !== 'undefined') window.BrilhanteA4 = BrilhanteA4;
