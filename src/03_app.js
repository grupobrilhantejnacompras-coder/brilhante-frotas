/* ============================================================
   APLICAÇÃO — autenticação, navegação e estado de filtros
   ============================================================ */

const Ico = (() => {
  const w = p => `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
  return {
    dash: w('<rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/>'),
    nova: w('<circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/>'),
    lista: w('<path d="M8 6h13M8 12h13M8 18h13M3.5 6h.01M3.5 12h.01M3.5 18h.01"/>'),
    serv: w('<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18v3h3l6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2-2 2.6-2.6z"/>'),
    veic: w('<path d="M3 16V7a1 1 0 0 1 1-1h10v10M14 10h4l3 3v3h-2"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/>'),
    subir: w('<path d="M12 16V4M7 9l5-5 5 5M4 20h16"/>'),
    mercado: w('<path d="M3 3v18h18"/><path d="m7 15 4-4 3 3 6-6"/><path d="M15 8h5v5"/>'),
    busca: w('<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>'),
    pdf: w('<path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8z"/><path d="M14 3v5h5"/><path d="M8.5 13.5h7M8.5 17h4.5"/>'),
    gota: w('<path d="M12 3s6 6.2 6 10.5A6 6 0 0 1 6 13.5C6 9.2 12 3 12 3z"/>'),
    rel: w('<path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>'),
    alerta: w('<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/>'),
    conf: w('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-2.9 1.2v.2a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-2.9-1.2l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0-1.2-2.9H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.2-2.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 2.9-1.2V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 2.9 1.2l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0 1.2 2.9H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>'),
    imp: w('<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>'),
    print: w('<path d="M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><path d="M6 14h12v8H6z"/>'),
    user: w('<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9"/><path d="M16 3.1a4 4 0 0 1 0 7.8"/>'),
    menu: w('<path d="M3 6h18M3 12h18M3 18h18"/>'),
    volta: w('<path d="M19 12H5M12 19l-7-7 7-7"/>'),
    // estados e indicadores (mesmo traço dos demais ícones)
    vazio: w('<path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.5 5.1 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.5-6.9A2 2 0 0 0 16.7 4H7.3a2 2 0 0 0-1.8 1.1z"/>'),
    ok: w('<circle cx="12" cy="12" r="9"/><path d="m8.5 12.5 2.5 2.5 4.5-5"/>'),
    erro: w('<circle cx="12" cy="12" r="9"/><path d="m9 9 6 6M15 9l-6 6"/>'),
    ordens: w('<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4h6v3H9zM9 14l2 2 4-4"/>'),
    dinheiro: w('<rect x="2.5" y="6" width="19" height="12" rx="2"/><circle cx="12" cy="12" r="2.7"/><path d="M6 9.5h.01M18 14.5h.01"/>'),
    grafico: w('<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>'),
    repetir: w('<path d="m17 2 4 4-4 4"/><path d="M3 11V9a3 3 0 0 1 3-3h15M7 22l-4-4 4-4"/><path d="M21 13v2a3 3 0 0 1-3 3H3"/>'),
    fechar: w('<path d="M18 6 6 18M6 6l12 12"/>'),
    relogio: w('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
  };
})();

const Estado = {
  usuario: null,
  pagina: 'dashboard',
  params: {},
  filtros: { periodo: 'tudo', de: '', ate: '', local: '', veiculo: '', frota: '', mecanico: '', grupo: '', status: '', busca: '' },
};

const LOGO_SVG = window.LOGO_SVG;
const VERSAO = window.APP_VERSAO || { n: '0', data: '' };

/* ---------- Autenticação ---------- */
const Auth = {
  /** Retorna null em caso de sucesso, ou a mensagem do que impediu a entrada.
   *  Confere primeiro a reserva local (o que já funciona hoje neste
   *  aparelho) e só recorre à nuvem se não reconhecer o login — caso de uma
   *  conta nova, criada em outro computador, ou de uma senha trocada em
   *  outro aparelho antes de bater aqui. Assim uma nuvem desatualizada,
   *  fora do ar, ou ainda sem a sincronização ligada nunca derruba um login
   *  que já funcionava. */
  async entrar(login, senha) {
    // Reserva local primeiro: é o que já funcionava pra quem já usa o sistema
    // neste aparelho, e continua funcionando mesmo se a nuvem estiver
    // desatualizada, fora do ar, ou a sincronização ainda não tiver sido
    // ligada no banco. Só recorre à nuvem quando o aparelho não reconhece o
    // login — caso de uma conta nova, criada em outro computador.
    const u = DB.usuarioPorLogin(login);
    if (u && String(u.senha).trim() === String(senha).trim()) {
      if (u.status !== 'Ativo') return 'Este usuário está inativo. Procure o administrador do sistema.';
      u.ultimoAcesso = Dt.today();
      DB.save();
      Auth.aplicar(u);
      try { sessionStorage.setItem('brilhante_sessao', u.id); } catch (e) { }
      return null;
    }
    if (window.Nuvem) {
      try {
        const uNuvem = await Nuvem.verificarLoginNuvem(login, senha);
        if (uNuvem) {
          if (uNuvem.status !== 'Ativo') return 'Este usuário está inativo. Procure o administrador do sistema.';
          const b = DB.get();
          const i = (b.usuarios || []).findIndex(x => x.id === uNuvem.id);
          const local = i >= 0 ? b.usuarios[i] : {};
          // Se a nuvem não trouxer permissões (ficha antiga, ainda sem essa
          // coluna preenchida do lado de lá), não deixa isso apagar o que já
          // existe neste aparelho — mantém o local, ou o padrão do perfil.
          const permissoesNuvemVazias = !Array.isArray(uNuvem.permissoes) || !uNuvem.permissoes.length;
          const mesclado = { ...local, ...uNuvem };
          if (permissoesNuvemVazias) {
            mesclado.permissoes = (Array.isArray(local.permissoes) && local.permissoes.length)
              ? local.permissoes : Perm.doPerfil(uNuvem.perfil);
          }
          if (i >= 0) b.usuarios[i] = mesclado; else (b.usuarios = b.usuarios || []).push(mesclado);
          DB.save();
          Auth.aplicar(mesclado);
          try { sessionStorage.setItem('brilhante_sessao', mesclado.id); } catch (e) { }
          return null;
        }
      } catch (e) { /* sem rede/Supabase fora do ar: já conferimos a reserva local acima */ }
    }
    return 'Usuário ou senha incorretos. Verifique e tente novamente.';
  },
  aplicar(u) {
    // u.permissoes vazio ([]) também precisa cair pro padrão do perfil — não
    // só undefined/null — senão um registro que veio de uma sincronização
    // sem essa informação preenchida trava o usuário sem acesso a nada.
    const semPermissoes = !Array.isArray(u.permissoes) || !u.permissoes.length;
    Estado.usuario = {
      id: u.id, nome: u.nome || u.usuario, usuario: u.usuario, perfil: u.perfil,
      permissoes: semPermissoes ? Perm.doPerfil(u.perfil) : u.permissoes, setor: u.setor || ''
    };
  },
  sair() {
    Estado.usuario = null;
    try { sessionStorage.removeItem('brilhante_sessao'); } catch (e) { }
    location.hash = '';
    App.render();
  },
  restaurar() {
    try {
      const id = sessionStorage.getItem('brilhante_sessao');
      const u = id && DB.usuarios().find(x => x.id === id);
      if (u && u.status === 'Ativo') { Auth.aplicar(u); return true; }
    } catch (e) { }
    return false;
  },
  /** Depois de trocar a base (importação de backup), confere se quem está logado continua existindo. */
  revalidar() {
    const at = Estado.usuario; if (!at) return;
    const u = DB.usuarios().find(x => x.id === at.id) || DB.usuarioPorLogin(at.usuario);
    if (u && u.status === 'Ativo') { Auth.aplicar(u); try { sessionStorage.setItem('brilhante_sessao', u.id); } catch (e) { } }
    else { UI.toast('Seu usuário não existe na base importada. Entre novamente.', 'warn'); Auth.sair(); }
  },
  /** Primeira página que este usuário pode abrir. */
  paginaInicial() {
    const ordem = [['dashboard', 'dashboard'], ['os.criar', 'nova-os'], ['os.ver', 'ordens'],
    ['relatorios.ver', 'relatorios'], ['veiculos.ver', 'veiculos'], ['servicos.ver', 'servicos'],
    ['frota.consulta.ver', 'frota-consulta'], ['combustivel.ver', 'combustivel'], ['mercado.ver', 'mercado'],
    ['usuarios', 'usuarios'], ['config', 'config']];
    const achou = ordem.find(([perm]) => Perm.pode(perm));
    return achou ? achou[1] : 'sem-acesso';
  }
};

/* ---------- Navegação ---------- */
const MENU = [
  { sec: 'Operação' },
  { id: 'dashboard', nome: 'Dashboard', ic: 'dash', perm: 'dashboard' },
  { id: 'nova-os', nome: 'Nova Ordem de Serviço', ic: 'nova', perm: 'os.criar' },
  { id: 'ordens', nome: 'Ordens de Serviço', ic: 'lista', perm: 'os.ver' },
  { sec: 'Cadastros' },
  { id: 'servicos', nome: 'Serviços', ic: 'serv', perm: 'servicos.ver' },
  { id: 'veiculos', nome: 'Veículos', ic: 'veic', perm: 'veiculos.ver' },
  { id: 'frota-consulta', nome: 'Consulta de frota', ic: 'busca', perm: 'frota.consulta.ver' },
  { sec: 'Gestão' },
  { id: 'executivo', nome: 'Painel executivo', ic: 'grafico', perm: 'relatorios.ver' },
  { id: 'relatorios', nome: 'Relatórios', ic: 'rel', perm: 'relatorios.ver' },
  { id: 'reincidencias', nome: 'Reincidências', ic: 'alerta', perm: 'reincidencias.ver', badge: () => Painel.totalReincidencias() },
  { sec: 'Combustíveis' },
  { id: 'combustivel', nome: 'Relatórios', ic: 'gota', perm: 'combustivel.ver' },
  { id: 'combustivel-importar', nome: 'Lançar / Importar', ic: 'subir', perm: 'combustivel.importar' },
  { sec: 'Mercado' },
  { id: 'mercado', nome: 'Market Intelligence', ic: 'mercado', perm: 'mercado.ver' },
  { sec: 'Sistema' },
  { id: 'usuarios', nome: 'Usuários', ic: 'user', perm: 'usuarios' },
  { id: 'config', nome: 'Configurações', ic: 'conf', perm: 'config' },
];

/* Permissão exigida por página (usada para bloquear rota digitada na barra de endereço). */
const PERM_PAGINA = {
  'dashboard': 'dashboard', 'nova-os': 'os.criar', 'ordens': 'os.ver',
  'servicos': 'servicos.ver', 'veiculos': 'veiculos.ver', 'veiculo': 'veiculos.ver',
  'relatorios': 'relatorios.ver', 'executivo': 'relatorios.ver', 'reincidencias': 'reincidencias.ver', 'combustivel': 'combustivel.ver', 'combustivel-importar': 'combustivel.importar',
  'mercado': 'mercado.ver', 'frota-consulta': 'frota.consulta.ver',
  'usuarios': 'usuarios', 'config': 'config', 'minha-conta': null, 'sem-acesso': null,
};

const TITULOS = {
  'dashboard': ['Visão geral', 'Dashboard da frota'],
  'nova-os': ['Registro', 'Nova ordem de serviço'],
  'ordens': ['Consulta', 'Ordens de serviço'],
  'servicos': ['Cadastro', 'Base de serviços'],
  'veiculos': ['Cadastro', 'Veículos da frota'],
  'veiculo': ['Cadastro', 'Histórico do veículo'],
  'relatorios': ['Gestão', 'Relatórios'],
  'executivo': ['Diretoria', 'Painel executivo da frota'],
  'reincidencias': ['Gestão', 'Análise de reincidências'],
  'combustivel': ['Combustíveis', 'Relatórios de combustível'],
  'combustivel-importar': ['Combustíveis', 'Lançar / importar dados de combustível'],
  'mercado': ['Mercado', 'Market Intelligence'],
  'frota-consulta': ['Cadastro', 'Consulta de frota'],
  'config': ['Sistema', 'Configurações'],
  'usuarios': ['Sistema', 'Usuários e acessos'],
  'minha-conta': ['Sistema', 'Minha conta'],
  'sem-acesso': ['Sistema', 'Acesso restrito'],
};

const App = {
  paginas: {},
  registrar(id, fn) { this.paginas[id] = fn; },

  irPara(rota) { location.hash = '#/' + rota; },

  lerRota() {
    const h = (location.hash || '').replace(/^#\/?/, '');
    const [p, ...rest] = h.split('/');
    Estado.pagina = p || 'dashboard';
    Estado.params = { id: rest.join('/') ? decodeURIComponent(rest.join('/')) : '' };
  },

  render() {
    const root = document.getElementById('root');
    if (!Estado.usuario) { root.innerHTML = this.telaLogin(); this.ligarLogin(); return; }
    this.lerRota();
    const exigida = PERM_PAGINA[Estado.pagina];
    if (exigida !== null && exigida !== undefined && !Perm.pode(exigida)) Estado.pagina = 'sem-acesso';
    const fn = this.paginas[Estado.pagina] || this.paginas[Auth.paginaInicial()] || (() => this.semAcesso());
    const [eyebrow, titulo] = TITULOS[Estado.pagina] || ['', 'Grupo Brilhante'];
    root.innerHTML = `<div id="app">
      ${this.nav()}
      <div class="main">
        <header class="topbar">
          <button class="btn ghost sm menu-toggle" id="btn-menu" aria-label="Abrir menu">${Ico.menu}</button>
          <div class="tt"><div class="eyebrow">${Fmt.esc(eyebrow)}</div><h1>${Fmt.esc(titulo)}</h1></div>
          <div class="topbar-actions" id="topbar-actions"></div>
          ${PdfA4.temBotao(Estado.pagina) ? `<button class="btn ghost sm topbar-pdf no-print" id="btn-pdf-a4" title="Gerar PDF / imprimir esta tela em folha A4">${Ico.pdf}<span>PDF A4</span></button>` : ''}
        </header>
        <main class="content" id="pagina"></main>
      </div>
    </div>`;
    const alvo = document.getElementById('pagina');
    alvo.innerHTML = fn(Estado.params) || '';
    Chart.ligarTooltips(alvo);
    this.ligarShell();
    if (App.aoRenderizar) { const f = App.aoRenderizar; App.aoRenderizar = null; f(); }
    window.scrollTo(0, 0);
  },

  nav() {
    const visiveis = [];
    MENU.forEach(m => {
      if (m.sec) { visiveis.push(m); return; }
      if (!m.perm || Perm.pode(m.perm)) visiveis.push(m);
    });
    // não deixa cabeçalho de seção sem itens embaixo
    const filtrado = visiveis.filter((m, i) => !m.sec || (visiveis[i + 1] && !visiveis[i + 1].sec));
    const itens = filtrado.map(m => {
      if (m.sec) return `<div class="nav-sec">${Fmt.esc(m.sec)}</div>`;
      const on = Estado.pagina === m.id || (m.id === 'veiculos' && Estado.pagina === 'veiculo');
      const n = m.badge ? m.badge() : 0;
      return `<button class="nav-item${on ? ' on' : ''}" data-rota="${m.id}">
        <span class="ic">${Ico[m.ic]}</span><span>${Fmt.esc(m.nome)}</span>
        ${n ? `<span class="badge-n">${n}</span>` : ''}</button>`;
    }).join('');
    const u = Estado.usuario;
    return `<nav class="nav" id="nav" aria-label="Menu principal">
      <div class="nav-brand"><span class="logo">${LOGO_SVG}</span>
        <span><span class="t1">Brilhante</span><br><span class="t2">Gestão de Frotas</span></span></div>
      <div class="nav-menu">${itens}</div>
      <div class="nav-foot">
        <button class="nav-user" id="btn-conta" title="Minha conta">
          <span class="avatar">${Fmt.esc(u.nome[0].toUpperCase())}</span>
          <span style="text-align:left"><span class="u1">${Fmt.esc(u.nome)}</span><br><span class="u2">${Fmt.esc(u.perfil)}</span></span></button>
        <button class="link-out" id="btn-sair">Sair do sistema</button>
      </div></nav>`;
  },

  ligarShell() {
    document.querySelectorAll('[data-rota]').forEach(b =>
      b.addEventListener('click', () => { App.irPara(b.dataset.rota); fecharNav(); }));
    const pdf = document.getElementById('btn-pdf-a4');
    if (pdf) pdf.addEventListener('click', () => PdfA4.gerar());
    const s = document.getElementById('btn-sair');
    if (s) s.addEventListener('click', () => Auth.sair());
    const c = document.getElementById('btn-conta');
    if (c) c.addEventListener('click', () => App.irPara('minha-conta'));
    const m = document.getElementById('btn-menu');
    if (m) m.addEventListener('click', () => {
      const nav = document.getElementById('nav');
      nav.classList.add('open');
      const sc = document.createElement('div');
      sc.className = 'nav-scrim'; sc.id = 'scrim';
      sc.addEventListener('click', fecharNav);
      document.body.appendChild(sc);
    });
    function fecharNav() {
      const nav = document.getElementById('nav'); if (nav) nav.classList.remove('open');
      const sc = document.getElementById('scrim'); if (sc) sc.remove();
    }
  },

  acoesTopo(html) { const el = document.getElementById('topbar-actions'); if (el) el.innerHTML = html; },

  semAcesso() {
    App.acoesTopo('');
    return UI.vazio('Você não tem acesso a esta área',
      'Seu perfil (' + (Estado.usuario ? Estado.usuario.perfil : '—') + ') não inclui esta permissão. ' +
      'Fale com o administrador do sistema se precisar dela.',
      '<button class="btn sm" data-rota="' + Auth.paginaInicial() + '">Ir para a minha área</button>');
  },

  telaLogin() {
    return `<div id="login"><form class="login-card" id="form-login" autocomplete="off">
      <div class="login-brand">
        <span class="logo">${LOGO_SVG}</span>
        <span class="name">Grupo Brilhante</span>
        <span class="sub">Ordens de serviço · Manutenção de frotas</span>
      </div>
      <div id="login-err"></div>
      <div class="field"><label for="u">Usuário</label>
        <input class="input" id="u" name="u" autocomplete="username" autocapitalize="none" required></div>
      <div class="field"><label for="s">Senha</label>
        <div class="senha-wrap">
          <input class="input" id="s" name="s" type="password" autocomplete="current-password" required>
          <button type="button" class="senha-olho" id="senha-olho" tabindex="-1" aria-label="Mostrar senha">Mostrar</button>
        </div></div>
      <button class="btn block" type="submit">Entrar</button>
      <div class="login-foot">Juína · Mato Grosso <span class="versao">Developed by Kamau Rocha · v${VERSAO.n} · ${VERSAO.data}</span></div>
    </form></div>`;
  },

  ligarLogin() {
    const f = document.getElementById('form-login');
    f.addEventListener('submit', async e => {
      e.preventDefault();
      const btn = f.querySelector('button[type=submit]');
      const rotuloOriginal = btn ? btn.textContent : '';
      if (btn) { btn.disabled = true; btn.textContent = 'Entrando…'; }
      let erro;
      try { erro = await Auth.entrar(f.u.value, f.s.value); }
      finally { if (btn) { btn.disabled = false; btn.textContent = rotuloOriginal; } }
      // Se enquanto esperava a resposta a tela de login já saiu do ar (outra
      // tentativa terminou primeiro e entrou), essa resposta atrasada não
      // mexe mais em nada.
      if (document.getElementById('form-login') !== f) return;
      if (!erro) {
        // Login OK → só então roda a animação de entrada; navegação/render inalterados.
        App.animarEntrada(() => {
          location.hash = '#/' + Auth.paginaInicial(); App.render();
          // Puxa as O.S. e os usuários da nuvem em segundo plano e atualiza a tela.
          if (window.Nuvem) {
            Nuvem.sincronizar().then(m => { if (m) App.render(); }).catch(() => { });
            Nuvem.sincronizarUsuarios().then(m => { if (m) App.render(); }).catch(() => { });
          }
        });
      }
      else {
        document.getElementById('login-err').innerHTML = `<div class="login-err">${Fmt.esc(erro)}</div>`;
        f.s.value = ''; f.s.focus();
      }
    });
    setTimeout(() => { const u = document.getElementById('u'); if (u) u.focus(); }, 60);
    const olho = document.getElementById('senha-olho');
    if (olho) olho.addEventListener('click', () => {
      const campo = f.s;
      const mostrando = campo.type === 'text';
      campo.type = mostrando ? 'password' : 'text';
      olho.textContent = mostrando ? 'Mostrar' : 'Ocultar';
    });
  },

  /** Cortina cinematográfica logo→sistema. Só é chamada após login válido. */
  animarEntrada(cb) {
    let reduz = false;
    try { reduz = matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { }
    if (reduz) {                                   // acessibilidade: sem movimento
      cb();
      const flash = document.createElement('div'); flash.id = 'entrada-anim';
      flash.innerHTML = `<div class="ea-stage"><span class="ea-logo">${LOGO_SVG}</span></div>`;
      document.body.appendChild(flash);
      setTimeout(() => { flash.classList.add('ea-out'); setTimeout(() => flash.remove(), 600); }, 500);
      return;
    }
    const parts = Array.from({ length: 16 }, (_, i) => {
      const a = (i / 16) * Math.PI * 2, d = 120 + (i % 3) * 34;
      const x = Math.round(Math.cos(a) * d), y = Math.round(Math.sin(a) * d);
      return `<span class="ea-part" style="--x:${x}px;--y:${y}px;animation-delay:${(0.7 + (i % 5) * 0.11).toFixed(2)}s"></span>`;
    }).join('');
    const ov = document.createElement('div');
    ov.id = 'entrada-anim';
    ov.innerHTML = `<div class="ea-stage"><span class="ea-logo">${LOGO_SVG}</span>${parts}</div>`;
    document.body.appendChild(ov);
    setTimeout(cb, 420);                            // sistema renderiza por baixo da cortina
    setTimeout(() => { ov.classList.add('ea-out'); setTimeout(() => ov.remove(), 640); }, 2680);
  },
};

window.addEventListener('hashchange', () => App.render());

/* ---------- PDF A4: botão "PDF A4" da barra superior ----------
   Telas do sistema: imprime a página atual (sem menu) com cabeçalho institucional.
   Módulos embutidos (Combustível, Mercado, Consulta de frota): imprime só o módulo.
   Também vale para Ctrl+P e para o botão "Imprimir / PDF" dos Relatórios. */
const PdfA4 = (() => {
  const RETRATO = ['relatorios', 'veiculo'];
  const SEM_BOTAO = ['nova-os', 'config', 'minha-conta', 'sem-acesso', 'combustivel-importar', 'relatorios'];
  const temBotao = pag => !SEM_BOTAO.includes(pag) && (!Modulos.LISTA[pag] || Modulos.temPdf(pag));
  function cfgPagina() {
    const pag = Estado.pagina, u = Estado.usuario;
    const [secao, titulo] = TITULOS[pag] || ['', 'Grupo Brilhante'];
    return {
      titulo, secao, logo: LOGO_SVG, usuario: u ? `${u.nome} (${u.perfil})` : '',
      orientacao: RETRATO.includes(pag) ? 'portrait' : 'landscape'
    };
  }
  function gerar() {
    if (Modulos.LISTA[Estado.pagina]) { Modulos.imprimirAberto(); return; }
    BrilhanteA4.imprimir(window, cfgPagina());
  }
  window.addEventListener('beforeprint', () => {
    if (!Estado.usuario || document.body.classList.contains('imprimindo-os') || document.getElementById('gb-a4-cab')) return;
    BrilhanteA4.preparar(document, cfgPagina());
    const fim = () => { window.removeEventListener('afterprint', fim); setTimeout(() => BrilhanteA4.limpar(document), 300); };
    window.addEventListener('afterprint', fim);
  });
  return { gerar, temBotao, cfgPagina };
})();
