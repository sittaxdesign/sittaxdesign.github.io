/* [PROPOSTA] Estrutura nova da tela (body.lay2): sem barra superior.
   - Menu principal em faixa lateral só com ícones; ao passar o mouse abre semitransparente sobre a tela.
   - Linha do tempo das etapas no topo da página, sempre com a etapa atual à esquerda (como um título pequeno).
   - O menu contextual fica à direita (menu-lateral.js) e lista as outras empresas com pendência na etapa. */
(function () {
  if (!document.body.classList.contains('lay2')) return;

  var P = {
    home: 'M4 11l8-7 8 7v9h-5v-6H9v6H4z',
    building: 'M4 21V6l8-3 8 3v15M2 21h20M9 10h2M13 10h2M9 14h2M13 14h2M10.5 21v-3h3v3',
    cal: 'M4.5 6.5h15v13h-15zM4.5 10.5h15M8.5 4v4M15.5 4v4',
    receipt: 'M5.5 3.5h13V21l-2.6-1.8-2.2 1.8-2.2-1.8-2.2 1.8-2.2-1.8-1.6 1.2zM9 8.5h6M9 12.5h6',
    sliders: 'M4 7h9M17 7h3M4 17h3M11 17h9M15 5v4M9 15v4',
    help: 'M12 21a9 9 0 100-18 9 9 0 000 18zM9.6 9.4a2.5 2.5 0 114.3 1.7c-.8.8-1.9 1.2-1.9 2.4M12 17h.01'
  };
  var ICONE = { 'Início': 'home', 'Empresas': 'building', 'Vencimentos': 'cal', 'Documentos': 'receipt', 'Ajustes': 'sliders', 'Ajuda': 'help' };
  function svg(n) {
    return '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + P[n] + '"/></svg>';
  }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }

  /* ---------- faixa lateral ---------- */
  function faixa(tela) {
    var nb = tela.querySelector('.navbar'); if (!nb) return;
    var rail = tela.querySelector(':scope > .rail');
    var links = nb.querySelectorAll('nav a');
    var sig = [].map.call(links, function (a) { return a.textContent.trim() + '|' + (a.getAttribute('data-goto') || '') + '|' + (a.getAttribute('aria-current') || ''); }).join(';');
    if (rail && rail.__sig === sig) return;
    if (!rail) { rail = document.createElement('aside'); rail.className = 'rail'; rail.setAttribute('aria-label', 'Menu principal'); tela.insertBefore(rail, tela.firstChild); }
    rail.__sig = sig;
    var logo = nb.querySelector('.marca'), av = nb.querySelector('.avatar'), esc0 = nb.querySelector('.dir > span:first-child');
    var h = '<nav class="rail-painel"><div class="rail-topo">' + (logo ? logo.outerHTML : '') + '</div>';
    links.forEach(function (a) {
      var r = a.textContent.trim(), alvo = a.getAttribute('data-goto') || (r === 'Início' ? '01-inicio' : ''), on = a.getAttribute('aria-current') === 'page';
      h += '<a class="rail-it' + (on ? ' on' : '') + '" href="#' + alvo + '"' + (alvo ? ' data-goto="' + alvo + '"' : '') + (on ? ' aria-current="page"' : '') + ' title="' + esc(r) + '">' + svg(ICONE[r] || 'home') + '<span class="rail-rot">' + esc(r) + '</span></a>';
    });
    h += '<div class="rail-user"><span class="avatar" aria-hidden="true">' + (av ? esc(av.textContent) : 'FM') + '</span><span class="rail-rot">' + (esc0 ? esc(esc0.textContent) : '') + '</span></div></nav>';
    rail.innerHTML = h;
  }

  /* ---------- linha do tempo das etapas ---------- */
  var CURTO = { 'Entradas NF-e': 'Entradas NF\u2011e', 'Saídas NF-e e NFC-e': 'Saídas NF\u2011e e NFC\u2011e', 'Serviços entrada NFS-e': 'Serviços entrada NFS\u2011e', 'Serviços saídas NFS-e': 'Serviços saídas NFS\u2011e', 'Retenções NFS-e': 'Retenções NFS\u2011e', 'EFD-Reinf': 'EFD\u2011Reinf', 'ICMS-ST e DIFAL': 'ICMS\u2011ST e DIFAL', 'Parcelamentos': 'Parcela\u00admentos', 'CND e e-CAC': 'CND e e\u2011CAC' };
  function trilha(tela) {
    var pg = tela.querySelector('.pagina'); if (!pg || !window.MF) return;
    var sid = tela.getAttribute('data-screen'), et = sid === '01-inicio' ? '' : (sid === '12-etapa-certificado' ? (function (x) { return x && x !== 'Certificado digital' ? x : ''; })(tela.getAttribute('data-etapa')) : window.MF.etapaDaTela(tela)); /* o certificado não é etapa: a tela 12 fica fora do roteiro */ // as etapas existem por empresa: o Início (visão de todas as empresas) não mostra etapas nem navegação entre elas
    var tb = tela.querySelector('.title-bar-hub'), h1 = tb ? tb.querySelector('h1') : null;
    var voltar = tb ? tb.querySelector('.button-pill-secondary') : null;
    var ajuda = tb ? tb.querySelector('.button-tertiary.icon-only') : null;
    var nome = h1 ? h1.textContent.trim() : '';
    var h1e = document.querySelector('[data-screen="02-empresa"] .title-bar-hub h1'), empNome = h1e ? h1e.textContent.trim() : '';
    var ign = function (n) { return sid === '02-empresa' && window.__etapaIgnorada && window.__etapaIgnorada(n); };
    var chave = [sid, et, nome, sid === '04-empresa-ajuste' ? empNome : '', Object.keys((window.MF && window.MF.PENDENTES) || {}).filter(ign).join(',')].join('|');
    var linha = pg.querySelector(':scope > .linha-etapas');
    var olHtml = '', ol = false;
    if (linha && linha.__chave === chave) {
      dir(linha, tela);
      // mantém o bloco das etapas logo abaixo das mensagens de topo e antes da página
      var nv = tela.querySelector('.faixa-etapas');
      if (nv && (nv.parentNode !== pg || nv.previousElementSibling !== linha)) pg.insertBefore(nv, linha.nextSibling);
      return;
    }
    if (!linha) { linha = document.createElement('div'); linha.className = 'linha-etapas'; linha.setAttribute('data-component', '[PROPOSTA] Linha-do-tempo-etapas'); pg.insertBefore(linha, pg.firstChild); }
    linha.__chave = chave;
    var h = '', vb = ''; tela.__voltar = '';
    if (sid === '01-inicio') {
      vb = ''; // sem etapas no Início: a barra inferior fica só com logo, ajustes e usuário
    } else if (voltar && (sid === '02-empresa' || sid === '12-etapa-certificado') && et) {
      // etapa anterior / próxima etapa; desabilitadas quando não há
      var todasEt = Object.keys(window.MF.PENDENTES), ix = et === '*' ? -1 : todasEt.indexOf(et);
      var ant = ix > 0 ? todasEt[ix - 1] : null, prox = ix + 1 < todasEt.length ? todasEt[ix + 1] : null;
      var nAnt = et === '*' ? 'Etapa anterior' : (ant ? (CURTO[ant] || ant) : 'Empresa'), nProx = prox ? (CURTO[prox] || prox) : 'Próxima etapa';
      var iAnt = '<span class="icone icone-caret-left" aria-hidden="true"></span><span class="rv-t">' + esc(nAnt) + '</span>', iProx = '<span class="rv-t">' + esc(nProx) + '</span><span class="icone icone-caret-right" aria-hidden="true"></span>';
      var bAnt = et === '*' ? '<span class="rodape-voltar bt-ant" role="link" aria-disabled="true">' + iAnt + '</span>'
        : ant ? '<a class="rodape-voltar bt-ant" href="#12-etapa-certificado" data-etapa-ir="' + esc(ant) + '" title="Voltar para ' + esc(ant) + '">' + iAnt + '</a>'
        : '<a class="rodape-voltar bt-ant" href="#01-inicio" data-goto="01-inicio" title="Voltar para a escolha da empresa">' + iAnt + '</a>';
      var bProx = prox ? '<a class="rodape-voltar bt-prox" href="#12-etapa-certificado" data-etapa-ir="' + esc(prox) + '" title="Ir para ' + esc(prox) + '">' + iProx + '</a>'
        : '<span class="rodape-voltar bt-prox" role="link" aria-disabled="true">' + iProx + '</span>';
      var atual = '<span class="ne-atual" aria-live="polite"><span class="ne-n">' + (et === '*' ? 'Escolha da empresa' : 'Etapa ' + (ix + 1) + ' de ' + todasEt.length) + '</span><span class="ne-nome">' + esc(et === '*' ? 'Escolher empresa' : (CURTO[et] || et)) + '</span></span>';
      vb = '<nav class="nav-etapas" data-component="[PROPOSTA] Navegacao-entre-etapas" aria-label="Navegar entre etapas">' + bAnt + atual + bProx + '</nav>';
    } else {
      // telas fora do roteiro: mesmo componente, com voltar habilitado e próxima desabilitada
      var gt = (voltar && voltar.getAttribute('data-goto')) || '01-inicio';
      var lbl = voltar ? (voltar.getAttribute('aria-label') || 'Voltar') : 'Voltar para o Início';
      vb = '<nav class="nav-etapas" data-component="[PROPOSTA] Navegacao-entre-etapas" aria-label="Navegar entre etapas">' +
        '<a class="rodape-voltar bt-ant" href="#' + gt + '" data-goto="' + gt + '" aria-label="' + esc(lbl) + '" title="' + esc(lbl) + '"><span class="icone icone-caret-left" aria-hidden="true"></span></a>' +
        '<span class="ne-atual"><span class="ne-n">Fora do roteiro</span><span class="ne-nome">' + esc(nome || 'Tela') + '</span></span>' +
        '<span class="rodape-voltar bt-prox" role="link" aria-disabled="true"><span class="icone icone-caret-right" aria-hidden="true"></span></span></nav>';
    }
    if (et) {
      var ids = Object.keys(window.MF.PENDENTES);
      if (sid === '02-empresa' && nome) h += '<nav class="le-bc" aria-label="Caminho"><ol><li><a href="#01-inicio" data-goto="01-inicio">Início</a></li>' + (et && et !== '*' ? '<li class="bc-atual" aria-current="page">' + esc(et) + '</li>' : '') + '</ol></nav><span class="le-emp">' + esc(nome) + '</span>';
      else if (sid !== '02-empresa' && et !== '*') h += '<nav class="le-bc" aria-label="Caminho"><ol><li><a href="#01-inicio" data-goto="01-inicio">Início</a></li><li class="bc-atual" aria-current="page">' + esc(et) + '</li></ol></nav><span class="le-emp">' + esc(et) + '</span>';
      var h0 = h; h = '';
      h += '<ol class="le-trilha" aria-label="Etapas">';
      ol = true;
      ids.forEach(function (n, i) {
        var q = window.MF.PENDENTES[n], atual = n === et;
        if (sid === '02-empresa' && window.__etapaFeita && !atual) q = window.__etapaFeita(n) ? 0 : (q || 1);
        var yel = !atual && ign(n); // seguiu sem resolver as pendências: bolinha e texto em amarelo
        if (yel) q = 1;
        h += '<li class="le-it' + (atual ? ' atual' : '') + (yel ? ' pend ign' : (q ? ' pend' : ' feito')) + '"' + (atual ? ' aria-current="step"' : '') + '><a href="#12-etapa-certificado" data-etapa-ir="' + esc(n) + '">' +
          '<span class="le-pt" aria-hidden="true">' + (yel ? '!' : q || atual ? i + 1 : '<svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 6.5l2.3 2.3L9.5 3.5"/></svg>') + '</span><span class="le-n" title="' + esc(n) + '">' + esc(CURTO[n] || n) + '</span>' + '</a></li>';
      });
      h += '</ol>';
      olHtml = h; h = h0;
    } else if (sid !== '01-inicio') {
      if (sid === '12-etapa-certificado') h += '<nav class="le-bc" aria-label="Caminho"><ol><li><a href="#01-inicio" data-goto="01-inicio">Início</a></li><li class="bc-atual" aria-current="page">Certificado digital</li></ol></nav><span class="le-emp">Certificado digital</span>';
      else {
        var pai = sid === '04-empresa-ajuste' ? ['02-empresa', empNome || 'Empresa'] : sid === '03-config' ? ['05-escritorio', 'Escritório'] : null;
        h += '<nav class="le-bc" aria-label="Caminho"><ol><li><a href="#01-inicio" data-goto="01-inicio">Início</a></li>' + (pai ? '<li><a href="#' + pai[0] + '" data-goto="' + pai[0] + '">' + esc(pai[1]) + '</a></li>' : '') + '<li class="bc-atual" aria-current="page">' + esc(nome) + '</li></ol></nav><span class="le-emp">' + esc(sid === '04-empresa-ajuste' && empNome ? empNome : nome) + '</span>';
      }
    }
    if (!olHtml && sid !== '01-inicio') h += '<div class="le-dir"></div>';
    tela.__voltar = vb;
    linha.innerHTML = h;
    // bloco das etapas: largura toda, abaixo da mensagem de erro
    var nav = tela.querySelector('.faixa-etapas');
    if (olHtml) {
      if (!nav) { nav = document.createElement('nav'); nav.className = 'faixa-etapas'; nav.setAttribute('aria-label', 'Etapas do roteiro'); nav.setAttribute('data-component', '[PROPOSTA] Etapas-da-roteiro'); }
      nav.innerHTML = olHtml + '<div class="le-dir"></div>'; pg.insertBefore(nav, linha.nextSibling);
      // animação de avanço: a etapa recém-concluída se preenche, a linha corre até a próxima e a nova etapa pulsa
      var feitasAgora = [].map.call(nav.querySelectorAll('.le-it.feito .le-n'), function (x) { return x.getAttribute('title'); });
      if (tela.__feitasAntes && sid === '02-empresa' && tela.__etAntes !== et) {
        var novas = feitasAgora.filter(function (n) { return tela.__feitasAntes.indexOf(n) < 0; });
        if (novas.length) {
          nav.querySelectorAll('.le-it.feito').forEach(function (li) { if (novas.indexOf(li.querySelector('.le-n').getAttribute('title')) > -1) li.classList.add('conclui'); });
          var at = nav.querySelector('.le-it.atual'); if (at) at.classList.add('chega');
        }
      }
      tela.__feitasAntes = feitasAgora; tela.__etAntes = et;
    } else if (nav) nav.remove();
    linha.__ajuda = '';
    linha.__pers = ''; // "Personalizar roteiro" saiu da faixa das etapas; o acesso fica em "Ajustes desta empresa", no título da tela
    linha.__dir = '';
    dir(linha, tela);
    var tr = nav && nav.querySelector('.le-trilha'), at = nav && nav.querySelector('.le-it.atual');
    /* todas as etapas cabem na linha; sem rolagem automática */
  }
  // progresso do mês e ajuda ficam à direita da linha
  function dir(linha, tela) {
    var d = tela.querySelector('.faixa-etapas .le-dir') || linha.querySelector('.le-dir'), pm = tela.querySelector('.navbar .progresso-mes');
    var s = (pm ? 1 : 0) + '|' + (linha.__ajuda ? 1 : 0) + '|' + (linha.__pers ? 1 : 0);
    if (!d || d.__s === s) return;
    d.__s = s; d.innerHTML = '';
    if (linha.__pers) d.insertAdjacentHTML('beforeend', linha.__pers);
    if (linha.__ajuda) d.insertAdjacentHTML('beforeend', linha.__ajuda);
  }

  // o menu principal começa abaixo da mensagem de erro e das etapas, e ocupa o resto da altura da janela
  function posRail(tela) {
    var p = tela.querySelector(':scope > .rail > .rail-painel'); if (!p) return;
    var barra = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--proto-barra')) || 0, b = barra;
    tela.querySelectorAll(':scope > .msg-topo, .faixa-etapas').forEach(function (e) { if (e.offsetParent !== null) b = Math.max(b, e.getBoundingClientRect().bottom); });
    var z = tela.getBoundingClientRect().width / tela.offsetWidth || 1;
    p.style.top = (b / z) + 'px'; p.style.height = ((window.innerHeight - b) / z) + 'px';
  }
  // rodapé fixo: o andamento do mês (ex.: "78 empresas") vai no centro; fica acima da barra de telas quando ela aparece
  function rodape(tela) {
    var f = tela.querySelector(':scope > .rodape-pagina'), pm = tela.querySelector('.navbar .progresso-mes'); if (!f) return;
    if (pm && !f.querySelector('.progresso-mes') && f.children.length) f.insertBefore(pm.cloneNode(true), f.children[1] || null);
    // botão de voltar: só o ícone, no canto direito do rodapé
    var vh = tela.__voltar || '';
    if (f.__v !== vh) { var ov = f.querySelector('.rodape-voltar'); if (ov) ov.remove(); if (vh) f.insertAdjacentHTML('beforeend', vh); f.__v = vh; f.classList.toggle('tem-voltar', !!vh); }
    var av = tela.querySelector('.navbar .avatar');
    if (av && !f.querySelector('.rodape-av')) { var s = document.createElement('span'); s.className = 'rodape-av'; s.setAttribute('aria-label', 'Usuário'); s.textContent = av.textContent; f.insertBefore(s, f.firstChild); }
    if (!f.querySelector('.rodape-ajustes')) f.insertAdjacentHTML('beforeend', '<a class="rodape-ajustes" href="#03-config" data-goto="03-config" aria-label="Ajustes"><span class="icone-ajustes" aria-hidden="true"></span><span>Ajustes</span></a>');
    if (!f.querySelector('.rodape-logo')) f.insertAdjacentHTML('afterbegin', '<span class="rodape-logo" role="img" aria-label="Sittax"><img src="../../../../assets/logos/sittax/sittax-simbolo.svg" alt="" width="32" height="32"></span>');
    var pt = f.querySelector('.progresso-mes .pm-t'); if (pt && pt.textContent.trim() !== '78/128 empresas') pt.textContent = '78/128 empresas';
    var mapa = document.querySelector('.proto-mapa'), v = mapa && getComputedStyle(mapa).display !== 'none' ? mapa.getBoundingClientRect().height : 0;
    var z = tela.getBoundingClientRect().width / tela.offsetWidth || 1;
    f.style.bottom = (v / z) + 'px';
    // o rodapé é fixo na janela, mas acompanha a caixa da tela e as margens da página (a tela pode estar deslocada ou menor que a janela)
    var pg = tela.querySelector(':scope > .pagina'), r = tela.getBoundingClientRect();
    if (pg) { f.style.left = (r.left / z) + 'px'; f.style.right = ((document.documentElement.clientWidth - r.right) / z) + 'px'; } // de ponta a ponta da tela
  }
  // barra superior (antes era o rodapé): rola com a página; logo e voltar à esquerda, andamento ao centro, ajustes e avatar à direita
  // menu do logotipo da barra inferior: abre sobre a barra e fecha ao escolher um item, clicar fora ou apertar Esc
  var fechando = false;
  /* temas de cor: só as cores; a escolha fica guardada no navegador */
  function aplicaTema(t) {
    if (['palha', 'azulado', 'creme', 'oliva'].indexOf(t) < 0) t = 'palha';
    document.body.setAttribute('data-tema', t);
    try { localStorage.setItem('sittax-tema', t); } catch (e) { /* sem armazenamento */ }
    document.querySelectorAll('.bt-tema').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-tema') === t)); });
  }
  /* modo claro/escuro: por enquanto só o botão e a escolha guardada (body[data-modo]); o visual escuro ainda não foi implementado */
  function aplicaModo(m) {
    if (m !== 'escuro') m = 'claro';
    document.body.setAttribute('data-modo', m);
    try { localStorage.setItem('sittax-modo', m); } catch (e) { /* sem armazenamento */ }
    document.querySelectorAll('.bt-modo').forEach(function (b) { b.setAttribute('data-modo', m); b.setAttribute('aria-label', m === 'escuro' ? 'Modo escuro (clique para o claro)' : 'Modo claro (clique para o escuro)'); b.title = m === 'escuro' ? 'Modo escuro' : 'Modo claro'; });
  }
  (function () { var m = 'claro'; try { m = localStorage.getItem('sittax-modo') || 'claro'; } catch (e) { /* sem armazenamento */ } aplicaModo(m); })();
  (function () { var t = 'palha'; try { t = localStorage.getItem('sittax-tema') || 'palha'; } catch (e) { /* sem armazenamento */ } aplicaTema(t); })();
  new MutationObserver(function () { var t = document.body.getAttribute('data-tema') || 'palha'; document.querySelectorAll('.bt-tema').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-tema') === t)); }); var mo = document.body.getAttribute('data-modo') || 'claro'; document.querySelectorAll('.bt-modo').forEach(function (b) { if (b.getAttribute('data-modo') !== mo) { b.setAttribute('data-modo', mo); b.setAttribute('aria-label', mo === 'escuro' ? 'Modo escuro (clique para o claro)' : 'Modo claro (clique para o escuro)'); b.title = mo === 'escuro' ? 'Modo escuro' : 'Modo claro'; } }); }).observe(document.body, { childList: true, subtree: true });
  function fechaMenuLogo() { document.querySelectorAll('.bt-avisos').forEach(function (a) { a.hidden = true; var s = a.parentNode.querySelector('.bt-sino'); if (s) s.setAttribute('aria-expanded', 'false'); }); document.body.classList.remove('bt-menu-aberto'); document.querySelectorAll('.bt-menu').forEach(function (m) { m.hidden = true; var l = m.parentNode.querySelector('.bt-aj'); if (l) l.setAttribute('aria-expanded', 'false'); }); }
  document.addEventListener('click', function (e) {
    if (fechando) return;
    var sn = e.target.closest('button.bt-sino');
    if (sn) { var pa = sn.parentNode.querySelector('.bt-avisos'), ab = pa.hidden; fechaMenuLogo(); if (ab) window.dispatchEvent(new CustomEvent('popover-abriu', { detail: 'bt' })); pa.hidden = !ab; sn.setAttribute('aria-expanded', String(ab)); document.body.classList.toggle('bt-menu-aberto', ab); escondeFlut(true); var ax2 = ab && document.querySelector('.asst.is-aberto .asst-x'); if (ax2) { fechando = true; ax2.click(); fechando = false; } return; }
    if (e.target.closest('.bt-avisos') && !e.target.closest('a')) return; // clicar dentro do painel de avisos não o fecha
    var md = e.target.closest('.bt-modo'); if (md) { aplicaModo(document.body.getAttribute('data-modo') === 'escuro' ? 'claro' : 'escuro'); return; } // trocar o modo também não fecha o menu
    var tm = e.target.closest('.bt-tema'); if (tm) { aplicaTema(tm.getAttribute('data-tema')); return; } // trocar o tema não fecha o menu
    var lg = e.target.closest('button.bt-aj');
    if (lg) { var m = lg.parentNode.querySelector('.bt-menu'), abre = m.hidden; fechaMenuLogo(); if (abre) window.dispatchEvent(new CustomEvent('popover-abriu', { detail: 'bt' })); m.hidden = !abre; lg.setAttribute('aria-expanded', String(abre)); document.body.classList.toggle('bt-menu-aberto', abre); var ax = abre && document.querySelector('.asst.is-aberto .asst-x'); if (ax) { fechando = true; ax.click(); fechando = false; } return; }
    var it = e.target.closest('.bt-menu a');
    if (it) { if (!it.hasAttribute('data-goto')) e.preventDefault(); fechaMenuLogo(); return; }
    fechaMenuLogo();
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') fechaMenuLogo(); });
  /* ---- avisos: botão com painel na barra inferior + aviso flutuante que desce depois que o Assistente fecha ---- */
  var SEV = { error: 'Erro', alert: 'Alerta', info: 'Informação' };
  function itemAviso(a, i, flut) {
    var link = a.l ? '<a class="av-acao" href="#' + a.g + '" data-goto="' + a.g + '"' + (a.e ? ' data-etapa-ir="' + a.e + '"' : '') + '>' + a.l + '<svg class="av-seta" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12h18M15 6l6 6-6 6"/></svg></a>' : '';
    return '<div class="av-it" data-s="' + a.s + '"><div class="av-tx"><span class="av-t">' + a.t + '</span><span class="av-d">' + a.d + '</span>' + link + '</div></div>';
  }
  var FL = { i: 0, tm: 0, fechado: false };
  function desenhaAvisos(b) {
    var L = MSGX.lista || [], k = L.length + '|' + FL.i;
    /* o aviso flutuante é um toast: aparece uma vez ao carregar a tela e de novo só quando chega um aviso novo */
    if (L.length) {
      if (FL.n === undefined || L.length > FL.n) { FL.pend = true; FL.n = L.length; tentaFlut(); } else FL.n = L.length;
    }
    var n = b.querySelector('.bt-sino-n'); if (n) { n.hidden = !L.length; n.textContent = L.length; }
    var p = b.querySelector('.bt-avisos');
    if (p && !p.__ev) {
      p.__ev = true; p.__tab = null;
      p.addEventListener('click', function (e) { var tb = e.target.closest('.av-tab'); if (!tb) return; e.stopPropagation(); p.__tab = tb.getAttribute('data-s'); p.__n = -1; desenhaAvisos(b); });
    }
    if (p && p.__n !== L.length) {
      p.__n = L.length;
      var cont = { error: 0, alert: 0, info: 0 }; L.forEach(function (a) { cont[a.s]++; });
      if (!p.__tab || !SEV[p.__tab]) p.__tab = cont.error ? 'error' : cont.alert ? 'alert' : 'info';
      var itens = L.filter(function (a) { return a.s === p.__tab; });
      p.innerHTML = '<div class="av-cab"><span class="av-tit">Avisos</span><div class="tabs size-s av-tabs" role="tablist" aria-label="Severidade">' + ['error', 'alert', 'info'].map(function (s) { return '<span class="tab av-tab" role="tab" tabindex="0" data-s="' + s + '" aria-selected="' + (s === p.__tab) + '"><span>' + SEV[s] + '<span class="av-tn">' + cont[s] + '</span></span></span>'; }).join('') + '</div></div><div class="av-lista" role="tabpanel">' + (itens.length ? itens.map(function (a, i) { return itemAviso(a, i); }).join('') : '<p class="av-vazio">Nenhum aviso de ' + SEV[p.__tab].toLowerCase() + '.</p>') + '</div>';
    }
    var f = b.querySelector('.aviso-flut');
    if (!f) {
      f = document.createElement('div'); f.className = 'aviso-flut'; f.setAttribute('role', 'status'); f.setAttribute('aria-live', 'polite'); f.hidden = true;
      f.addEventListener('mouseenter', function () { FL.hover = true; clearTimeout(FL.tm); }); f.addEventListener('mouseleave', function () { FL.hover = false; if (!f.hidden) agendaFecha(3000); }); /* com o mouse em cima o aviso não fecha; ao sair a contagem recomeça */
      f.addEventListener('click', function (e) {
        var ant = e.target.closest('.fl-ant'), prox = e.target.closest('.fl-prox'), x = e.target.closest('.fl-x');
        if (ant || prox) { var m = (MSGX.lista || []).length; FL.i = (FL.i + (prox ? 1 : m - 1)) % m; desenhaFlut(f); agendaFecha(7000); e.stopPropagation(); }
        else if (x) { e.preventDefault(); e.stopPropagation(); escondeFlut(true); }
        else if (e.target.closest('a')) escondeFlut(true);
      });
      b.appendChild(f);
    }
    if (f.__k !== k) { f.__k = k; desenhaFlut(f); }
  }
  function desenhaFlut(f) {
    var L = MSGX.lista || [], a = L[FL.i]; if (!a) return;
    f.setAttribute('data-s', a.s);
    f.innerHTML = '<div class="av-tx"><span class="av-t">' + a.t + '</span><span class="av-d">' + a.d + '</span></div>' + (a.l ? '<a class="av-acao" href="#' + a.g + '" data-goto="' + a.g + '"' + (a.e ? ' data-etapa-ir="' + a.e + '"' : '') + '>' + a.l + '<svg class="av-seta" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12h18M15 6l6 6-6 6"/></svg></a>' : '') + '<span class="fl-pag"><button type="button" class="fl-ant" aria-label="Aviso anterior"><span class="icone icone-caret-left" aria-hidden="true"></span></button><span class="fl-n">' + (FL.i + 1) + ' de ' + L.length + '</span><button type="button" class="fl-prox" aria-label="Próximo aviso"><span class="icone icone-caret-right" aria-hidden="true"></span></button></span><button type="button" class="fl-x" aria-label="Fechar aviso"><svg class="fl-x-ic" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>';
  }
  /* toast do aviso: na carga da tela inicial espera o Assistente abrir (até 8 s) e aparece acima do painel; depois só reaparece com aviso novo */
  function asstAberto() { return !!document.querySelector('.asst.is-aberto'); }
  function agendaFecha(ms) {
    clearTimeout(FL.tm);
    FL.tm = setTimeout(function () { if (FL.hover) return; escondeFlut(); }, ms); /* o aviso fica no topo da tela, então fecha no tempo normal com o assistente aberto ou fechado */
  }
  /* mantém o toast logo acima do painel do Assistente e o faz descer junto quando o painel fecha */
  function segueAsst(f) {
    if (FL.raf) return;
    (function tick() {
      if (!f.classList.contains('is-visivel')) { FL.raf = 0; f.style.setProperty('--asst-h', '0px'); return; }
      var j = document.querySelector('.asst .asst-janela'), h = 0;
      if (j && getComputedStyle(j).display !== 'none') { var r = j.getBoundingClientRect(), b = f.parentNode.getBoundingClientRect(); h = Math.max(0, Math.round(b.top - r.top)); }
      f.style.setProperty('--asst-h', h + 'px');
      FL.raf = requestAnimationFrame(tick);
    })();
  }
  function tentaFlut() {
    if (!FL.pend || FL.agenda) return;
    FL.agenda = true;
    var t0 = FL.t0 || (FL.t0 = Date.now());
    (function espera() {
      var aberto = asstAberto(), carga = FL.carga !== false;
      if (carga && !aberto && Date.now() - t0 < 8000) { setTimeout(espera, 250); return; }
      setTimeout(function () { FL.agenda = false; if (mostraFlut()) { FL.pend = false; FL.carga = false; } }, carga && aberto ? 700 : 100);
    })();
  }
  function mostraFlut() {
    if (document.body.classList.contains('bt-menu-aberto') || !(MSGX.lista || []).length) return false;
    var f = document.querySelector('[data-screen].is-active .aviso-flut'); if (!f) return false;
    clearTimeout(FL.tm); FL.i = 0; desenhaFlut(f); f.hidden = false;
    void f.offsetWidth; f.classList.add('is-visivel');
    segueAsst(f); agendaFecha(7000);
    return true;
  }
  function escondeFlut(logo) {
    clearTimeout(FL.tm); FL.hover = false;
    document.querySelectorAll('.aviso-flut').forEach(function (f) {
      f.classList.remove('is-visivel');
      if (logo) f.hidden = true; else setTimeout(function () { if (!f.classList.contains('is-visivel')) f.hidden = true; }, 350);
    });
  }
  function avisosUi(b) { desenhaAvisos(b); }
  /* só um popover aberto por vez: ao abrir um de fora da barra, os da barra se fecham */
  window.addEventListener('popover-abriu', function (e) { if (e.detail !== 'bt') fechaMenuLogo(); escondeFlut(true); });
  window.addEventListener('assistente-fechou', function () { setTimeout(tentaFlut, 250); var v = document.querySelector('[data-screen].is-active .aviso-flut.is-visivel'); if (v) agendaFecha(5500); /* fica um pouco mais depois que o painel fecha */ });
  function barraTopo(tela) {
    var pg = tela.querySelector(":scope > .pagina"); if (!pg) return;
    var b = tela.querySelector(":scope > .barra-topo");
    var pm = tela.querySelector(".navbar .progresso-mes"), av = tela.querySelector(".navbar .avatar"), vh = tela.__voltar || "";
    var k = vh + "|" + (pm ? 1 : 0);
    if (!b) { b = document.createElement("header"); b.className = "barra-topo"; b.setAttribute("data-component", "[PROPOSTA] Barra-superior"); }
    if (b.__k !== k) {
      b.__k = k;
      var ba = b.querySelector(".bt-asst") || b.__asst; // o campo do Assistente vive neste espaço e sobrevive à recriação da barra
      if (!ba) { ba = document.createElement("div"); ba.className = "bt-asst"; }
      b.__asst = ba;
      b.innerHTML = '<div class="bt-esq"><a class="bt-logo" href="#01-inicio" data-goto="01-inicio" aria-label="Início"><img src="../../../../assets/logos/sittax/sittax-simbolo.svg" alt="" width="32" height="32"></a></div><div class="bt-dir">' + vh + '<div class="bt-sino-wrap"><button type="button" class="bt-sino" aria-label="Avisos" aria-haspopup="true" aria-expanded="false"><span class="icone-sino" aria-hidden="true"></span><span>Avisos</span><span class="bt-sino-n" hidden></span></button><div class="bt-avisos" role="dialog" aria-label="Avisos" hidden></div></div><div class="bt-aj-wrap"><button type="button" class="bt-aj" aria-label="Ajustes" aria-haspopup="menu" aria-expanded="false"><span class="icone-ajustes" aria-hidden="true"></span><span>Ajustes</span></button><div class="bt-menu" role="menu" hidden><a role="menuitem" href="#05-escritorio" data-goto="05-escritorio">Escritório</a><a role="menuitem" href="#" data-bt-item="Cadastrar">Cadastrar</a><a role="menuitem" href="#" data-bt-item="Importar">Importar</a><a role="menuitem" href="#11-ajuda" data-goto="11-ajuda" data-bt-item="Ajuda">Ajuda</a><hr class="bt-sep" role="separator"><div class="bt-tema-gr" role="group" aria-labelledby="bt-tema-tit"><span class="bt-tema-rot" id="bt-tema-tit">Tema</span><span class="bt-temas"><button type="button" class="bt-tema" data-tema="palha" aria-label="Tech" title="Tech"></button><button type="button" class="bt-tema" data-tema="azulado" aria-label="Lilás" title="Lilás"></button><button type="button" class="bt-tema" data-tema="creme" aria-label="Pedra" title="Pedra"></button><button type="button" class="bt-tema" data-tema="oliva" aria-label="Alaranjado" title="Alaranjado"></button></span><span class="bt-tema-rot bt-modo-rot" id="bt-modo-tit">Modo</span><button type="button" class="bt-modo" data-modo="claro" aria-label="Modo claro (clique para o escuro)" title="Modo claro"><svg class="ic-sol" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg><svg class="ic-lua" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg></button></div></div></div><span class="bt-av" aria-label="Usuário">' + (av ? av.textContent : "") + '</span></div>';
      if (pm) { var c = pm.cloneNode(true), t = c.querySelector(".pm-t"); if (t) t.textContent = "78/128 empresas"; b.querySelector(".bt-esq").appendChild(c); }
      b.insertBefore(ba, b.querySelector(".bt-dir"));
    }
    var ref = pg; // o alerta fica antes da barra (ver topoRef): ordem única, sem re-inserir a cada ciclo
    if (b.nextElementSibling !== ref || b.parentNode !== tela) tela.insertBefore(b, ref);
    // fixa no rodapé da janela, acompanhando a caixa da tela (a tela pode estar deslocada ou menor que a janela)
    var mapa = document.querySelector(".proto-mapa"), v = mapa && getComputedStyle(mapa).display !== "none" ? mapa.getBoundingClientRect().height : 0;
    var z = tela.getBoundingClientRect().width / tela.offsetWidth || 1, r = tela.getBoundingClientRect();
    avisosUi(b);
    b.style.bottom = (v / z) + "px"; b.style.left = (r.left / z) + "px"; b.style.right = ((document.documentElement.clientWidth - r.right) / z) + "px";
  }
  // navegação de etapas: ao rolar, gruda no topo (com margem) e ganha fundo branco
  function gruda(tela) {
    tela.querySelectorAll(".mt-tab .mt-cab").forEach(function (c) {
      var zc = tela.getBoundingClientRect().width / tela.offsetWidth || 1, tp = parseFloat(getComputedStyle(c).top) || 0;
      c.classList.toggle("fixo", window.scrollY > 0 && c.getBoundingClientRect().top <= tp * zc + 0.5);
    });
    var ab = tela.querySelector("#visao-abas");
    if (ab) tela.style.setProperty("--topo-fim", ((ab.getBoundingClientRect().bottom - tela.getBoundingClientRect().top) / (tela.getBoundingClientRect().width / tela.offsetWidth || 1)) + 28 + "px");
    var mt = tela.querySelector(":scope > .msg-topo"); tela.style.setProperty("--msg-h", (mt ? mt.getBoundingClientRect().height / (tela.getBoundingClientRect().width / tela.offsetWidth || 1) : 0) + "px");
    var nav = tela.querySelector(".faixa-etapas"); if (!nav) { tela.style.setProperty("--nav-h", "0px"); return; }
    var z = tela.getBoundingClientRect().width / tela.offsetWidth || 1, topo = parseFloat(getComputedStyle(nav).top) || 0;
    tela.style.setProperty("--nav-h", (nav.getBoundingClientRect().height / z) + "px");
    nav.classList.toggle("fixa", nav.getBoundingClientRect().top <= topo * z + 0.5 && window.scrollY > 0);
  }
  // mensagem de topo em uma linha: se o texto não couber, aparece "ver mais" no fim dela
  function verMais(tela) {
    tela.querySelectorAll(':scope > .msg-topo').forEach(function (m) {
      var c = m.querySelector('.container'), d = c && c.querySelector('.descricao'); if (!d) return;
      var b = c.querySelector('.ver-mais');
      if (!b) {
        b = document.createElement('button'); b.type = 'button'; b.className = 'ver-mais'; b.textContent = 'ver mais'; b.hidden = true; c.appendChild(b);
        b.addEventListener('click', function () { var x = m.classList.toggle('expandida'); b.textContent = x ? 'ver menos' : 'ver mais'; });
      }
      if (!m.classList.contains('expandida')) b.hidden = !(d.scrollWidth > d.clientWidth + 1);
    });
  }
  // mensagem de erro: fica abaixo da navegação em todas as telas, até ser dispensada ("Fechar")
  var MSGX = { fechada: false };
  // paginação dos alertas ("1 de 3"), antes do botão de fechar
  function alertaPagina(m) {
    if (!MSGX.lista) return;
    var n = MSGX.lista.length, fx = m.querySelector(".fechar-msg"), pag = m.querySelector(".pag-alerta");
    if (!pag) {
      pag = document.createElement("span"); pag.className = "pag-alerta";
      pag.innerHTML = '<button type="button" class="pa-ant" aria-label="Alerta anterior"><span class="icone icone-caret-left" aria-hidden="true"></span></button><span class="pa-n" aria-live="polite"></span><button type="button" class="pa-prox" aria-label="Próximo alerta"><span class="icone icone-caret-right" aria-hidden="true"></span></button>';
      pag.querySelector(".pa-ant").addEventListener("click", function (e) { e.stopPropagation(); MSGX.i = (MSGX.i - 1 + n) % n; todas(); });
      pag.querySelector(".pa-prox").addEventListener("click", function (e) { e.stopPropagation(); MSGX.i = (MSGX.i + 1) % n; todas(); });
      if (fx) m.insertBefore(pag, fx); else m.appendChild(pag);
    }
    if (m.__i === MSGX.i) return;
    m.__i = MSGX.i;
    var a = MSGX.lista[MSGX.i], t = m.querySelector(".titulo"), d = m.querySelector(".descricao"), l = m.querySelector("a.link:not(.fechar-msg)");
    ["error", "alert", "info", "success"].forEach(function (s) { m.classList.toggle("type-" + s, s === a.s); }); // severidade de cada alerta
    if (t) t.textContent = a.t; if (d) d.textContent = a.d;
    if (l) {
      l.textContent = a.l; l.setAttribute("data-goto", a.g); l.setAttribute("href", "#" + a.g);
      if (a.e) l.setAttribute("data-etapa-ir", a.e); else l.removeAttribute("data-etapa-ir");
    }
    m.classList.remove("expandida"); var vm = m.querySelector(".ver-mais"); if (vm) vm.textContent = "ver mais";
    pag.querySelector(".pa-n").textContent = (MSGX.i + 1) + " de " + n;
  }
  function topoRef(tela, pg) { return tela.querySelector(":scope > .barra-topo") || pg; }
  function mensagem(tela) {
    var pg = tela.querySelector(":scope > .pagina"); if (!pg) return;
    var ms = [].slice.call(tela.querySelectorAll(":scope > .msg-topo"));
    if (MSGX.fechada) {
      ms.forEach(function (m) { m.remove(); });
      pg.querySelectorAll(":scope > .messagebox-horizontal.type-error, :scope > .messagebox-horizontal.type-alert").forEach(function (m) { m.remove(); });
      return;
    }
    // alertas da própria página sobem para o topo; se já há a mensagem do topo, o da página some (sem duplicar)
    pg.querySelectorAll(":scope > .messagebox-horizontal.type-error, :scope > .messagebox-horizontal.type-alert").forEach(function (o) {
      if (!ms.length) { o.classList.add("msg-topo"); tela.insertBefore(o, topoRef(tela, pg)); ms = [o]; } else o.remove();
    });
    if (!ms.length) {
      var src = document.querySelector("[data-screen] > .msg-topo") || document.querySelector("[data-screen] .pagina > .messagebox-horizontal.type-error, [data-screen] .pagina > .messagebox-horizontal.type-alert");
      if (!src) return;
      var c = src.cloneNode(true); c.classList.add("msg-topo"); c.classList.remove("expandida");
      var vm = c.querySelector(".ver-mais"); if (vm) vm.remove();
      c.querySelectorAll(".fechar-msg").forEach(function (x) { x.remove(); });
      tela.insertBefore(c, topoRef(tela, pg)); ms = [c];
    }
    if (!MSGX.lista && ms.length) {
      var m0 = ms[0], t0 = m0.querySelector(".titulo"), d0 = m0.querySelector(".descricao"), l0 = m0.querySelector("a.link:not(.fechar-msg)");
      MSGX.lista = [
        { t: t0 ? t0.textContent.trim() : "", d: d0 ? d0.textContent.trim() : "", l: l0 ? l0.textContent.trim() : "", g: l0 ? l0.getAttribute("data-goto") : "", e: "", s: "error" },
        /* TESTE: avisos extras na aba Erro, só para ver a rolagem do painel (remover depois) */ { t: "2 notas rejeitadas na apuração de Mercado Boa Vista", d: "A SEFAZ recusou notas desta empresa; corrija e reenvie para seguir.", l: "Corrigir notas", g: "02-empresa", e: "", s: "error" }, { t: "3 notas rejeitadas na apuração de Padaria Pão Quente", d: "A SEFAZ recusou notas desta empresa; corrija e reenvie para seguir.", l: "Corrigir notas", g: "02-empresa", e: "", s: "error" }, { t: "4 notas rejeitadas na apuração de Farmácia Central", d: "A SEFAZ recusou notas desta empresa; corrija e reenvie para seguir.", l: "Corrigir notas", g: "02-empresa", e: "", s: "error" }, { t: "5 notas rejeitadas na apuração de Distribuidora Norte", d: "A SEFAZ recusou notas desta empresa; corrija e reenvie para seguir.", l: "Corrigir notas", g: "02-empresa", e: "", s: "error" }, { t: "6 notas rejeitadas na apuração de Oficina Rápida", d: "A SEFAZ recusou notas desta empresa; corrija e reenvie para seguir.", l: "Corrigir notas", g: "02-empresa", e: "", s: "error" }, { t: "7 notas rejeitadas na apuração de Auto Elétrica Silva", d: "A SEFAZ recusou notas desta empresa; corrija e reenvie para seguir.", l: "Corrigir notas", g: "02-empresa", e: "", s: "error" }, { t: "3 certificados vencem em 15 dias", d: "Sem certificado válido a empresa não avança.", l: "Renovar certificados", g: "12-etapa-certificado", e: "Certificado digital", s: "alert" },
        { t: "Prazos da EFD-Reinf atualizados", d: "O calendário fiscal de dezembro tem novas datas de entrega.", l: "Ver vencimentos", g: "01-inicio", e: "", s: "info" }
      ];
      MSGX.i = 0;
    }
    ms.forEach(function (m) {
      alertaPagina(m);
      if (m.nextElementSibling !== topoRef(tela, pg)) tela.insertBefore(m, topoRef(tela, pg));
      if (!m.querySelector(".fechar-msg")) {
        var a = document.createElement("a"); a.className = "link fechar-msg btn-fechar"; a.href = "#"; a.setAttribute("aria-label", "Fechar mensagem"); a.title = "Fechar"; a.innerHTML = '<span class="icone-fechar" aria-hidden="true"></span>';
        a.addEventListener("click", function (e) { e.preventDefault(); e.stopPropagation(); MSGX.fechada = true; todas(); window.dispatchEvent(new Event('resize')); });
        m.appendChild(a);
      }
    });
  }
  // zebra: alterna as linhas visíveis de cada tabela
  function zebra(tela) {
    tela.querySelectorAll(".mt-tab").forEach(function (t) {
      var i = 0;
      t.querySelectorAll(".mt-lin").forEach(function (l) { if (l.hidden) { l.classList.remove("zb"); return; } l.classList.toggle("zb", i++ % 2 === 1); });
    });
  }
  function todas() {
    document.querySelectorAll('[data-screen].is-active').forEach(function (t) { faixa(t); trilha(t); mensagem(t); barraTopo(t); zebra(t); posRail(t); gruda(t); verMais(t); });
  }
  // as etapas são a navegação: clicar numa etapa abre as empresas pendentes nela
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('[data-etapa-ir]'); if (!a) return;
    e.preventDefault(); e.stopPropagation();
    // com uma empresa em foco (tela 02), a etapa muda dentro dela
    var ativa = document.querySelector('[data-screen="02-empresa"].is-active') || (location.hash === '#02-empresa' ? document.querySelector('[data-screen="02-empresa"]') : null);
    if (ativa && window.__irEtapaEmpresa && window.__irEtapaEmpresa(a.getAttribute('data-etapa-ir'))) return;
    if (window.__abrirEtapa && window.__abrirEtapa(a.getAttribute('data-etapa-ir'))) {
      if (location.hash !== '#12-etapa-certificado') location.hash = '#12-etapa-certificado';
    }
  }, true);
  // abrir uma empresa a partir de uma lista: a etapa fica marcada na linha do tempo enquanto ela é resolvida
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('[data-abre-emp]'); if (!a || !window.__abrirEmpresa) return;
    var p = a.getAttribute('data-abre-emp').split('|'); window.__abrirEmpresa(p[0], p[1]);
  }, true);
  function inicia() { todas(); setInterval(todas, 400); window.addEventListener('scroll', todas, { passive: true }); window.addEventListener('resize', todas); window.addEventListener('hashchange', function () { setTimeout(todas, 40); }); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', inicia); else inicia();
})();

