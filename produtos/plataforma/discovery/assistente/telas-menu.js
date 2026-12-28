/* [PROPOSTA] Telas do menu superior da Plataforma Sittax: Empresas, Vencimentos, Documentos e Ajuda.
   Compartilhado pelas três propostas. Roda antes do proto.js: cria as telas a partir da barra superior da própria
   proposta (mesmos rótulos), liga os itens do menu a elas e deixa Início e Ajustes nas telas que já existem. */
(function () {
  var primeira = document.querySelector('[data-screen] .navbar');
  if (!primeira) return;
  var ultima = document.querySelectorAll('[data-screen]'); ultima = ultima[ultima.length - 1];

  var lk = document.createElement('link'); lk.rel = 'stylesheet'; lk.href = '../assistente/telas-menu.css';
  document.head.appendChild(lk);

  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  function tag(t) { return '<span class="tags type-' + t[0] + '">' + esc(t[1]) + '</span>'; }

  /* ---------- dados fictícios ---------- */
  var EMP = [
    ['Mercado Boa Vista Ltda', '12.345.678/0001-90', 'Lucro Presumido', ['alert', 'Atenção'], 'Notas de saída', 'pre'],
    ['Padaria Pão Quente', '23.456.789/0001-01', 'Simples Nacional', ['success', 'Pronta para revisar'], 'Dar o ok final', 'rev'],
    ['Transportadora Rota Sul', '34.567.890/0001-12', 'Lucro Real', ['alert', 'Atenção'], 'Certificado digital', 'pre'],
    ['Auto Peças Santos', '45.678.901/0001-23', 'Lucro Presumido', ['error', 'Crítico'], 'Refazer a apuração', 'pre'],
    ['Supermercado Dois Irmãos', '56.789.012/0001-34', 'Lucro Presumido', ['neutral', 'Normal'], 'Notas de entrada', 'pre'],
    ['Clínica Vida Plena', '67.890.123/0001-45', 'Simples Nacional', ['purple', 'Automatizada'], 'Nenhum, em dia', 'aut'],
    ['Farmácia Central Saúde', '78.901.234/0001-56', 'Lucro Presumido', ['purple', 'Automatizada'], 'Nenhum, em dia', 'aut'],
    ['Escola Aprender Mais', '89.012.345/0001-67', 'Simples Nacional', ['purple', 'Automatizada'], 'Nenhum, em dia', 'aut']
  ];
  var VENC = [
    ['EFD ICMS/IPI e guias de ICMS', 'A data é a de cada estado', 38, ['info', 'Por estado']],
    ['EFD-Reinf', '15 de dezembro', 52, ['alert', '12 dias']],
    ['DCTFWeb e MIT', '31 de dezembro', 120, ['neutral', '28 dias']],
    ['EFD-Contribuições', '12 de janeiro', 41, ['neutral', '40 dias']]
  ];
  var CERT = [
    ['Transportadora Rota Sul', '12 de dezembro', ['alert', '9 dias']],
    ['Clínica Vida Plena', '17 de dezembro', ['alert', '14 dias']],
    ['Escola Aprender Mais', '18 de dezembro', ['alert', '15 dias']]
  ];
  var DOC = [
    ['Guia de ICMS', 'Padaria Pão Quente', '12/2026', 'R$ 4.210,18', ['success', 'Pronta para enviar']],
    ['Guia de DIFAL', 'Padaria Pão Quente', '12/2026', 'R$ 312,40', ['success', 'Pronta para enviar']],
    ['Guia de PIS e Cofins', 'Clínica Vida Plena', '12/2026', 'R$ 1.874,02', ['success', 'Pronta para enviar']],
    ['Guia de ICMS', 'Farmácia Central Saúde', '11/2026', 'R$ 9.640,77', ['neutral', 'Enviada ao cliente']],
    ['Guia do Simples (DAS)', 'Escola Aprender Mais', '11/2026', 'R$ 2.395,10', ['neutral', 'Enviada ao cliente']],
    ['Relatório da apuração', 'Transportadora Rota Sul', '11/2026', 'Sem valor', ['neutral', 'Enviado ao cliente']]
  ];
  var FAQ = [
    ['Como a plataforma escolhe o que fazer primeiro?', 'Ela ordena as empresas pelo que mais precisa de você: o que vence antes, o que tem aviso e o que já está pronto para revisar. A empresa do topo é a sua próxima tarefa.'],
    ['O que a plataforma faz sozinha?', 'Busca as notas, confere os impostos, apura e gera as guias das empresas em dia. Você só entra quando houver aviso ou quando o ok final for seu.'],
    ['Posso mudar a ordem dos passos?', 'Pode. A ordem do escritório fica em Ajustes e vale para todas as empresas. Para uma empresa diferente, ajuste só ela, dentro da empresa.'],
    ['Como envio uma guia ao cliente?', 'Em Documentos, abra a guia pronta e confirme o envio. Você também pode pedir ao Assistente: “envie as guias ao cliente”.'],
    ['A plataforma paga as guias?', 'Não. Ela gera a guia e envia ao cliente, mas o pagamento continua com o cliente ou com você.']
  ];

  /* ---------- peças ---------- */
  function navbar(rotulo) {
    var nb = primeira.cloneNode(true);
    nb.querySelectorAll('nav a').forEach(function (a) { a.removeAttribute('aria-current'); if (a.textContent.trim() === rotulo) a.setAttribute('aria-current', 'page'); });
    return nb.outerHTML;
  }
  function titulo(t) { return '<div class="title-bar-hub" data-component="Title-bar / Size=L"><div class="titulo-grupo"><h1>' + t + '</h1></div><div class="opcoes"><span class="button-tertiary icon-only" aria-label="Ajuda"><span class="icone icone-question-mark"></span></span></div></div>'; }
  function tela(id, rotulo, t, corpo) {
    var s = document.createElement('section');
    s.setAttribute('data-screen', id); s.setAttribute('data-title', id.slice(0, 2) + ' - ' + t); s.setAttribute('data-grupo', 'Menu superior'); s.setAttribute('data-figma', '');
    s.innerHTML = navbar(rotulo) + '<main class="pagina">' + titulo(t) + corpo + '</main><div class="rodape-pagina"><span>Sittax · Plataforma</span><span>Protótipo para validação · dados fictícios</span></div>';
    ultima.parentNode.insertBefore(s, ultima.nextSibling); ultima = s; return s;
  }
  function tabela(cols, cab, linhas) {
    var h = '<div class="mt-tab" role="table" style="--cols:' + cols + '"><div class="mt-cab" role="row">' + cab.map(function (c) { return '<span role="columnheader">' + c + '</span>'; }).join('') + '</div>';
    linhas.forEach(function (l) { h += l; });
    return h + '</div>';
  }

  /* ---------- Empresas ---------- */
  function empresas() {
    var conta = { pre: 0, rev: 0, aut: 0 }; EMP.forEach(function (e) { conta[e[5]]++; });
    var linhas = EMP.map(function (e) {
      return '<div class="mt-lin" role="row" data-sit="' + e[5] + '" data-txt="' + esc((e[0] + ' ' + e[1]).toLowerCase()) + '"><span class="mt-forte" role="cell">' + esc(e[0]) + '<small>' + e[1] + '</small></span><span role="cell">' + e[2] + '</span><span role="cell">' + tag(e[3]) + '</span><span role="cell">' + e[4] + '</span><a class="button-secondary size-s style-outline" href="#02-empresa" data-goto="02-empresa">Abrir</a></div>';
    });
    return '<h2 class="mt-h2">Situação das empresas</h2><div class="mt-stats">' +
      '<div class="card-pagina mt-stat"><span class="mt-n">120</span><span class="rot">Empresas no escritório</span></div>' +
      '<div class="card-pagina mt-stat"><span class="mt-n">14</span><span class="rot">Precisam de você</span></div>' +
      '<div class="card-pagina mt-stat"><span class="mt-n">9</span><span class="rot">Prontas para revisar</span></div>' +
      '<div class="card-pagina mt-stat"><span class="mt-n">97</span><span class="rot">Automatizadas</span></div></div>' +
      '<div class="card-pagina" data-component="Card-pagina"><div class="cab-card"><h2>Todas as empresas</h2><span class="sub ts-label">8 de 120</span></div>' +
      '<div class="mt-filtros"><div class="campo-de-texto size-s" data-component="Campo-de-texto / Size=S"><div class="caixa"><span class="icone icone-magnifying-glass"></span><input type="text" id="mt-busca" placeholder="Buscar por nome ou CNPJ" aria-label="Buscar empresa"></div></div>' +
      '<div class="tabs size-s" role="tablist" id="mt-abas"><span class="tab" role="tab" aria-selected="true" data-f=""><span>Todas</span></span><span class="tab" role="tab" aria-selected="false" data-f="pre"><span>Precisam de você</span></span><span class="tab" role="tab" aria-selected="false" data-f="rev"><span>Para revisar</span></span><span class="tab" role="tab" aria-selected="false" data-f="aut"><span>Sozinhas</span></span></div></div>' +
      tabela('2.2fr 1.3fr 1.3fr 1.5fr 112px', ['Empresa', 'Regime', 'Situação', 'Próximo passo', 'Ações'], linhas) +
      '<p class="mt-vazio" hidden>Nenhuma empresa encontrada. Tente outro nome ou limpe o filtro.</p></div>';
  }

  /* ---------- Vencimentos ---------- */
  function vencimentos() {
    var a = VENC.map(function (v) { return '<div class="mt-lin" role="row"><span class="mt-forte" role="cell">' + v[0] + '</span><span role="cell">' + v[1] + '</span><span role="cell">' + v[2] + ' empresas</span><span role="cell">' + tag(v[3]) + '</span></div>'; });
    var b = CERT.map(function (c) { return '<div class="mt-lin" role="row"><span class="mt-forte" role="cell">' + c[0] + '</span><span role="cell">' + c[1] + '</span><span role="cell">' + tag(c[2]) + '</span><a class="button-secondary size-s style-outline" href="#02-empresa" data-goto="02-empresa">Ver empresa</a></div>'; });
    return '<div class="card-pagina" data-component="Card-pagina"><div class="cab-card"><h2>Próximos vencimentos</h2><span class="sub ts-label">Obrigações do escritório</span></div>' +
      tabela('2.4fr 1.8fr 1.2fr 1fr', ['Obrigação', 'Data', 'Empresas', 'Prazo'], a) + '</div>' +
      '<div class="card-pagina" data-component="Card-pagina"><div class="cab-card"><h2>Certificados digitais</h2><span class="sub ts-label">3 vencem em 15 dias</span></div>' +
      tabela('2.4fr 1.8fr 1fr 112px', ['Empresa', 'Vence em', 'Prazo', 'Ações'], b) + '</div>';
  }

  /* ---------- Documentos ---------- */
  function documentos() {
    function lin(d) { return '<div class="mt-lin" role="row"><span class="mt-forte" role="cell">' + d[0] + '<small>' + d[1] + '</small></span><span role="cell">' + d[2] + '</span><span role="cell">' + d[3] + '</span><span role="cell">' + tag(d[4]) + '</span><button type="button" class="link mt-baixar">Baixar PDF</button></div>'; }
    var cab = ['Documento', 'Competência', 'Valor', 'Situação', 'Ações'];
    return '<div class="card-pagina" data-component="Card-pagina"><div class="cab-card"><h2>Prontos para enviar</h2><span class="sub ts-label">3 documentos</span></div>' +
      tabela('2.4fr 1.2fr 1.2fr 1.6fr 112px', cab, DOC.slice(0, 3).map(lin)) +
      '<div class="mt-rodape"><button type="button" class="button-primary size-m style-fill mt-enviar">Enviar os 3 ao cliente</button><span class="mt-ok" hidden>Documentos enviados. Os clientes recebem por e-mail.</span></div></div>' +
      '<div class="card-pagina" data-component="Card-pagina"><div class="cab-card"><h2>Já enviados</h2><span class="sub ts-label">Mês anterior</span></div>' +
      tabela('2.4fr 1.2fr 1.2fr 1.6fr 112px', cab, DOC.slice(3).map(lin)) + '</div>';
  }

  /* ---------- Ajuda ---------- */
  function ajuda() {
    var f = FAQ.map(function (q) { return '<details class="mt-faq"><summary>' + q[0] + '</summary><p>' + q[1] + '</p></details>'; }).join('');
    return '<div class="mt-ajuda"><div class="card-pagina" data-component="Card-pagina"><div class="cab-card"><h2>Perguntas frequentes</h2></div><div>' + f + '</div></div>' +
      '<div class="card-pagina" data-component="Card-pagina"><div class="cab-card"><h2>Precisa de mais ajuda?</h2></div>' +
      '<p class="mt-txt">O Assistente conhece a rotina do escritório e executa tarefas: conferir notas, apurar, gerar guias e enviar ao cliente.</p>' +
      '<div><button type="button" class="button-primary size-m style-fill mt-asst">Perguntar ao Assistente</button></div>' +
      '<p class="mt-txt">Para falar com uma pessoa, use o suporte da Sittax em dias úteis, das 8h às 18h.</p></div></div>';
  }

  /* ---------- Etapa: Certificado digital (só na proposta A, que tem a tela inicial com o menu de etapas) ---------- */
  var PEND_CERT = [
    ['Transportadora Rota Sul', '12 de dezembro', ['alert', 'Vence em 9 dias']],
    ['Clínica Vida Plena', '17 de dezembro', ['alert', 'Vence em 14 dias']],
    ['Escola Aprender Mais', '18 de dezembro', ['alert', 'Vence em 15 dias']],
    ['Mercado Boa Vista Ltda', 'Sem acesso', ['alert', 'Senha recusada']]
  ];
  function etapaCertificado() {
    var linhas = PEND_CERT.map(function (c) {
      return '<div class="mt-lin" role="row"><span class="mt-forte" role="cell">' + esc(c[0]) + '</span><span role="cell">' + tag(c[2]) + '</span><span role="cell">' + c[1] + '</span><span role="cell"><button type="button" class="link mt-avisa-um">Avisar cliente</button></span><a class="button-secondary size-s style-outline" href="#02-empresa" data-goto="02-empresa">Abrir empresa</a></div>';
    });
    return '<div class="mt-stats">' +
      '<div class="card-pagina mt-stat crit-info"><span class="mt-n">4</span><span class="rot">Empresas pendentes</span></div>' +
      '<div class="card-pagina mt-stat crit-alerta"><span class="mt-n">3</span><span class="rot">Vencem em 15 dias</span></div>' +
      '<div class="card-pagina mt-stat crit-erro"><span class="mt-n">1</span><span class="rot">Sem acesso</span></div>' +
      '<div class="card-pagina mt-stat crit-ok"><span class="mt-n">116</span><span class="rot">Com certificado em dia</span></div></div>' +
      '<div class="card-pagina" data-component="Card-pagina"><div class="cab-card"><h2>Empresas pendentes</h2><span class="nota-menu" hidden>Sem certificado válido a empresa não avança</span></div>' +
      tabela('2.2fr 1.5fr 1.4fr 1.3fr 128px', ['Empresa', 'Situação', 'Vence em', 'Aviso', 'Ações'], linhas) +
      '<div class="mt-rodape"><button type="button" class="button-primary size-m style-fill mt-avisa-todos">Avisar os 4 clientes</button><span class="mt-ok" hidden>Clientes avisados. Eles recebem o pedido por e-mail.</span></div></div>';
  }
  if (document.querySelector('[data-screen="01-inicio"] .proxima')) {
    var se = tela('12-etapa-certificado', 'Início', 'Certificado digital', etapaCertificado());
    se.setAttribute('data-title', '12 - Certificado digital'); se.setAttribute('data-grupo', 'Escritório'); se.setAttribute('data-etapa', 'Certificado digital');
    se.querySelector('.title-bar-hub').innerHTML = '<div class="titulo-grupo"><a class="button-pill-secondary icon-only" data-goto="01-inicio" href="#01-inicio" aria-label="Voltar ao início"><span class="icone icone-caret-left"></span></a><h1>Certificado digital</h1><span class="tags type-neutral">Etapa 1 de 17</span></div><div class="opcoes"><span class="button-tertiary icon-only" aria-label="Ajuda"><span class="icone icone-question-mark"></span></span></div>';
  }

  /* ---------- Etapas como navegação: cada etapa da linha do tempo abre a lista de empresas pendentes nela ---------- */
  var ACAO = {
    'Certificado digital': ['Renovar o certificado', 'Avisar o cliente'],
    'Entradas NF-e': ['Conferir notas de entrada', 'Há notas para conferir'],
    'Saídas NF-e e NFC-e': ['Conferir notas de saída', 'Há avisos nas notas'],
    'Serviços entrada NFS-e': ['Conferir serviços', 'Serviços para conferir'],
    'Serviços tomados': ['Acatar as notas', 'Notas para acatar'],
    'Serviços saídas NFS-e': ['Conferir serviços', 'Serviços para conferir'],
    'Serviços prestados': ['Encerrar competência', 'Competência aberta'],
    'Retenções NFS-e': ['Conferir retenções', 'Retenções para conferir'],
    'EFD-Reinf': ['Confirmar a EFD-Reinf', 'Pronta para enviar'],
    'DCTF Web': ['Confirmar a DCTFWeb', 'Pronta para enviar'],
    'Apuração ICMS': ['Aprovar o ICMS', 'Apuração pronta para aprovar'],
    'ICMS-ST e DIFAL': ['Conferir o ICMS-ST', 'Guias para emitir'],
    'CBS e IBS': ['Conferir CBS e IBS', 'Destaques para conferir'],
    'Parcelamentos': ['Conferir parcela', 'Parcela do mês'],
    'CND e e-CAC': ['Ver certidões', 'Certidão com pendência'],
    'Guia e envio': ['Enviar ao cliente', 'Guia pronta para enviar'],
    'Arquivo': ['Conferir arquivos', 'Documentos faltando']
  };
  var POOL = ['Mercado Boa Vista Ltda', 'Auto Peças Santos', 'Supermercado Dois Irmãos', 'Padaria Pão Quente', 'Farmácia Central Saúde', 'Transportadora Rota Sul', 'Clínica Vida Plena', 'Escola Aprender Mais', 'Posto Girassol', 'Ótica Visão Clara', 'Construtora Alicerce', 'Restaurante Sabor Caseiro'];
  function corpoEtapa(nome) {
    var n = (window.MF && window.MF.PENDENTES[nome]) || 0, a = ACAO[nome] || ['Abrir', 'Pendente'], reais = window.MF && window.MF.EMPR[nome], linhas = [];
    for (var i = 0; i < Math.min(n, 8); i++) {
      var emp = reais && reais[i] ? reais[i][0] : POOL[(i + nome.length) % POOL.length], det = reais && reais[i] ? reais[i][1] : a[1];
      var prim = i === 0;
      linhas.push('<div class="mt-lin" role="row"><span class="mt-forte" role="cell">' + esc(emp) + '</span><span role="cell">' + esc(det.charAt(0).toUpperCase() + det.slice(1)) + '</span><span role="cell">' + tag(['alert', 'Precisa de você']) + '</span><a class="' + (prim ? 'button-primary size-s style-fill' : 'button-secondary size-s style-outline') + '" href="#02-empresa" data-goto="02-empresa" data-abre-emp="' + esc(nome + '|' + emp) + '">' + esc(a[0]) + '</a></div>');
    }
    if (!n) return '<div class="card-pagina"><p class="mt-txt">Nenhuma empresa pendente nesta etapa.</p></div>';
    return '<div class="card-pagina" data-component="Card-pagina"><div class="mt-tab" role="table" style="--cols: 2fr 2fr 1.2fr 240px"><div class="mt-cab" role="row"><span role="columnheader">Empresa</span><span role="columnheader">O que precisa</span><span role="columnheader">Situação</span><span role="columnheader">Ações</span></div>' + linhas.join('') + '</div>' +
      '' + '</div>';
  }
  window.__abrirEtapa = function (nome) {
    var s = document.querySelector('[data-screen="12-etapa-certificado"]'); if (!s) return false;
    s.setAttribute('data-etapa', nome);
    s.querySelector('.pagina').innerHTML = '<div class="title-bar-hub"><div class="titulo-grupo"><a class="button-pill-secondary icon-only" data-goto="01-inicio" href="#01-inicio" aria-label="Voltar ao início"><span class="icone icone-caret-left"></span></a><h1>' + esc(nome) + '</h1></div><div class="opcoes"><span class="button-tertiary icon-only" aria-label="Ajuda"><span class="icone icone-question-mark"></span></span></div></div>' + corpoEtapa(nome);
    s.__mfHtml = ''; return true;
  };

  var rotulos = {}; primeira.querySelectorAll('nav a').forEach(function (a) { rotulos[a.textContent.trim()] = a; });
  var mapa = { 'Empresas': ['08-empresas', empresas], 'Vencimentos': ['09-vencimentos', vencimentos], 'Documentos': ['10-documentos', documentos], 'Ajuda': ['11-ajuda', ajuda] };
  var criadas = {};
  Object.keys(mapa).forEach(function (r) {
    if (!rotulos[r]) return;
    criadas[r] = mapa[r][0];
    tela(mapa[r][0], r, r, mapa[r][1]());
  });
  // liga o menu superior de todas as telas
  document.querySelectorAll('.navbar nav a').forEach(function (a) {
    var alvo = criadas[a.textContent.trim()];
    if (alvo) { a.setAttribute('href', '#' + alvo); a.setAttribute('data-goto', alvo); }
  });

  /* ---------- interações ---------- */
  function filtra(tela) {
    var q = (tela.querySelector('#mt-busca').value || '').toLowerCase().trim(), f = (tela.querySelector('#mt-abas [aria-selected="true"]') || {}).dataset;
    var vis = 0;
    tela.querySelectorAll('.mt-lin').forEach(function (l) {
      var ok = (!q || l.dataset.txt.indexOf(q) > -1) && (!f || !f.f || l.dataset.sit === f.f);
      l.hidden = !ok; if (ok) vis++;
    });
    tela.querySelector('.mt-vazio').hidden = vis > 0;
  }
  document.addEventListener('input', function (e) { if (e.target.id === 'mt-busca') filtra(e.target.closest('[data-screen]')); });
  document.addEventListener('click', function (e) {
    var ab = e.target.closest('#mt-abas .tab');
    if (ab) { ab.parentNode.querySelectorAll('.tab').forEach(function (t) { t.setAttribute('aria-selected', t === ab ? 'true' : 'false'); }); filtra(ab.closest('[data-screen]')); return; }
    var en = e.target.closest('.mt-enviar');
    if (en) { en.disabled = true; var ok = en.parentNode.querySelector('.mt-ok'); ok.hidden = false; en.parentNode.closest('.card-pagina').querySelectorAll('.mt-lin .tags').forEach(function (t) { t.className = 'tags type-neutral'; t.textContent = 'Enviada ao cliente'; }); return; }
    var u1 = e.target.closest('.mt-avisa-um');
    if (u1) { u1.outerHTML = '<span class="mt-ok">Cliente avisado</span>'; return; }
    var ut = e.target.closest('.mt-avisa-todos');
    if (ut) { ut.disabled = true; ut.parentNode.querySelector('.mt-ok').hidden = false; ut.closest('.card-pagina').querySelectorAll('.mt-avisa-um').forEach(function (b) { b.outerHTML = '<span class="mt-ok">Cliente avisado</span>'; }); return; }
    if (e.target.closest('.mt-asst')) { var fab = document.querySelector('.asst-fab'); if (fab) fab.click(); }
  });
})();
