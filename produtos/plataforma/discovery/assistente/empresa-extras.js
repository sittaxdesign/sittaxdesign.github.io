/* Tela da empresa (proposta A): status do certificado ao lado do nome e as visões Certificado, Certidões e Arquivo, chamadas pelo menu contextual "Da empresa". Dados fictícios. */
(function () {
  var TELA = '[data-screen="02-empresa"]';
  var ic = {
    escudo: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l8 3v6c0 5-3.4 8-8 9-4.6-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/></svg>',
    arq: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3H7a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V8z"/><path d="M14 3v5h5"/></svg>',
    pasta: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2z"/></svg>',
    baixa: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11M7 11l5 5 5-5M5 20h14"/></svg>'
  };

  var css = [
    '.cert-chip { position: relative; display: inline-flex; align-items: center; gap: var(--spacing-tiny); margin-left: var(--spacing-small); vertical-align: middle; cursor: pointer; }',
    '.cert-chip .tags { gap: 0; }',
    '.cert-chip .tags svg { width: 14px; height: 14px; flex: none; }',
    '.cert-chip .cert-txt { display: inline-block; line-height: 20px; max-width: 0; margin-left: 0; opacity: 0; overflow: hidden; white-space: nowrap; transition: max-width .3s ease, margin-left .3s ease, opacity .2s ease .05s; }',
    '.cert-chip:hover .cert-txt, .cert-chip:focus-within .cert-txt { max-width: 140px; margin-left: var(--spacing-tiny); opacity: 1; }',
    '.linha-etapas .le-emp + .cert-chip { margin-left: calc(-1 * var(--spacing-medium) + var(--spacing-tiny)); }',
    '.cert-chip .cert-tip { position: absolute; z-index: 60; left: 0; top: calc(100% + var(--spacing-tiny)); min-width: 260px; padding: var(--spacing-small) var(--spacing-default); border-radius: var(--radius-default); background: var(--typography-primary); color: var(--surface-default); font: 400 13px/1.4 var(--font-base); box-shadow: 0 10px 24px rgba(0,0,0,.25); opacity: 0; visibility: hidden; transition: opacity .15s; }',
    '.cert-chip:hover .cert-tip, .cert-chip:focus-within .cert-tip { opacity: 1; visibility: visible; }',
    '.cert-chip .cert-tip b { display: block; font-size: 14px; }',
    '.cert-chip .cert-tip a { display: inline-block; margin-top: var(--spacing-tiny); margin-right: var(--spacing-default); color: var(--surface-default); font-weight: 600; text-decoration: underline; }',
    '.emp-extra { display: flex; flex-direction: column; gap: var(--spacing-default); margin-top: var(--spacing-default); }',
    '.emp-extra[hidden] { display: none; }',
    '.ex-info .esc-bloco { padding: 0; gap: var(--spacing-small); }',
    '.ex-info .esc-bloco + .esc-bloco { margin-top: var(--spacing-default); padding-top: var(--spacing-default); border-top: var(--border-min) solid var(--border-dark); }',
    '.ex-cab { display: flex; align-items: center; justify-content: space-between; gap: var(--spacing-default); flex-wrap: wrap; }',
    '.ex-cab h2 { margin: 0; font: 600 22px/1.3 var(--font-base); }',
    '.ex-sub { color: var(--typography-secondary); font-size: 14px; }',
    '.ex-filtros { display: flex; gap: var(--spacing-tiny); flex-wrap: wrap; }',
    '.ex-mes-sel { position: relative; }', '.ex-mes-menu { left: 0; right: auto; min-width: 340px; max-height: 320px; overflow-y: auto; overflow-x: hidden; }', '.ex-mes-menu button { white-space: nowrap; gap: var(--spacing-large); }', '.ex-mes-menu button small { margin-left: auto; opacity: .75; }',
    '.ex-mes { display: flex; align-items: center; gap: var(--spacing-small); }',
    '.ex-mes-setas { display: inline-flex; gap: var(--spacing-tiny); flex: none; }',
    '.ex-mes h3 { margin: 0; min-width: 12ch; text-align: left; font: 600 18px/1.3 var(--font-base); }',
    '.ex-mes-b { width: 32px; height: 32px; }',
    '.ex-pasta-gr { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: var(--spacing-small); }',
    '.ex-pasta { text-align: left; font: inherit; color: inherit; cursor: pointer; padding: var(--spacing-default); border-radius: var(--radius-default); border: var(--border-min) solid var(--border-dark); background: var(--surface-default); display: flex; flex-direction: column; gap: var(--spacing-tiny); }',
    '.ex-pasta.on { border-color: var(--border-dark); box-shadow: 0 0 0 1px var(--border-dark); }',
    '.ex-pasta b { font-size: 15px; } .ex-pasta small { color: var(--typography-secondary); font-size: 13px; }',
    '.ex-lin { display: grid; grid-template-columns: 36px 1fr auto auto; gap: var(--spacing-small); align-items: center; padding: var(--spacing-small) 0; border-top: var(--border-min) solid var(--border-dark); }',
    '.ex-lin .ex-ico { width: 36px; height: 36px; border-radius: var(--radius-default); background: var(--surface-blank); display: flex; align-items: center; justify-content: center; color: var(--typography-secondary); }',
    '.ex-lin b { display: block; font-size: 14px; } .ex-lin small { color: var(--typography-secondary); font-size: 12px; }',
    '.ex-cnd-gr { display: grid; grid-template-columns: repeat(auto-fit, minmax(190px, 1fr)); gap: var(--spacing-small); }',
    '.ex-cnd { padding: var(--spacing-default); border-radius: var(--radius-default); border: var(--border-min) solid var(--border-dark); background: var(--surface-default); display: flex; flex-direction: column; gap: var(--spacing-small); align-items: flex-start; }',
    '.ex-cnd small { color: var(--typography-secondary); font-size: 13px; }',
    '.ex-cx-gr { display: grid; grid-template-columns: 1fr 1fr; gap: var(--spacing-default); }',
    '.ex-msg { display: grid; grid-template-columns: 10px 1fr auto; gap: var(--spacing-small); align-items: center; padding: var(--spacing-small) 0; border-top: var(--border-min) solid var(--border-dark); }',
    '.ex-msg i { width: 8px; height: 8px; border-radius: 50%; background: var(--surface-primary); display: block; } .ex-msg i.l { background: var(--border-medium); }',
    '.ex-msg b { display: block; font-size: 14px; } .ex-msg small { color: var(--typography-secondary); font-size: 12px; }',
    '.ex-dados { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: var(--spacing-default); margin: 0; }',
    '.ex-dados div { display: flex; flex-direction: column; gap: 2px; } .ex-dados dt { color: var(--typography-secondary); font-size: 13px; } .ex-dados dd { margin: 0; font-weight: 600; }',
    '.ex-acoes { display: flex; gap: var(--spacing-small); flex-wrap: wrap; }',
    '.ex-form { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: var(--spacing-default) var(--spacing-medium); margin-top: var(--spacing-default); }',
    '.ex-form[hidden] { display: none; }',
    '.ex-form .campo-de-texto .caixa select, .ex-form .campo-de-texto .caixa textarea { flex: 1; min-width: 0; border: 0; outline: 0; background: transparent; font: inherit; color: inherit; padding: 0; }',
    '.ex-form .campo-de-texto .caixa.area { height: auto; padding: var(--spacing-small); }',
    '.ex-form .campo-de-texto .caixa.ro { background: var(--surface-blank); }',
    '.ex-form .tudo { grid-column: 1 / -1; }',
    '.ex-rodape { display: flex; justify-content: flex-end; gap: var(--spacing-small); margin-top: var(--spacing-default); padding-top: var(--spacing-default); border-top: var(--border-min) solid var(--border-dark); }',
    '.ex-drop { display: flex; flex-direction: column; align-items: center; gap: var(--spacing-small); padding: var(--spacing-large) var(--spacing-default); border: var(--border-min) dashed var(--border-darker); border-radius: var(--radius-default); text-align: center; }',
    '.ex-drop.sobre { background: var(--surface-soft); border-color: var(--border-highlighted); }',
    '.ex-drop small { color: var(--typography-secondary); font-size: 13px; }',
    '.ex-sel-tit { margin: var(--spacing-default) 0 var(--spacing-tiny); font: 600 16px/1.3 var(--font-base); }',
    '.ex-vazio { padding: var(--spacing-default); border-radius: var(--radius-default); background: var(--surface-blank); color: var(--typography-secondary); font-size: 14px; text-align: center; }',
    '.ex-dlg { position: fixed; inset: 0; z-index: 400; display: flex; align-items: center; justify-content: center; padding: var(--spacing-default); background: rgba(33, 32, 35, .45); }',
    '.ex-dlg[hidden] { display: none; }',
    '.ex-dlg-cx { width: min(460px, 100%); display: flex; flex-direction: column; gap: var(--spacing-small); padding: var(--spacing-default); border-radius: var(--radius-default); background: var(--surface-default); box-shadow: var(--shadow-elevation-3); }',
    '.ex-dlg-cx h2 { margin: 0; font: 600 20px/1.3 var(--font-base); }',
    '.ex-dlg-cx p { margin: 0; color: var(--typography-secondary); font-size: 15px; }'
  ].join('\n');
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  function tela() { return document.querySelector(TELA); }
  function btn(txt, cls, attr) { return '<button type="button" class="' + cls + '" ' + (attr || '') + '>' + txt + '</button>'; }
  var P = 'button-primary size-s style-fill', S = 'button-secondary size-s style-outline';

  var ARQ = {
    'Dezembro de 2026': [['Guia ICMS 11/2026', 'Guias', '09/12/2026', 'PDF · 84 KB'], ['Recibo EFD-Reinf 11/2026', 'Recibos', '08/12/2026', 'PDF · 61 KB'], ['DCTFWeb 11/2026', 'Declarações', '08/12/2026', 'PDF · 212 KB'], ['XML das notas de saída 11/2026', 'Notas', '05/12/2026', 'ZIP · 4,8 MB'], ['Guia DIFAL 11/2026', 'Guias', '05/12/2026', 'PDF · 77 KB']],
    'Novembro de 2026': [['Guia ICMS 10/2026', 'Guias', '10/11/2026', 'PDF · 83 KB'], ['Relatório de apuração 10/2026', 'Declarações', '10/11/2026', 'PDF · 1,2 MB'], ['Recibo DCTFWeb 10/2026', 'Recibos', '09/11/2026', 'PDF · 58 KB']],
    'Outubro de 2026': [['Guia ICMS 09/2026', 'Guias', '09/10/2026', 'PDF · 82 KB'], ['Recibo EFD-Reinf 09/2026', 'Recibos', '08/10/2026', 'PDF · 60 KB']],
    'Setembro de 2026': [['Guia ICMS 08/2026', 'Guias', '09/09/2026', 'PDF · 81 KB']],
    'Agosto de 2026': [['Guia ICMS 07/2026', 'Guias', '10/08/2026', 'PDF · 80 KB']],
    'Julho de 2026': [['Guia ICMS 06/2026', 'Guias', '09/07/2026', 'PDF · 79 KB']]
  };
  /* competências anteriores de 2026 (janeiro a junho), para o seletor de mês ter histórico */
  (function () {
    var nomes = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho'], tam = ['123 KB', '82 KB', '79 KB', '81 KB', '80 KB', '84 KB'];
    for (var m = 5; m >= 0; m--) { var ref = m === 0 ? '12/2025' : ('0' + m).slice(-2) + '/2026', dia = ('0' + (8 + m)).slice(-2) + '/' + ('0' + (m + 1)).slice(-2) + '/2026'; ARQ[nomes[m] + ' de 2026'] = [['Guia ICMS ' + ref, 'Guias', dia, 'PDF · ' + tam[m]], ['Recibo EFD-Reinf ' + ref, 'Recibos', dia, 'PDF · 60 KB']]; }
  })();
  var QTD = { 'Dezembro de 2026': 5, 'Novembro de 2026': 31, 'Outubro de 2026': 29, 'Setembro de 2026': 28, 'Agosto de 2026': 30, 'Julho de 2026': 27, 'Junho de 2026': 28, 'Maio de 2026': 30, 'Abril de 2026': 27, 'Março de 2026': 31, 'Fevereiro de 2026': 26, 'Janeiro de 2026': 29 };
  var estado = { arq: 'Dezembro de 2026', filtro: 'Todos', edita: null };

  /* dados cadastrais da empresa (fictícios); a edição grava aqui e a visualização lê daqui */
  var GER = [['cnpj', 'CNPJ'], ['razao', 'Razão social'], ['fantasia', 'Nome fantasia'], ['regime', 'Regime tributário', 'sel', ['Simples Nacional', 'Lucro Presumido', 'Lucro Real']], ['tel', 'Telefone'], ['email', 'E-mail'], ['uf', 'UF'], ['mun', 'Município'], ['sit', 'Situação', 'sel', ['Ativa', 'Inativa']], ['obs', 'Observações', 'area']];
  var CRT = [['ccnpj', 'CNPJ'], ['val', 'Data de validade'], ['proc', 'Por procuração', 'sel', ['Não', 'Sim']], ['status', 'Status', 'ro'], ['socios', 'Sócios']];
  var D = null, ARQS = [], enviado = 0;
  function nomeEmp() { var le = tela() && tela().querySelector('.le-emp'); return le ? le.textContent.trim() : 'Empresa'; }
  function dados() {
    var n = nomeEmp();
    if (!D || D.__nome !== n) D = { __nome: n, cnpj: '45.678.901/0001-23', razao: n + ' Ltda', fantasia: n, regime: 'Lucro Presumido', tel: '(62) 3325-4654', email: 'contato@autopecassantos.com.br', uf: 'GO', mun: 'Goiânia', sit: 'Ativa', obs: 'Sem observações.', ccnpj: '45.678.901/0001-23', val: '14/06/2027', proc: 'Não', status: 'Válido', socios: 'Anderson Algares, Cínitia Marques' };
    return D;
  }
  function esc(x) { return String(x).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
  function viInfo() {
    var d = dados(), nome = esc(nomeEmp());
    function ed(rot, g) { return '<button type="button" class="btn-editar" data-ex-edita="' + g + '" aria-label="Editar ' + rot + '"><span class="bf-t">Editar</span><span class="icone icone-note-pencil" aria-hidden="true"></span></button>'; }
    function bloco(tit, g, campos) { return '<section class="esc-bloco"><div class="esc-cab"><h2>' + tit + '</h2>' + ed(tit.toLowerCase(), g) + '</div><dl class="esc-dados">' + campos.map(function (c) { var v = c[0] === 'status' ? '<span style="color:var(--typography-success-dark)">' + esc(d.status) + '</span>' : esc(d[c[0]]); return '<div><dt>' + c[1] + '</dt><dd>' + v + '</dd></div>'; }).join('') + '</dl></section>'; }
    return '<div class="ex-cab"><div><h2>Informações da empresa</h2><div class="ex-sub">Dados cadastrais de ' + nome + '.</div></div></div>' +
      '<div class="card-pagina ex-info">' + bloco('Informações gerais', 'gerais', GER) + bloco('Certificado', 'cert', CRT) + '</div>';
  }
  function campo(c, d) {
    var id = 'ef-' + c[0], t = c[2], caixa;
    if (t === 'sel') caixa = '<div class="caixa"><select id="' + id + '" name="' + c[0] + '">' + c[3].map(function (o) { return '<option' + (o === d[c[0]] ? ' selected' : '') + '>' + o + '</option>'; }).join('') + '</select></div>';
    else if (t === 'area') caixa = '<div class="caixa area"><textarea id="' + id + '" name="' + c[0] + '" rows="2">' + esc(d[c[0]]) + '</textarea></div>';
    else if (t === 'ro') caixa = '<div class="caixa ro"><input id="' + id + '" name="' + c[0] + '" value="' + esc(d[c[0]]) + '" readonly></div>';
    else caixa = '<div class="caixa"><input id="' + id + '" name="' + c[0] + '" value="' + esc(d[c[0]]) + '"></div>';
    return '<div class="campo-de-texto size-m' + (t === 'area' ? ' tudo' : '') + '"><label class="label" for="' + id + '">' + c[1] + '</label>' + caixa + '</div>';
  }
  function viEdita() {
    var d = dados(), g = estado.edita === 'cert' ? 'cert' : 'gerais';
    function aba(k, rot) { return '<span class="tab" role="tab" tabindex="0" data-ex-aba="' + k + '" aria-selected="' + (g === k) + '"><span>' + rot + '</span></span>'; }
    return '<div class="ex-cab"><div><h2>Editar informações da empresa</h2><div class="ex-sub">Altere os dados de ' + esc(nomeEmp()) + ' e salve.</div></div></div>' +
      '<form class="card-pagina ex-edita" novalidate><div class="tabs size-s capsula" role="tablist">' + aba('gerais', 'Informações gerais') + aba('cert', 'Certificado') + '</div>' +
      '<div class="ex-form" data-ex-painel="gerais"' + (g === 'gerais' ? '' : ' hidden') + '>' + GER.map(function (c) { return campo(c, d); }).join('') + '</div>' +
      '<div class="ex-form" data-ex-painel="cert"' + (g === 'cert' ? '' : ' hidden') + '>' + CRT.map(function (c) { return campo(c, d); }).join('') + '</div>' +
      '<div class="ex-rodape">' + btn('Cancelar', S, 'data-ex-cancela') + btn('Salvar', P, 'data-ex-salva') + '</div></form>';
  }
  function tam(b) { return b < 1024 ? b + ' B' : b < 1048576 ? Math.round(b / 1024) + ' KB' : (b / 1048576).toFixed(1).replace('.', ',') + ' MB'; }
  function viEnviar() {
    var lista = ARQS.length ? ARQS.map(function (f, i) { return '<div class="ex-lin"><div class="ex-ico">' + ic.arq + '</div><div><b>' + esc(f.name) + '</b><small>' + tam(f.size) + '</small></div><span></span>' + btn('Remover', S, 'data-ex-tira="' + i + '" aria-label="Remover ' + esc(f.name) + '"') + '</div>'; }).join('') : '<div class="ex-vazio">Nenhum arquivo selecionado.</div>';
    return '<div class="ex-cab"><div><h2>Enviar arquivos</h2><div class="ex-sub">Envie à plataforma os arquivos de ' + esc(nomeEmp()) + ', como XMLs de notas e extratos.</div></div></div>' +
      (enviado ? '<div class="messagebox-horizontal type-success"><div class="container"><p class="titulo">' + enviado + (enviado === 1 ? ' arquivo enviado' : ' arquivos enviados') + '</p><p class="descricao">A plataforma já está processando o que você enviou.</p></div></div>' : '') +
      '<div class="card-pagina"><div class="ex-drop" data-ex-drop><b>Importar arquivos</b><small>Arraste os arquivos para cá ou selecione do seu computador.</small>' + btn('Selecionar', S, 'data-ex-sel') + '<input type="file" id="ex-file" multiple hidden></div>' +
      '<h3 class="ex-sel-tit">Arquivos selecionados' + (ARQS.length ? ' (' + ARQS.length + ')' : '') + '</h3>' + lista +
      '<div class="ex-rodape">' + btn('Limpar', S, ARQS.length ? 'data-ex-limpa' : 'disabled') + btn('Enviar', P, ARQS.length ? 'data-ex-envia' : 'disabled') + '</div></div>';
  }
  /* certificado da empresa em foco: vence em breve quando a lista inicial apontou o aviso, senão válido até 2027 */
  function certDe() {
    var n = window.__certDias ? window.__certDias(nomeEmp()) : null;
    if (n == null) return { ok: true, vence: '14/06/2027', dias: 187 };
    var d = new Date(); d.setDate(d.getDate() + n);
    return { ok: false, vence: ('0' + d.getDate()).slice(-2) + '/' + ('0' + (d.getMonth() + 1)).slice(-2) + '/' + d.getFullYear(), dias: n };
  }
  function viCert() {
    var c = certDe();
    return '<div class="ex-cab"><div><h2>Certificado digital</h2><div class="ex-sub">É com ele que a plataforma busca notas, transmite declarações e consulta certidões desta empresa.</div></div></div>' +
      '<div class="card-pagina"><div class="ex-cab"><h3 style="margin:0">e-CNPJ A1</h3>' + (c.ok ? '<span class="tags type-success">Válido</span>' : '<span class="tags type-alert">Vence em ' + c.dias + ' dias</span>') + '</div>' +
      '<dl class="ex-dados" style="margin-top:var(--spacing-default)"><div><dt>Vence em</dt><dd>' + c.vence + ' (' + c.dias + ' dias)</dd></div><div><dt>Titular</dt><dd>' + esc(nomeEmp()) + '</dd></div><div><dt>Última verificação</dt><dd>Hoje, 08:12</dd></div><div><dt>Acesso às notas e declarações</dt><dd>Funcionando</dd></div></dl>' +
      '<div class="ex-acoes" style="margin-top:var(--spacing-default)">' + btn('Trocar certificado', c.ok ? P : S) + btn('Renovar', c.ok ? S : P) + btn('Avisar o cliente', S) + '</div></div>';
  }
  function viArq() {
    var meses = Object.keys(ARQ), ix = meses.indexOf(estado.arq);
    var itensMes = meses.map(function (m, k) { return '<button type="button" role="menuitemradio" data-ex-pasta="' + m + '" aria-checked="' + (m === estado.arq) + '"><span>' + m + '</span><small>' + QTD[m] + ' documentos</small></button>'; }).join('');
    var ctrl = '<div class="ex-mes" role="group" aria-label="Competência"><div class="ex-mes-sel"><button type="button" class="select-button-primary" data-ex-mes-abre aria-haspopup="menu" aria-expanded="false"><span>' + estado.arq + '</span><span class="icone icone-caret-down" aria-hidden="true"></span></button><div class="menu-ord ex-mes-menu" role="menu" aria-label="Escolher a competência">' + itensMes + '</div></div><small class="ex-sub">' + QTD[estado.arq] + ' documentos' + (ix === 0 ? ' · em andamento' : ' · concluído') + '</small></div>';
    var tipos = ['Todos', 'Guias', 'Recibos', 'Declarações', 'Notas'];
    var filtros = tipos.map(function (t) { return '<button type="button" class="cap-b" aria-pressed="' + (t === estado.filtro) + '" data-ex-filtro="' + t + '">' + t + '</button>'; }).join('');
    var linhas = (ARQ[estado.arq] || []).filter(function (f) { return estado.filtro === 'Todos' || f[1] === estado.filtro; }).map(function (f) {
      return '<div class="ex-lin"><div class="ex-ico">' + ic.arq + '</div><div><b>' + f[0] + '</b><small>' + f[1] + ' · ' + f[2] + '</small></div><small>' + f[3] + '</small>' + btn(ic.baixa, S, 'aria-label="Baixar"') + '</div>';
    }).join('') || '<p class="ex-sub">Nenhum documento deste tipo na competência.</p>';
    return '<div class="ex-cab"><div><h2>Arquivo</h2><div class="ex-sub">Tudo o que a plataforma gerou para Mercado Boa Vista Ltda, organizado por competência.</div></div>' + btn('Baixar a competência', S) + '</div>' +
      '<div class="card-pagina"><div class="ex-cab">' + ctrl + '<div class="ex-filtros capsula" role="group" aria-label="Filtrar documentos">' + filtros + '</div></div>' + linhas + '</div>';
  }
  function viCnd() {
    var cn = [['Federal', 'success', 'Negativa', 'até 28/02/2027', 'Baixar'], ['Estadual', 'success', 'Negativa', 'até 15/01/2027', 'Baixar'], ['Municipal', 'alert', 'Vence em 9 dias', 'até 18/12/2026', 'Emitir nova'], ['FGTS', 'success', 'Regular', 'até 30/12/2026', 'Baixar'], ['Trabalhista', 'error', 'Vencida', 'desde 02/12/2026', 'Emitir nova']];
    function msgs(l) { return l.map(function (m) { return '<div class="ex-msg"><i class="' + (m[3] ? 'l' : '') + '"></i><div><b>' + m[0] + '</b><small>' + m[1] + ' · ' + m[2] + '</small></div>' + btn(m[3] ? 'Abrir' : 'Dar ciência', S) + '</div>'; }).join(''); }
    return '<div class="ex-cab"><div><h2>Certidões e caixa postal</h2><div class="ex-sub">Regularidade fiscal e mensagens oficiais de Mercado Boa Vista Ltda.</div></div></div>' +
      '<div class="ex-cnd-gr">' + cn.map(function (c) { return '<div class="ex-cnd"><b>' + c[0] + '</b><span class="tags type-' + c[1] + '">' + c[2] + '</span><small>' + c[3] + '</small>' + btn(c[4], c[4] === 'Baixar' ? S : P) + '</div>'; }).join('') + '</div>' +
      '<div class="ex-cx-gr"><div class="card-pagina"><h3 style="margin:0 0 var(--spacing-tiny)">Caixa postal eletrônica · DTE</h3>' + msgs([['Intimação sobre divergência na EFD-Reinf', 'Receita Federal', 'hoje', 0], ['Comunicado de renovação cadastral', 'SEFAZ', '05/12', 1]]) + '</div>' +
      '<div class="card-pagina"><h3 style="margin:0 0 var(--spacing-tiny)">Domicílio eletrônico trabalhista · DET</h3>' + msgs([['Notificação de fiscalização', 'Ministério do Trabalho', 'ontem', 0], ['Aviso de prazo do eSocial', 'Ministério do Trabalho', '28/11', 1]]) + '</div></div>';
  }
  var VIS = { info: function () { return estado.edita ? viEdita() : viInfo(); }, enviar: viEnviar, certificado: viCert, arquivo: viArq, certidoes: viCnd };
  var atual = null;

  function painel() {
    var t = tela(); if (!t) return null;
    var p = t.querySelector('#emp-extra');
    if (!p) { p = document.createElement('div'); p.id = 'emp-extra'; p.className = 'emp-extra'; p.hidden = true; var pc = t.querySelector('.passo-corpo'); pc.parentNode.insertBefore(p, pc.nextSibling); }
    return p;
  }
  var TIT = { info: 'Informações da empresa', enviar: 'Enviar arquivos', certificado: 'Certificado digital', arquivo: 'Arquivo', certidoes: 'Certidões e caixa postal' };
  function crumb(qual) {
    var t = tela(), ol = t && t.querySelector('.le-bc ol'); if (!ol) return;
    if (ol.__orig === undefined) ol.__orig = ol.innerHTML;
    var le = t.querySelector('.le-emp'), nomeEmp = le ? le.textContent.replace(/&/g, '&amp;').replace(/</g, '&lt;') : 'Empresa';
    ol.innerHTML = qual ? '<li><a href="#01-inicio" data-goto="01-inicio">Início</a></li><li><a href="#02-empresa" data-ex-volta>' + nomeEmp + '</a></li>' + (qual === 'info' && estado.edita ? '<li><a href="#" data-ex-abre="info">' + TIT[qual] + '</a></li><li class="bc-atual" aria-current="page">Editar</li>' : '<li class="bc-atual" aria-current="page">' + TIT[qual] + '</li>') : ol.__orig;
    if (!qual) ol.__orig = undefined;
  }
  function mostra(qual) {
    var t = tela(), p = painel(); if (!t || !p) return;
    var pc = t.querySelector('.passo-corpo'), av = t.querySelector('#aviso-emp');
    if (qual !== 'info') estado.edita = null; if (qual !== 'enviar') enviado = 0;
    atual = qual; crumb(qual); if (window.__salvaEstado) window.__salvaEstado(qual || null);
    if (qual) t.setAttribute('data-extra', qual); else t.removeAttribute('data-extra');
    if (!qual) { p.hidden = true; if (pc) pc.style.display = ''; if (av) av.style.display = ''; return; }
    p.innerHTML = ''+ VIS[qual]();
    p.hidden = false; if (pc) pc.style.display = 'none'; if (av) av.style.display = 'none';
  }

  function chip() {
    ['02-empresa', '04-empresa-ajuste'].forEach(function (sid) { chipEm(document.querySelector('[data-screen="' + sid + '"]'), sid !== '02-empresa'); });
  }
  function chipEm(t, fora) {
    if (!t) return;
    var emp = t.querySelector('.le-emp'); if (!emp) return;
    var chipAtual = emp.parentNode.querySelector('.cert-chip'), cc = certDe();
    if (chipAtual) { var tx = chipAtual.querySelector('.cert-txt'), tg = chipAtual.querySelector('.tags'), tp = chipAtual.querySelector('.cert-tip b'), tv = chipAtual.querySelector('.cert-tip'); var rot = cc.ok ? 'Certificado válido' : 'Certificado vence em ' + cc.dias + ' dias'; if (tx && tx.textContent !== rot) { tx.textContent = rot; tg.className = 'tags ' + (cc.ok ? 'type-success' : 'type-alert'); tp.textContent = rot; tv.childNodes[1].textContent = 'Vence em ' + cc.vence + ' · e-CNPJ A1'; } return; }
    var c = document.createElement('span'); c.className = 'cert-chip'; c.tabIndex = 0; if (fora) c.setAttribute('data-goto', '02-empresa'); c.setAttribute('data-ex-abre', 'certificado');
    c.innerHTML = '<span class="tags type-success">' + ic.escudo + '<span class="cert-txt">Certificado válido</span></span><span class="cert-tip" role="tooltip"><b>Certificado válido</b>Vence em 14/06/2027 · e-CNPJ A1<br><a href="#" data-ex-abre="certificado">Alterar certificado</a><a href="#" data-ex-abre="certificado">Detalhes</a></span>';
    if (fora) c.querySelectorAll('[data-ex-abre]').forEach(function (x) { x.setAttribute('data-goto', '02-empresa'); });
    emp.insertAdjacentElement('afterend', c);
  }

  document.addEventListener('click', function (e) {
    var ab = e.target.closest('[data-ex-abre]');
    if (ab) { e.preventDefault(); if (ab.hasAttribute('data-goto')) manter = true; if (ab.getAttribute('data-ex-abre') === 'info') estado.edita = null; mostra(ab.getAttribute('data-ex-abre')); return; }
    var ed = e.target.closest('[data-ex-edita]');
    if (ed) { estado.edita = ed.getAttribute('data-ex-edita'); mostra('info'); window.scrollTo(0, 0); return; }
    if (e.target.closest('[data-ex-cancela]')) { estado.edita = null; mostra('info'); return; }
    if (e.target.closest('[data-ex-salva]')) {
      var f = e.target.closest('form'); if (f) { dados(); f.querySelectorAll('[name]').forEach(function (i) { D[i.name] = i.value; }); }
      estado.edita = null; mostra('info'); return;
    }
    var ba = e.target.closest('[data-ex-aba]');
    if (ba) { var fm = ba.closest('form'), k = ba.getAttribute('data-ex-aba'); fm.querySelectorAll('[data-ex-aba]').forEach(function (x) { x.setAttribute('aria-selected', x === ba ? 'true' : 'false'); }); fm.querySelectorAll('[data-ex-painel]').forEach(function (x) { x.hidden = x.getAttribute('data-ex-painel') !== k; }); return; }
    if (e.target.closest('[data-ex-sel]')) { var fi0 = document.getElementById('ex-file'); if (fi0) fi0.click(); return; }
    var tr = e.target.closest('[data-ex-tira]');
    if (tr) { ARQS.splice(+tr.getAttribute('data-ex-tira'), 1); mostra('enviar'); return; }
    if (e.target.closest('[data-ex-limpa]')) { ARQS = []; mostra('enviar'); return; }
    if (e.target.closest('[data-ex-envia]')) { var n0 = ARQS.length; ARQS = []; mostra('enviar'); enviado = n0; mostra('enviar'); return; }
    var ig = e.target.closest('[data-emp-acao="ignorar"]');
    if (ig) { e.preventDefault(); confirmaIgnorar(window.__avancarIgnorando); return; }
    var ea = e.target.closest('[data-emp-acao]');
    if (ea) { var tp = ea.getAttribute('data-emp-acao'); if (tp === 'info') estado.edita = null; mostra(VIS[tp] ? tp : null); if (ea.hasAttribute('data-goto')) manter = true; return; }
    if (e.target.closest('[data-ex-volta]')) { mostra(null); return; }
    var mb = e.target.closest('[data-ex-mes-abre]');
    if (mb) { e.preventDefault(); var mn = mb.parentNode.querySelector('.ex-mes-menu'), ab2 = mn.classList.toggle('is-aberto'); mb.setAttribute('aria-expanded', ab2); return; }
    document.querySelectorAll('.ex-mes-menu.is-aberto').forEach(function (m2) { m2.classList.remove('is-aberto'); });
    var pa = e.target.closest('[data-ex-pasta]');
    if (pa) { estado.arq = pa.getAttribute('data-ex-pasta'); mostra('arquivo'); return; }
    var fi = e.target.closest('[data-ex-filtro]');
    if (fi) { estado.filtro = fi.getAttribute('data-ex-filtro'); mostra('arquivo'); return; }
    if (atual && e.target.closest(TELA + ' #trilha')) mostra(null);
  }, true);
  function addArqs(lista) { Array.prototype.forEach.call(lista, function (f) { ARQS.push({ name: f.name, size: f.size }); }); enviado = 0; mostra('enviar'); }
  document.addEventListener('change', function (e) { if (e.target && e.target.id === 'ex-file') addArqs(e.target.files); });
  document.addEventListener('dragover', function (e) { var z = e.target.closest && e.target.closest('[data-ex-drop]'); if (z) { e.preventDefault(); z.classList.add('sobre'); } });
  document.addEventListener('dragleave', function (e) { var z = e.target.closest && e.target.closest('[data-ex-drop]'); if (z) z.classList.remove('sobre'); });
  document.addEventListener('drop', function (e) { var z = e.target.closest && e.target.closest('[data-ex-drop]'); if (z) { e.preventDefault(); addArqs(e.dataTransfer.files); } });

  /* alerta de confirmação de "Ignorar pendências e avançar" */
  function fechaDlg() { var d = document.getElementById('ex-dlg'); if (d) d.remove(); }
  var aoConfirmar = null;
  function confirmaIgnorar(cb) {
    fechaDlg(); aoConfirmar = cb || window.__ignorarEtapa;
    var et = window.__nomeEtapaAtual ? window.__nomeEtapaAtual() : 'esta etapa', n = window.__pendenciasEtapa ? window.__pendenciasEtapa() : 0, d = document.createElement('div');
    var pend = n > 0 ? 'Ainda ' + (n === 1 ? 'há <b>1 pendência</b>' : 'há <b>' + n + ' pendências</b>') + ' em <b>' + esc(et) + '</b> de ' + esc(nomeEmp()) + '.' : 'As pendências de <b>' + esc(et) + '</b> de ' + esc(nomeEmp()) + ' ficarão sem resolver.';
    d.id = 'ex-dlg'; d.className = 'ex-dlg';
    d.innerHTML = '<div class="ex-dlg-cx" role="alertdialog" aria-modal="true" aria-labelledby="ex-dlg-t"><h2 id="ex-dlg-t">Ignorar pendências e continuar?</h2><p>' + pend + ' Deseja ignorá-las e continuar assim mesmo? A etapa fica marcada em amarelo e você pode voltar a ela depois.</p><div class="ex-rodape" style="border:0;margin:0;padding:0">' + btn('Cancelar', S, 'data-ex-dlg="nao"') + btn('Ignorar e continuar', P, 'data-ex-dlg="sim"') + '</div></div>';
    document.body.appendChild(d);
    var b = d.querySelector('[data-ex-dlg="sim"]'); if (b) b.focus();
  }
  window.__confirmaIgnorar = confirmaIgnorar;
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-ex-dlg]'), d = document.getElementById('ex-dlg');
    if (b) { var sim = b.getAttribute('data-ex-dlg') === 'sim'; fechaDlg(); var cb = aoConfirmar; aoConfirmar = null; if (sim && cb) cb(); return; }
    if (d && e.target === d) fechaDlg();
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') fechaDlg(); });
  window.__mostraExtra = function (q) { if (VIS[q]) mostra(q); };
  var manter = false; // vindo de outra tela com a visão já escolhida (ex.: Ajustes › Ver informações)
  window.addEventListener('hashchange', function () { if (manter) { manter = false; return; } if (atual) mostra(null); });

  var iv = setInterval(chip, 500); setTimeout(function () { clearInterval(iv); new MutationObserver(chip).observe(document.body, { childList: true, subtree: true }); }, 20000);
  chip();
})();