// abas da tela principal: indicador deslizante atrás da aba ativa
(function () {
  function posiciona() {
    document.querySelectorAll('#visao-abas').forEach(function (t) {
      var s = t.querySelector('.tab[aria-selected="true"] > span:not(.tab-sev):not(.tooltip)'); if (!s || !t.offsetWidth) return;
      var z = t.getBoundingClientRect().width / t.offsetWidth || 1;
      t.setAttribute('data-sev', s.parentNode.getAttribute('data-sev') || '');
      var bd = s.querySelector('.tab-n'); if (bd) { t.style.setProperty('--bd-x', ((bd.getBoundingClientRect().left - t.getBoundingClientRect().left) / z) + 'px'); t.style.setProperty('--bd-w', (bd.getBoundingClientRect().width / z) + 'px'); }
      t.style.setProperty('--ind-x', ((s.getBoundingClientRect().left - t.getBoundingClientRect().left) / z) + 'px');
      t.style.setProperty('--ind-w', (s.getBoundingClientRect().width / z) + 'px');
    });
  }
  document.addEventListener('click', function () { setTimeout(posiciona, 30); });
  window.addEventListener('resize', posiciona);
  setInterval(posiciona, 400);
})();
/* Barra inferior recolhe ao rolar a tela ou depois de alguns segundos (logotipo menor, sem o campo do Assistente e sem os rótulos dos ícones)
   e volta ao tamanho normal quando o mouse se aproxima dela, quando algo dela está aberto ou ao voltar ao topo. */
