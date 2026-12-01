/* ============================================================
   MÓDULOS EMBUTIDOS — Combustíveis, Market Intelligence e Consulta de frota
   Cada módulo é uma página própria (pasta no site) que abre dentro do sistema
   numa moldura (iframe), com o mesmo login e o mesmo menu.
   Não leem nem gravam ordens de serviço, veículos, relatórios ou dados da OS.
   Cada um tem a própria permissão: combustivel.ver, mercado.ver, frota.consulta.ver.
   ============================================================ */
const Modulos = (() => {
  const LISTA = {
    'combustivel': { caminho: 'combustivel/index.html', titulo: 'Relatórios de combustível', secao: 'Combustíveis', iframeId: 'comb-iframe' },
    'combustivel-importar': { caminho: 'combustivel/index.html', hash: '#importacao', titulo: 'Lançar / importar combustível', secao: 'Combustíveis', iframeId: 'comb-iframe', semPdf: true },
    // painel de TV (escuro, ocupa a tela inteira): se reorganiza sozinho no tamanho da folha; mantém o fundo original
    'mercado': { caminho: 'mercado/index.html', titulo: 'Market Intelligence', secao: 'Mercado', iframeId: 'mod-iframe', a4: { ajustar: false, expandir: false, fundo: 'manter' } },
    'frota-consulta': { caminho: 'frota-consulta/index.html', titulo: 'Consulta de frota', secao: 'Frota', iframeId: 'mod-iframe' },
  };

  function moldura(id) {
    const m = LISTA[id];
    App.acoesTopo('');
    const publicado = /^https?:$/.test(location.protocol);
    if (!publicado) {
      return UI.vazio('Disponível no site publicado',
        `${m.titulo} abre dentro do site brilhante.vercel.app. Neste arquivo aberto no computador, entre pelo endereço do site para ver.`);
    }
    return `<div class="comb-frame"><iframe id="${m.iframeId}" class="mod-iframe" data-modulo="${id}" title="${Fmt.esc(m.titulo)} — Grupo Brilhante" src="${m.caminho}${m.hash || ''}" referrerpolicy="same-origin"></iframe></div>`;
  }

  /** Imprime o módulo aberto (só o conteúdo dele, sem o menu do sistema) em A4. */
  function imprimirAberto() {
    const fr = document.querySelector('.mod-iframe');
    if (!fr) return false;
    const m = LISTA[fr.dataset.modulo] || {};
    let win;
    try { win = fr.contentWindow; void win.document.body; } catch (e) { win = null; }
    if (!win || !win.document || !win.document.body) { UI.toast('Aguarde o módulo terminar de carregar e tente de novo.', 'warn'); return true; }
    const u = Estado.usuario;
    BrilhanteA4.imprimir(win, {
      ...Object.assign({ titulo: m.titulo, secao: m.secao, orientacao: 'landscape', ajustar: true, expandir: true }, m.a4 || {}),
      logo: LOGO_SVG, usuario: u ? `${u.nome} (${u.perfil})` : ''
    });
    return true;
  }

  /* Entrega ao painel de combustível QUEM está logado (só nome/usuário/perfil — nunca senha). O painel usa isto
     apenas para mostrar ou ocultar os botões; a gravação pede a senha de novo e o banco confere perfil e senha. */
  function enviarSessao(alvo) {
    const u = Estado.usuario;
    try {
      alvo.postMessage({ tipo: 'brilhante:sessao', usuario: u ? u.usuario : '', nome: u ? u.nome : '', perfil: u ? u.perfil : '' }, location.origin);
    } catch (e) { }
  }
  window.addEventListener('message', ev => {
    if (ev.origin !== location.origin || !ev.data || ev.data.tipo !== 'brilhante:pedir-sessao') return;
    const fr = document.getElementById('comb-iframe');
    if (fr && ev.source === fr.contentWindow) enviarSessao(ev.source);
  });
  document.addEventListener('load', ev => {
    const el = ev.target;
    if (el && el.id === 'comb-iframe' && el.contentWindow) enviarSessao(el.contentWindow);
  }, true);

  const temPdf = id => !!LISTA[id] && !LISTA[id].semPdf;
  return { LISTA, moldura, imprimirAberto, temPdf };
})();

/* Nome antigo, mantido para quem já chama Combustivel.relatorios / Combustivel.importar. */
const Combustivel = {
  relatorios: () => Modulos.moldura('combustivel'),
  importar: () => Modulos.moldura('combustivel-importar'),
};
