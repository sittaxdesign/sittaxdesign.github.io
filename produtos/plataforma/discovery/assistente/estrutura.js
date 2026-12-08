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
  var CURTO = { 'Certificado digital': 'Certificado', 'Notas de entrada': 'Entradas', 'Notas de saída': 'Saídas', 'Serviço e retenções': 'Serviços', 'DIFAL, ST e Protege': 'DIFAL e ST', 'PIS e Cofins': 'PIS/Cofins', 'DCTFWeb e MIT': 'DCTFWeb', 'Certidões e caixa postal': 'Certidões', 'Guia e envio ao cliente': 'Guia e envio', 'Armazenamento': 'Arquivo' };
  function trilha(tela) {
    var pg = tela.querySelector('.pagina'); if (!pg || !window.MF) return;
    var sid = tela.getAttribute('data-screen'), et = sid === '01-inicio' ? '' : window.MF.etapaDaTela(tela); // as etapas existem por empresa: o Início (visão de todas as empresas) não mostra etapas nem navegação entre elas
    var tb = tela.querySelector('.title-bar-hub'), h1 = tb ? tb.querySelector('h1') : null;
    var voltar = tb ? tb.querySelector('.button-pill-secondary') : null;
    var ajuda = tb ? tb.querySelector('.button-tertiary.icon-only') : null;
    var nome = h1 ? h1.textContent.trim() : '';
    var chave = [sid, et, nome].join('|');
    var linha = pg.querySelector(':scope > .linha-etapas');
    var olHtml = '', ol = false;
    if (linha && linha.__chave === chave) {
      dir(linha, tela);
      // mantém o bloco das etapas logo abaixo das mensagens de topo e antes da página
      var nv = tela.querySelector(':scope > .faixa-etapas');
      if (nv && nv.nextElementSibling !== pg) tela.insertBefore(nv, pg);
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
      // telas fora da esteira: mesmo componente, com voltar habilitado e próxima desabilitada
      var gt = (voltar && voltar.getAttribute('data-goto')) || '01-inicio';
      var lbl = voltar ? (voltar.getAttribute('aria-label') || 'Voltar') : 'Voltar para o Início';
      vb = '<nav class="nav-etapas" data-component="[PROPOSTA] Navegacao-entre-etapas" aria-label="Navegar entre etapas">' +
        '<a class="rodape-voltar bt-ant" href="#' + gt + '" data-goto="' + gt + '" aria-label="' + esc(lbl) + '" title="' + esc(lbl) + '"><span class="icone icone-caret-left" aria-hidden="true"></span></a>' +
        '<span class="ne-atual"><span class="ne-n">Fora da esteira</span><span class="ne-nome">' + esc(nome || 'Tela') + '</span></span>' +
        '<span class="rodape-voltar bt-prox" role="link" aria-disabled="true"><span class="icone icone-caret-right" aria-hidden="true"></span></span></nav>';
    }
    if (et) {
      var ids = Object.keys(window.MF.PENDENTES);
      if (sid === '02-empresa' && nome) h += '<span class="le-emp">' + esc(nome) + '</span><span class="le-sep" aria-hidden="true"></span>';
      var h0 = h; h = '';
      h += '<ol class="le-trilha" aria-label="Etapas">';
      ol = true;
      // primeira etapa: escolher a empresa (é o Início). Concluída assim que uma empresa foi escolhida
      var noInicio = sid === '01-inicio';
      h += '<li class="le-it' + (noInicio ? ' atual pend' : ' feito') + '"' + (noInicio ? ' aria-current="step"' : '') + '><a href="#01-inicio" data-goto="01-inicio"><span class="le-pt" aria-hidden="true">' + (noInicio ? '' : '<svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 6.5l2.3 2.3L9.5 3.5"/></svg>') + '</span><span class="le-n" title="Escolher empresa">Empresa</span></a></li>';
      ids.forEach(function (n, i) {
        var q = window.MF.PENDENTES[n], atual = n === et;
        h += '<li class="le-it' + (atual ? ' atual' : '') + (q ? ' pend' : ' feito') + '"' + (atual ? ' aria-current="step"' : '') + '><a href="#12-etapa-certificado" data-etapa-ir="' + esc(n) + '">' +
          '<span class="le-pt" aria-hidden="true">' + (q ? '' : '<svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 6.5l2.3 2.3L9.5 3.5"/></svg>') + '</span><span class="le-n" title="' + esc(n) + '">' + esc(CURTO[n] || n) + '</span>' + '</a></li>';
      });
      h += '</ol>';
      olHtml = h; h = h0;
    } else if (sid !== '01-inicio') {
      h += '<span class="le-tit">' + esc(nome) + '</span>';
    }
    if (!olHtml && sid !== '01-inicio') h += '<div class="le-dir"></div>';
    tela.__voltar = vb;
    linha.innerHTML = h;
    // bloco das etapas: largura toda, abaixo da mensagem de erro
    var nav = tela.querySelector(':scope > .faixa-etapas');
    if (olHtml) {
      if (!nav) { nav = document.createElement('nav'); nav.className = 'faixa-etapas'; nav.setAttribute('aria-label', 'Etapas da esteira'); nav.setAttribute('data-component', '[PROPOSTA] Etapas-da-esteira'); }
      nav.innerHTML = olHtml + '<div class="le-dir"></div>'; tela.insertBefore(nav, pg);
    } else if (nav) nav.remove();
    linha.__ajuda = '';
    linha.__pers = sid === '02-empresa' ? '<a class="button-secondary size-s style-outline le-pers" data-goto="04-empresa-ajuste" href="#04-empresa-ajuste">Personalizar esteira</a>' : '';
    linha.__dir = '';
    dir(linha, tela);
    var tr = nav && nav.querySelector('.le-trilha'), at = nav && nav.querySelector('.le-it.atual');
    /* todas as etapas cabem na linha; sem rolagem automática */
  }
  // progresso do mês e ajuda ficam à direita da linha
  function dir(linha, tela) {
    var d = tela.querySelector(':scope > .faixa-etapas .le-dir') || linha.querySelector('.le-dir'), pm = tela.querySelector('.navbar .progresso-mes');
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
    tela.querySelectorAll(':scope > .msg-topo, :scope > .faixa-etapas').forEach(function (e) { if (e.offsetParent !== null) b = Math.max(b, e.getBoundingClientRect().bottom); });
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
  function barraTopo(tela) {
    var pg = tela.querySelector(":scope > .pagina"); if (!pg) return;
    var b = tela.querySelector(":scope > .barra-topo");
    var pm = tela.querySelector(".navbar .progresso-mes"), av = tela.querySelector(".navbar .avatar"), vh = tela.__voltar || "";
    var k = vh + "|" + (pm ? 1 : 0);
    if (!b) { b = document.createElement("header"); b.className = "barra-topo"; b.setAttribute("data-component", "[PROPOSTA] Barra-superior"); }
    if (b.__k !== k) {
      b.__k = k;
      b.innerHTML = '<div class="bt-esq"><span class="bt-logo" role="img" aria-label="Sittax"><img src="../../../../assets/logos/sittax/sittax-simbolo.svg" alt="" width="32" height="32"></span></div><div class="bt-centro">' + vh + '</div><div class="bt-dir"><a class="bt-aj" href="#03-config" data-goto="03-config" aria-label="Ajustes"><span class="icone-ajustes" aria-hidden="true"></span><span>Ajustes</span></a><span class="bt-av" aria-label="Usuário">' + (av ? av.textContent : "") + '</span></div>';
      if (pm) { var c = pm.cloneNode(true), t = c.querySelector(".pm-t"); if (t) t.textContent = "78/128 empresas"; b.querySelector(".bt-esq").appendChild(c); }
    }
    var ref = tela.querySelector(":scope > .faixa-etapas") || tela.querySelector(":scope > .msg-topo") || pg;
    if (b.nextElementSibling !== ref || b.parentNode !== tela) tela.insertBefore(b, ref);
    // fixa no rodapé da janela, acompanhando a caixa da tela (a tela pode estar deslocada ou menor que a janela)
    var mapa = document.querySelector(".proto-mapa"), v = mapa && getComputedStyle(mapa).display !== "none" ? mapa.getBoundingClientRect().height : 0;
    var z = tela.getBoundingClientRect().width / tela.offsetWidth || 1, r = tela.getBoundingClientRect();
    b.style.bottom = (v / z) + "px"; b.style.left = (r.left / z) + "px"; b.style.right = ((document.documentElement.clientWidth - r.right) / z) + "px";
  }
  // navegação de etapas: ao rolar, gruda no topo (com margem) e ganha fundo branco
  function gruda(tela) {
    tela.querySelectorAll(".mt-tab .mt-cab").forEach(function (c) {
      var zc = tela.getBoundingClientRect().width / tela.offsetWidth || 1, tp = parseFloat(getComputedStyle(c).top) || 0;
      c.classList.toggle("fixo", window.scrollY > 0 && c.getBoundingClientRect().top <= tp * zc + 0.5);
    });
    var ab = tela.querySelector("#visao-abas");
    if (ab) tela.style.setProperty("--topo-fim", ((ab.getBoundingClientRect().top - tela.getBoundingClientRect().top) / (tela.getBoundingClientRect().width / tela.offsetWidth || 1)) + "px");
    var nav = tela.querySelector(":scope > .faixa-etapas"); if (!nav) { tela.style.setProperty("--nav-h", "0px"); return; }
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
    if (t) t.textContent = a.t; if (d) d.textContent = a.d;
    if (l) {
      l.textContent = a.l; l.setAttribute("data-goto", a.g); l.setAttribute("href", "#" + a.g);
      if (a.e) l.setAttribute("data-etapa-ir", a.e); else l.removeAttribute("data-etapa-ir");
    }
    m.classList.remove("expandida"); var vm = m.querySelector(".ver-mais"); if (vm) vm.textContent = "ver mais";
    pag.querySelector(".pa-n").textContent = (MSGX.i + 1) + " de " + n;
  }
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
      if (!ms.length) { o.classList.add("msg-topo"); tela.insertBefore(o, pg); ms = [o]; } else o.remove();
    });
    if (!ms.length) {
      var src = document.querySelector("[data-screen] > .msg-topo") || document.querySelector("[data-screen] .pagina > .messagebox-horizontal.type-error, [data-screen] .pagina > .messagebox-horizontal.type-alert");
      if (!src) return;
      var c = src.cloneNode(true); c.classList.add("msg-topo"); c.classList.remove("expandida");
      var vm = c.querySelector(".ver-mais"); if (vm) vm.remove();
      c.querySelectorAll(".fechar-msg").forEach(function (x) { x.remove(); });
      tela.insertBefore(c, pg); ms = [c];
    }
    if (!MSGX.lista && ms.length) {
      var m0 = ms[0], t0 = m0.querySelector(".titulo"), d0 = m0.querySelector(".descricao"), l0 = m0.querySelector("a.link:not(.fechar-msg)");
      MSGX.lista = [
        { t: t0 ? t0.textContent.trim() : "", d: d0 ? d0.textContent.trim() : "", l: l0 ? l0.textContent.trim() : "", g: l0 ? l0.getAttribute("data-goto") : "", e: "" },
        { t: "3 certificados vencem em 15 dias", d: "Sem certificado válido a empresa não avança.", l: "Renovar certificados", g: "12-etapa-certificado", e: "Certificado digital" },
        { t: "1 empresa sem acesso", d: "Mercado Boa Vista Ltda: a senha do certificado foi recusada.", l: "Avisar o cliente", g: "12-etapa-certificado", e: "Certificado digital" }
      ];
      MSGX.i = 0;
    }
    ms.forEach(function (m) {
      alertaPagina(m);
      if (m.nextElementSibling !== pg) tela.insertBefore(m, pg);
      if (!m.querySelector(".fechar-msg")) {
        var a = document.createElement("a"); a.className = "link fechar-msg"; a.href = "#"; a.setAttribute("aria-label", "Fechar mensagem"); a.title = "Fechar"; a.innerHTML = '<span class="icone-fechar" aria-hidden="true"></span>';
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