(function () {
  var perto = false, tm = 0, vencido = false, prazo = 0;
  /* a tela abre com a barra completa; 8 s depois (o convite do assistente já sumiu) ela passa ao modo reduzido */
  function conta() { vencido = false; clearTimeout(prazo); prazo = setTimeout(function () { vencido = true; aplica(); }, 8000); }
  window.addEventListener('load', conta); window.addEventListener('hashchange', function () { conta(); aplica(); }); conta();
  function emUso() {
    var d = document, a = d.activeElement;
    return !!(d.querySelector('.asst.is-aberto') || d.querySelector('.barra-topo .bt-avisos:not([hidden])') || d.querySelector('.barra-topo .bt-menu:not([hidden])') ||
      (a && a.closest && a.closest('.barra-topo')) || d.body.classList.contains('guia-on'));
  }
  function aplica() {
    var recolhe = (vencido || window.scrollY > 40) && !perto && !emUso();
    if (document.body.classList.contains('bt-min') !== recolhe) document.body.classList.toggle('bt-min', recolhe);
  }
  /* quem vai escrever no campo do assistente abre a barra antes */
  window.__barraAbre = function () { conta(); document.body.classList.remove('bt-min'); };
  window.addEventListener('scroll', aplica, { passive: true });
  document.addEventListener('mousemove', function (e) {
    var n = e.clientY > window.innerHeight - 110; /* faixa de aproximação: a barra recolhida tem ~34px, a normal ~67px */
    if (n === perto) return; clearTimeout(tm);
    if (n) { perto = true; aplica(); } else tm = setTimeout(function () { perto = false; aplica(); }, 350);
  }, { passive: true });
  document.documentElement.addEventListener('mouseleave', function () { clearTimeout(tm); tm = setTimeout(function () { perto = false; aplica(); }, 350); });
  setInterval(aplica, 400);
})();
/* Dicas que se alternam no lugar do campo do Assistente enquanto a barra inferior está recolhida */
(function () {
  var DICAS = [
    ['✦', 'Pergunte ao Assistente sobre qualquer empresa'],
    ['<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="4"/><path d="M8 12.5l2.7 2.7L16 9.5"/></svg>', 'Marque duas ou mais empresas para agir em lote'],
    ['<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 20V5M4.5 8.5L8 5l3.5 3.5M16 4v15M12.5 15.5L16 19l3.5-3.5"/></svg>', 'Clique no título da coluna para ordenar'],
    ['<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 3l10 8-4.5 1 2.5 5.5-2.3 1-2.5-5.5L7 17z"/></svg>', 'Passe o mouse aqui para abrir a barra completa'],
    ['<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.6 2.2c-.7.4-1.1.9-1.1 1.8M12 17h.01"/></svg>', 'Precisa de ajuda? Use o guia, ao lado das abas']
  ], i = 0;
  function garante() {
    document.querySelectorAll('.barra-topo .bt-asst').forEach(function (s) {
      if (s.querySelector('.bt-dicas')) return;
      var d = document.createElement('div'); d.className = 'bt-dicas'; d.setAttribute('aria-hidden', 'true');
      d.innerHTML = '<span class="bd-i"></span><span class="bd-t"></span>'; s.appendChild(d); pinta(d, false);
    });
  }
  function pinta(d, anima) {
    var x = DICAS[i % DICAS.length], el = d.firstChild.nextSibling;
    d.firstChild.innerHTML = x[0]; el.textContent = x[1];
    if (anima) { d.classList.remove('troca'); void d.offsetWidth; d.classList.add('troca'); }
  }
  setInterval(garante, 600);
  setInterval(function () {
    if (!document.body.classList.contains('bt-min')) return;
    i++; document.querySelectorAll('.bt-dicas').forEach(function (d) { pinta(d, true); });
  }, 6000);
})();

/* aviso flutuante no topo da tela: a barra inferior prende elementos fixos, então a distância até o topo é calculada a partir da própria barra */
(function () {
  function posiciona() {
    var f = document.querySelector('.barra-topo .aviso-flut'); if (!f || !f.parentElement) return;
    var b = f.parentElement.getBoundingClientRect(), pb = document.querySelector('.proto-barra'), r = pb ? pb.getBoundingClientRect() : null;
    var topo = r && r.height > 0 && r.bottom > 0 ? r.bottom + 8 : 12; /* logo abaixo da barra do P&D, ou quase colado ao topo quando ela está oculta */
    f.style.bottom = Math.round(b.bottom - topo - f.offsetHeight) + 'px';
  }
  setInterval(posiciona, 200); window.addEventListener('resize', posiciona);
})();

/* botões que levam para outra tela ganham uma seta depois do texto */
(function () {
  var SETA = '<svg class="seta-ext" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="M13 6l6 6-6 6"/></svg>';
  function marca() {
    document.querySelectorAll('a[data-goto].button-primary, a[data-goto].button-secondary, a[data-goto].button-tertiary, a[data-goto].btn-editar').forEach(function (a) {
      if (a.__seta || a.classList.contains('icon-only') || a.classList.contains('tem-asst') || a.querySelector('.seta-ext')) return;
      var t = a.textContent.replace(/\s+/g, ' ').trim(); if (!t || /^Voltar/i.test(t)) return;
      a.__seta = true; a.insertAdjacentHTML('beforeend', SETA);
    });
  }
  var tm; new MutationObserver(function () { clearTimeout(tm); tm = setTimeout(marca, 60); }).observe(document.body, { childList: true, subtree: true });
  marca();
})();

/* tooltip do aviso do topo: mostra a mensagem inteira quando o texto está cortado */
(function () {
  var tip = null;
  function fecha() { if (tip) { tip.remove(); tip = null; } }
  document.addEventListener('mouseover', function (e) {
    var tx = e.target.closest && e.target.closest('.aviso-flut .av-tx'); if (!tx) return;
    if (tip) return;
    var d = tx.querySelector('.av-d'), t = tx.querySelector('.av-t'); if (!d || d.scrollWidth <= d.clientWidth + 1) return;
    var f = tx.closest('.aviso-flut'), r = d.getBoundingClientRect(), fr = f.getBoundingClientRect();
    tip = document.createElement('div'); tip.className = 'av-tip'; tip.setAttribute('role', 'tooltip'); tip.textContent = d.textContent;
    document.body.appendChild(tip);
    var w = tip.offsetWidth;
    tip.style.left = Math.max(12, Math.min(window.innerWidth - w - 12, Math.round(r.left + r.width / 2 - w / 2))) + 'px'; tip.style.top = Math.round(fr.bottom + 6) + 'px';
    void tip.offsetWidth; tip.classList.add('on');
  });
  document.addEventListener('mouseout', function (e) { var tx = e.target.closest && e.target.closest('.aviso-flut .av-tx'); if (tx && !(e.relatedTarget && tx.contains(e.relatedTarget))) fecha(); });
  setInterval(function () { if (tip && !document.querySelector('.aviso-flut.is-visivel')) fecha(); }, 300);
})();
