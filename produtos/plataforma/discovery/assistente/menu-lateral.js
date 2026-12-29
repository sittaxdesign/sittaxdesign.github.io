/* [PROPOSTA] Menu lateral flutuante contextual da Plataforma Sittax (segue as imagens da nova linguagem).
   O menu principal fica na barra superior. Este menu muda com a tela:
   - telas de passo a passo: etapas numeradas (feita em verde, atual em escuro) e, sob a etapa atual, os passos como filhos;
   - demais telas: seções da página (rolam até o bloco), com ícone de linha;
   - abaixo, as ações específicas da tela (mesmos links e data-goto das ações do título). */
(function () {
  var seq = 0;
  var OCULTAR_NA_EMPRESA = true;
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  function id(el) { if (!el.id) el.id = 'mf-' + (++seq); return el.id; }

  var P = {
    check: 'M5 12.5l4.5 4.5L19 7.5', dot: 'M12 16a4 4 0 100-8 4 4 0 000 8z',
    building: 'M4 21V6l8-3 8 3v15M2 21h20M9 10h2M13 10h2M9 14h2M13 14h2M10.5 21v-3h3v3',
    cal: 'M4.5 6.5h15v13h-15zM4.5 10.5h15M8.5 4v4M15.5 4v4',
    sliders: 'M4 7h9M17 7h3M4 17h3M11 17h9M15 5v4M9 15v4',
    receipt: 'M5.5 3.5h13V21l-2.6-1.8-2.2 1.8-2.2-1.8-2.2 1.8-2.2-1.8-1.6 1.2zM9 8.5h6M9 12.5h6',
    spark: 'M12 3.5l1.9 5.1 5.1 1.9-5.1 1.9L12 17.5l-1.9-5.1L5 10.5l5.1-1.9zM18.5 16.5l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7z',
    shield: 'M12 3l7.5 2.8v5.7c0 4.6-3.2 7.9-7.5 9.5-4.3-1.6-7.5-4.9-7.5-9.5V5.8zM9 12l2.2 2.2L15.3 10',
    users: 'M9 11.5a3.2 3.2 0 100-6.4 3.2 3.2 0 000-6.4zM3 20c.2-3.2 2.8-5.2 6-5.2s5.8 2 6 5.2M16 5.4a3.2 3.2 0 010 6M18.5 14.9c1.6.6 2.4 2.3 2.5 4.6',
    list: 'M8 6.5h12M8 12h12M8 17.5h12M4 6.5h.01M4 12h.01M4 17.5h.01'
  };
  function ic(n, s) {
    return '<svg width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="' + (s < 20 ? 2.2 : 1.5) + '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + P[n] + '"/></svg>';
  }
  function iconeDe(t) {
    t = t.toLowerCase();
    if (/empresa/.test(t)) return 'building';
    if (/vencimento|prazo/.test(t)) return 'cal';
    if (/roteiro|rotina|ajuste|passos da/.test(t)) return 'sliders';
    if (/plataforma fez|feito|hoje/.test(t)) return 'check';
    if (/certificado/.test(t)) return 'shield';
    if (/equipe|respons/.test(t)) return 'users';
    if (/tarefa|decis|pr[óo]xim/.test(t)) return 'receipt';
    return 'list';
  }

  function estadoPasso(el) {
    var c = el.classList;
    if (c.contains('ok') || c.contains('feito')) return 'ok';
    if (c.contains('atual') || c.contains('agora') || c.contains('aberto') || c.contains('voce') || c.contains('espera')) return 'atual';
    return '';
  }

  // Etapas planas: trilha (A) e linha do tempo (C)
  function planas(tela) {
    var out = [];
    tela.querySelectorAll('.trilha .t').forEach(function (t) {
      var n = t.querySelector('.n');
      out.push({ el: t, t: t.textContent.replace(n ? n.textContent : '', '').trim(), st: estadoPasso(t) });
    });
    if (!out.length) tela.querySelectorAll('.linha-t').forEach(function (p) {
      var nome = p.querySelector('.nome');
      out.push({ el: p, t: nome ? nome.textContent.trim() : '', st: estadoPasso(p) });
    });
    return out;
  }
  // Etapas com passos filhos (B)
  function fases(tela) {
    var out = [];
    tela.querySelectorAll('.fase').forEach(function (f) {
      var h = f.querySelector('h2'), filhos = [];
      f.querySelectorAll('.linha-passo').forEach(function (p) {
        var nome = p.querySelector('.nome');
        filhos.push({ el: p, t: nome ? nome.textContent.trim() : '', st: estadoPasso(p) });
      });
      var atual = filhos.some(function (x) { return x.st === 'atual'; });
      out.push({ el: f, t: h ? h.textContent.trim() : '', ok: f.classList.contains('completa'), atual: atual, f: filhos });
    });
    var temAtual = out.some(function (x) { return x.atual; });
    if (!temAtual) { for (var i = 0; i < out.length; i++) if (!out[i].ok) { out[i].atual = true; break; } }
    return out;
  }
  function secoes(tela) {
    var out = [], vistos = {};
    var pc = tela.querySelectorAll('.painel-ctx'); // menu contextual: um item por painel
    if (pc.length) { pc.forEach(function (p) { out.push({ el: p, t: p.getAttribute('data-titulo') }); }); return out; }
    tela.querySelectorAll('.pagina h2').forEach(function (h) {
      var t = h.textContent.trim();
      if (!t || vistos[t] || (h.offsetParent === null && !h.closest('.painel-ctx')) || /^próximos vencimentos$/i.test(t)) return;
      vistos[t] = 1;
      out.push({ el: h, t: h.closest('.proxima') ? 'Sua próxima tarefa' : t });
    });
    return out;
  }
  /* Ações da tela: o que dá para fazer nela agora (botões e links de ação visíveis), com rótulo claro */
  var ROT = {
    'começar': 'Começar próxima tarefa', 'roteiro do escritório': 'Ajustar o roteiro do escritório', 'rotina do escritório': 'Ajustar a rotina do escritório',
    'ajustes desta empresa': 'Ajustar só esta empresa', 'restaurar padrão': 'Restaurar o padrão', 'voltar ao recomendado': 'Voltar ao recomendado',
    'abrir o roteiro do escritório': 'Abrir o roteiro do escritório', 'continuar': 'Continuar para o próximo passo', 'voltar': 'Voltar ao passo anterior'
  };
  var IGNORA = /^(abrir|ver empresa|entendi|baixar pdf|mostrar|desfazer|ajuda)$/i;
  function visivel(el) {
    if (el.closest('.menu-trilho, .asst, [hidden]') || el.disabled || el.getAttribute('aria-disabled') === 'true') return false;
    return el.matches('.title-bar-hub .opcoes > a') || el.getClientRects().length > 0;
  }
  /* Empresas com ação pendente por passo (dados fictícios do protótipo) */
  var PENDENTES = { 'Certificado digital': 4, 'Entradas NF-e': 12, 'Saídas NF-e e NFC-e': 9, 'Serviços entrada NFS-e': 3, 'Serviços tomados': 6, 'Serviços saídas NFS-e': 2, 'Serviços prestados': 4, 'Retenções NFS-e': 5, 'EFD-Reinf': 2, 'DCTF Web': 8, 'Apuração ICMS': 7, 'ICMS-ST e DIFAL': 5, 'CBS e IBS': 0, 'Parcelamentos': 1, 'CND e e-CAC': 3, 'Guia e envio': 11, 'Arquivo': 2 };
  /* Outras empresas com pendência por etapa (dados fictícios do protótipo) */
  var EMPR = {
    'Certificado digital': [['Transportadora Rota Sul', 'vence em 9 dias'], ['Clínica Vida Plena', 'vence em 14 dias'], ['Escola Aprender Mais', 'vence em 15 dias'], ['Mercado Boa Vista Ltda', 'senha recusada']],
    'Entradas NF-e': [['Supermercado Dois Irmãos', '3 pendências'], ['Padaria Pão Quente', '1 aviso'], ['Farmácia Central Saúde', '2 avisos']],
    'Saídas NF-e e NFC-e': [['Mercado Boa Vista Ltda', '3 avisos'], ['Auto Peças Santos', '1 nota cancelada'], ['Farmácia Central Saúde', '2 avisos']]
  };
  /* Etapa atual da tela: telas de etapa trazem data-etapa; o passo a passo lê "Passo N de 10"; o início mostra a etapa da próxima tarefa */
  function etapaDaTela(tela) {
    var e = tela.getAttribute('data-etapa'); if (e) return e;
    var ids = Object.keys(PENDENTES), sid = tela.getAttribute('data-screen');
    if (sid === '02-empresa') { var t = tela.querySelector('#txt-prog'), m = t ? t.textContent.split(' ') : []; var n = parseInt(m[1], 10); return ids[n - 1] || ''; }
    if (sid === '01-inicio') return 'Saídas NF-e e NFC-e';
    return '';
  }
  window.MF = { PENDENTES: PENDENTES, etapaDaTela: etapaDaTela, EMPR: EMPR };
  /* Passos do roteiro (telas de Roteiro/Ajustes): cada passo vira item do menu e rola até a linha dele */
  function passosRoteiro(tela) {
    var out = [], vistos = {};
    tela.querySelectorAll('.cfg-linha, .cfg-p, .cfg-l').forEach(function (l) {
      if (l.offsetParent === null) return;
      var n = l.querySelector('.nome') || l.querySelector('.checkbox-label');
      var t = n ? n.textContent.replace(/\s*Fixo\s*$/, '').split(/\s+/).join(' ').trim() : '';
      if (!t || vistos[t]) return; vistos[t] = 1;
      var fz = l.closest('.cfg-fase'), gh = fz ? fz.querySelector('h3') : null;
      out.push({ t: t, off: l.classList.contains('inativa') || l.classList.contains('off'), g: gh ? gh.textContent.trim() : '' });
    });
    return out;
  }
  function acoes(tela) {
    var out = [], vistos = {};
    tela.querySelectorAll('.pagina .button-primary, .pagina .button-secondary, .pagina .select-button-primary, .pagina a.link[data-goto], .msg-topo a.link[data-goto], .pagina .button-tertiary[data-goto]').forEach(function (el) {
      if (!visivel(el) || el.closest('.fila, .mt-lin, .itens, [role="row"]')) return;
      var t = el.textContent.split(/\s+/).join(' ').trim(); if (!t || IGNORA.test(t)) return;
      var k = t.toLowerCase();
      if (el.matches('.msg-topo .link, .messagebox-horizontal .link[data-goto]')) {
        var d = el.closest('.messagebox-horizontal').querySelector('.descricao'), emp = d ? d.textContent.split(':')[0].trim() : '';
        t = emp && /apura/i.test(t) ? t.replace(/^Refazer a apuração$/i, 'Refazer apuração da ' + emp) : t;
      } else if (/^ordenar por/i.test(t)) t = 'Ordenar as próximas ações';
      else if (ROT[k]) t = ROT[k];
      if (vistos[t]) return; vistos[t] = 1;
      out.push({ el: el, t: t, prim: el.matches('.button-primary'), alerta: el.matches('.msg-topo .link') });
    });
    out.sort(function (a, b) { return ((b.alerta ? 2 : 0) + (b.prim ? 1 : 0)) - ((a.alerta ? 2 : 0) + (a.prim ? 1 : 0)); });
    return out;
  }

  /* textos explicativos da tela (mensagens informativas): ficam abaixo do menu, flutuando junto com ele */
  function notas(tela) {
    var out = '', vistos = {};
    if (document.body.classList.contains('lay2')) { // telas enxutas: só as notas marcadas, abaixo do menu
      tela.querySelectorAll('.pagina .nota-menu').forEach(function (n) { var x = n.textContent.trim(); if (x && !vistos[x]) { vistos[x] = 1; out += '<div class="menu-nota" role="note"><span class="icone icone-question-mark" aria-hidden="true"></span><div class="mn-txt">' + x + '</div></div>'; } });
      return out;
    }
    tela.querySelectorAll('.pagina > .messagebox-horizontal.type-info').forEach(function (m) {
      var c = m.querySelector('.container'); if (!c) return;
      m.classList.add('msg-nota');
      var h = c.innerHTML; if (vistos[h]) return; vistos[h] = 1;
      out += '<div class="menu-nota" role="note"><span class="icone icone-question-mark" aria-hidden="true"></span><div class="mn-txt">' + h + '</div></div>';
    });
    return out;
  }
  function constroi(tela) {
    var pl = planas(tela), fs = fases(tela);
    if (document.body.classList.contains('lay2')) { pl = []; fs = []; } // etapas viram a linha do tempo no topo
    var acMenu = '';
    var h = '<aside class="menu-flut' + (pl.length > 8 ? ' denso' : '') + '" aria-label="Menu da tela">';
    if (pl.length) {
      h += '<div class="mf-tit">Etapas</div>';
      pl.forEach(function (e, i) {
        h += '<a class="mf-et ' + e.st + '" href="#" data-filho="' + id(e.el) + '"><span class="mf-n">' + (e.st === 'ok' ? ic('check', 16) : (i + 1)) + '</span><span class="mf-t">' + esc(e.t) + '</span></a>';
      });
    } else if (fs.length) {
      h += '<div class="mf-tit">Etapas</div>';
      fs.forEach(function (e, i) {
        h += '<a class="mf-et ' + (e.ok ? 'ok' : (e.atual ? 'atual' : '')) + '" href="#" data-filho="' + id(e.el) + '"><span class="mf-n">' + (e.ok ? ic('check', 16) : (i + 1)) + '</span><span class="mf-t">' + esc(e.t) + '</span></a>';
        if (e.atual && e.f.length) {
          h += '<div class="mf-sub">';
          e.f.forEach(function (p) {
            h += '<a class="mf-pa ' + p.st + '" href="#" data-filho="' + id(p.el) + '"><span class="mf-pi">' + (p.st === 'ok' ? ic('check', 20) : '') + '</span><span class="mf-t">' + esc(p.t) + '</span></a>';
          });
          h += '</div>';
        }
      });
    } else {
      var etapa = tela.getAttribute('data-etapa') || '';
      var pe = passosRoteiro(tela), inicio = tela.getAttribute('data-screen') === '01-inicio' || !!etapa;
      // Tela inicial e telas de etapa: as etapas do roteiro padrão, com as empresas pendentes de cada uma
      if (!pe.length && inicio) pe = Object.keys(PENDENTES).map(function (n) { return { t: n, off: false, g: '' }; });
      var sc = secoes(tela).filter(function (x) { return !(pe.length && /^passos do roteiro$/i.test(x.t)); });
      var LAY2 = document.body.classList.contains('lay2'), temLinhas = passosRoteiro(tela).length > 0;
      // Estrutura nova: as etapas viram a linha do tempo no topo; aqui entram as outras empresas com pendência na etapa atual
      var ehAjusteEmp = tela.getAttribute('data-screen') === '04-empresa-ajuste';
      if (LAY2 && (!temLinhas || ehAjusteEmp)) {
        var et = etapaDaTela(tela), lista = et ? (EMPR[et] || []) : [];
        if (tela.getAttribute('data-screen') === '02-empresa') lista = lista.filter(function (x) { return !/boa vista/i.test(x[0]); });
        if (tela.getAttribute('data-screen') === '02-empresa' || ehAjusteEmp) {
          // Página da empresa: ações da própria empresa, no lugar da lista de outras empresas
          // Fora das etapas (ajustes, certificado, certidões, arquivo): primeiro item volta para as etapas da empresa
          if (ehAjusteEmp) h += '<a class="mf-it mf-volta" href="#02-empresa" data-goto="02-empresa"><span class="icone icone-caret-left" aria-hidden="true"></span><span class="mf-t">Voltar para etapas</span></a><hr class="mf-sep">';
          else if (tela.getAttribute('data-extra')) h += '<a class="mf-it mf-volta" href="#" data-emp-acao="etapas"><span class="icone icone-caret-left" aria-hidden="true"></span><span class="mf-t">Voltar para etapas</span></a><hr class="mf-sep">';
          var IT = function (rot, acao) { return ehAjusteEmp ? '<a class="mf-it" href="#02-empresa" data-goto="02-empresa" data-emp-acao="' + acao + '"><span class="mf-t">' + rot + '</span></a>' : '<a class="mf-it' + (tela.getAttribute('data-extra') === acao ? ' on' : '') + '" href="#" data-emp-acao="' + acao + '"><span class="mf-t">' + rot + '</span></a>'; };
          // Ações: menu à parte, acima, só nas telas de etapa (fora delas não se aplicam)
          if (!ehAjusteEmp && !tela.getAttribute('data-extra')) acMenu = '<aside class="menu-flut menu-acoes" aria-label="Ações"><div class="mf-tit">Ações</div>' + IT('Enviar arquivos', 'enviar') + IT('Ignorar pendências e avançar', 'ignorar') + '</aside>';
          h += '<div class="mf-tit">Esta empresa</div>';
          h += IT('Ver informações', 'info');
          h += '<a class="mf-it' + (ehAjusteEmp ? ' on' : '') + '" href="#04-empresa-ajuste" data-goto="04-empresa-ajuste"' + (ehAjusteEmp ? ' aria-current="page"' : '') + '><span class="mf-t">Personalizar roteiro</span></a>';
          h += '<hr class="mf-sep"><div class="mf-tit">Documentos</div>';
          h += IT('Certificado digital', 'certificado');
          h += IT('Certidões e caixa postal', 'certidoes');
          h += IT('Arquivo', 'arquivo');
        } else if (et && tela.getAttribute('data-screen') !== '01-inicio') {
          h += '<div class="mf-tit">Empresas em ' + esc(et) + '</div>';
          if (!lista.length) h += '<p class="mf-vazio">Nenhuma outra empresa com pendência.</p>';
          lista.forEach(function (x) { h += '<a class="mf-emp" href="#02-empresa" data-goto="02-empresa"><span class="mf-t">' + esc(x[0]) + '<small>' + esc(x[1]) + '</small></span><span class="icone icone-caret-right mf-seta-d"></span></a>'; });
          if (sc.length) h += '<hr class="mf-sep">';
        }
        pe = []; if (!tela.querySelector('.painel-ctx')) sc = [];
      }
      if (pe.length && !LAY2) { // nas telas enxutas as etapas ficam só na navegação do topo
        // "Etapas": recolhido por padrão; ao expandir, os passos na ordem e no agrupamento da tela de ajustes, cada um com as empresas pendentes de ação
        var aberto = tela.__mfEtapas === undefined ? !!etapa : !!tela.__mfEtapas, grupo = null, pend = 0;
        pe.forEach(function (p) { if (!p.off) pend += PENDENTES[p.t] || 0; });
        h += '<a class="mf-et-tog" href="#" role="button" aria-expanded="' + aberto + '" data-etapas="1"><span class="mf-t">Etapas</span><span class="mf-cont" title="Empresas com ação pendente">' + pend + '</span><span class="icone icone-caret-down mf-seta"></span></a>';
        if (aberto) {
          h += '<div class="mf-lista-et">';
          pe.forEach(function (p) {
            if (p.g && p.g !== grupo) { grupo = p.g; h += '<div class="mf-grp">' + esc(p.g) + '</div>'; }
            var q = p.off ? '' : (PENDENTES[p.t] || 0);
            h += '<a class="mf-ps' + (p.off ? ' off' : '') + (p.t === etapa ? ' atual' : '') + '"' + (p.t === etapa ? ' aria-current="true"' : '') + ' href="#" data-passo="' + esc(p.t) + '"><span class="mf-pn' + (q ? ' tem' : '') + '" title="Empresas com ação pendente">' + (q === '' ? '–' : q) + '</span><span class="mf-t">' + esc(p.t) + '</span></a>';
          });
          h += '</div>';
        }
        if (sc.length) h += '<hr class="mf-sep">';
      }
      if (sc.length) {
        h += '<div class="mf-tit">Nesta página</div>';
        sc.forEach(function (s, i) {
          var on = (tela.__mfOn ? tela.__mfOn === id(s.el) : i === 0);
          h += '<a class="mf-it' + (on ? ' on' : '') + '" href="#" data-rola="' + id(s.el) + '"><span class="mf-t">' + esc(s.t) + '</span></a>';
        });
      }
    }
    var ac = LAY2 ? [] : acoes(tela); // telas enxutas: o menu mantém só as outras empresas
    if (ac.length) {
      if (h.indexOf('mf-tit') > -1 || h.indexOf('mf-et-tog') > -1) h += '<hr class="mf-sep">';
      h += '<div class="mf-tit">Ações da tela</div>';
      ac.forEach(function (a) { h += '<a class="mf-it' + (a.alerta ? ' mf-alerta' : '') + '" href="#" data-aciona="' + id(a.el) + '">' + '<span class="mf-t">' + esc(a.t) + '</span>' + (a.alerta ? ' <span class="tags type-error mf-tag">Urgente</span>' : '') + '</a>'; });
    }
    h = h.replace(/(<hr class="mf-sep">\s*)+$/, ''); // sem linha sobrando no fim do menu
    var seta = function (x) { return x.replace(/(<a class="mf-it(?![^"]*mf-volta)[^"]*"[^>]*>)(<span class="mf-t">[^<]*<\/span>)(<\/a>)/g, '$1$2<span class="icone icone-caret-right mf-seta" aria-hidden="true"></span>$3'); };
    return '<div class="menu-col">' + seta(acMenu) + seta(h) + '</aside>' + notas(tela) + '</div>';
  }

  function monta(tela) {
    var html = constroi(tela);
    if (tela.__mfHtml === html) return;
    tela.__mfHtml = html;
    var tmp = document.createElement('div'); tmp.innerHTML = html;
    if (!tmp.textContent.trim()) { var vz = tela.querySelector('.menu-trilho'); if (vz) vz.remove(); tela.classList.remove('com-menu'); return; } // menu vazio: a tela fica sem menu
    var trilho = tela.querySelector('.menu-trilho');
    if (!trilho) {
      trilho = document.createElement('div');
      trilho.className = 'menu-trilho';
      tela.appendChild(trilho);
    }
    trilho.innerHTML = html;
    // Páginas da empresa: menu guardado e oculto por enquanto (vai para outro local). Para voltar a exibir, deixe OCULTAR_NA_EMPRESA = false
    var oculto = OCULTAR_NA_EMPRESA && document.body.classList.contains('lay2') && /^(02-empresa|04-empresa-ajuste)$/.test(tela.getAttribute('data-screen'));
    trilho.hidden = oculto;
    tela.classList.toggle('com-menu', !oculto);
  }

  // Mensagem de erro/alerta no topo: modelo "wall" do componente. Cola na barra superior, de ponta a ponta da tela; o menu flutuante começa logo abaixo dela
  function posiciona(tela) {
    var pg = tela.querySelector('.pagina'), tr = tela.querySelector('.menu-trilho'); if (!pg || !tr) return;
    var f = pg.firstElementChild;
    while (f && f.classList.contains('messagebox-horizontal') && /type-(error|alert)/.test(f.className) && f.offsetParent !== null) {
      var prox = f.nextElementSibling;
      f.classList.add('msg-topo'); tela.insertBefore(f, pg); f = prox;
    }
    var z = tela.getBoundingClientRect().width / tela.offsetWidth || 1, h = 0;
    tela.querySelectorAll(':scope > .msg-topo').forEach(function (m) { if (m.offsetParent !== null) h += m.getBoundingClientRect().height / z; });
    var lay2 = document.body.classList.contains('lay2'), ln = null;
    if (lay2) [pg.querySelector(':scope > .linha-etapas'), tela.querySelector(':scope > .msg-topo')].forEach(function (e) {
      if (e && e.offsetParent !== null && (!ln || e.getBoundingClientRect().bottom > ln.getBoundingClientRect().bottom)) ln = e;
    });
    if (ln) {
      // as etapas e a linha de cima vão até a borda direita; o menu flutuante começa logo abaixo delas
      tr.style.top = ((ln.getBoundingClientRect().bottom - tela.getBoundingClientRect().top) / z) + 'px';
      tela.classList.toggle('com-msg-topo', !!h);
      return;
    }
    if (!h) { tr.style.top = ''; tela.classList.remove('com-msg-topo'); return; }
    tr.style.top = Math.round((document.body.classList.contains('lay2') ? 0 : 64) + h) + 'px';
    tela.classList.add('com-msg-topo');
  }
  // Progresso do mês: fixo na barra superior, à vista em todas as telas
  function progressoMes() {
    var feitas = 78, total = 120, razao = feitas / total, cor = razao >= 1 ? 'pm-ok' : (razao >= 1 / 3 ? 'pm-medio' : 'pm-baixo'), pct = Math.round(razao * 100);
    document.querySelectorAll('.navbar').forEach(function (nb) {
      if (nb.querySelector('.progresso-mes')) return;
      var dir = nb.querySelector('.dir'); if (!dir) return;
      var el = document.createElement('div');
      el.className = 'progresso-mes tooltip-ancora'; el.tabIndex = 0;
      el.setAttribute('role', 'group');
      el.setAttribute('aria-label', 'Progresso do mês');
      el.innerHTML = '<span class="pm-t">78 empresas</span><span class="chart-progressbar size-m ' + cor + '" role="progressbar" aria-valuemin="0" aria-valuemax="120" aria-valuenow="78" aria-label="78 de 120 empresas prontas este mês"><span class="preenchimento" style="--uso:' + pct + '%"></span></span><span class="tooltip arrow-up" role="tooltip"><span class="seta"></span><span class="box">78 de 120 empresas prontas este mês</span></span>';
      nb.insertBefore(el, dir);
    });
    // evita repetir a mesma informação no corpo da tela
    document.querySelectorAll('.progresso-dia').forEach(function (p) { var r = p.querySelector('.rot'); if (r && /empresas prontas/.test(r.textContent)) p.style.display = 'none'; });
  }
  function todas() { progressoMes(); document.querySelectorAll('[data-screen].is-active').forEach(function (t) { monta(t); posiciona(t); }); }

  /* Ignorar pendências e avançar: resolve os achados em aberto da etapa e segue para a próxima (chamado após a confirmação) */
  window.__ignorarEtapa = function () { if (window.__avancarIgnorando) window.__avancarIgnorando(); setTimeout(todas, 80); };
  document.addEventListener('click', function (e) {
    var ea = e.target.closest('[data-emp-acao]');
    if (ea) {
      e.preventDefault();
      var tl0 = ea.closest('[data-screen]'), tipo = ea.getAttribute('data-emp-acao');
      if (tipo === 'info') { var tb = tl0.querySelector('.title-bar-hub'); if (tb) tb.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
      // 'ignorar' pede confirmação (empresa-extras.js) e só então chama window.__ignorarEtapa
      setTimeout(todas, 80); return;
    }
    var ac = e.target.closest('[data-aciona]');
    if (ac) { e.preventDefault(); var alvo0 = document.getElementById(ac.getAttribute('data-aciona')); if (alvo0) alvo0.click(); setTimeout(todas, 80); return; }
    var tg = e.target.closest('[data-etapas]');
    if (tg) { e.preventDefault(); var tt = tg.closest('[data-screen]'); tt.__mfEtapas = !tt.__mfEtapas; todas(); return; }
    var ps = e.target.closest('[data-passo]');
    if (ps) {
      e.preventDefault();
      var tl = ps.closest('[data-screen]'), nm = ps.getAttribute('data-passo'), lin = null;
      tl.querySelectorAll('.cfg-linha, .cfg-p, .cfg-l').forEach(function (l) { var n = l.querySelector('.nome') || l.querySelector('.checkbox-label'); if (!lin && n && n.textContent.split(/\s+/).join(' ').indexOf(nm) > -1 && l.offsetParent !== null) lin = l; });
      var TELA_ETAPA = { 'Certificado digital': '12-etapa-certificado' };
      if (!lin && TELA_ETAPA[nm] && document.querySelector('[data-screen="' + TELA_ETAPA[nm] + '"]') && tl.getAttribute('data-screen') !== TELA_ETAPA[nm]) { location.hash = TELA_ETAPA[nm]; return; }
      if (lin) { lin.scrollIntoView({ behavior: 'smooth', block: 'center' }); lin.classList.add('destaque-passo'); setTimeout(function () { lin.classList.remove('destaque-passo'); }, 1400); }
      return;
    }
    var a = e.target.closest('[data-rola]'), f = e.target.closest('[data-filho]');
    if (!a && !f) return;
    e.preventDefault();
    var tela = (a || f).closest('[data-screen]');
    if (a) {
      tela.__mfOn = a.getAttribute('data-rola');
      var alvo = document.getElementById(tela.__mfOn), pn = alvo && alvo.closest('.painel-ctx');
      if (pn) selecionaPainel(tela, pn); // telas com menu contextual mostram um item por vez
      else if (alvo) alvo.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      var el = document.getElementById(f.getAttribute('data-filho'));
      if (!el) return;
      if (el.classList.contains('t')) el.click();
      if (el.classList.contains('linha-passo') && !el.classList.contains('aberto')) { var g = el.querySelector('.lp-cab'); if (g) g.click(); }
      var fid = f.getAttribute('data-filho');
      setTimeout(function () { var novo = document.getElementById(fid); if (novo) novo.scrollIntoView({ behavior: 'smooth', block: 'center' }); }, 80);
    }
    todas();
  });
  function selecionaPainel(tela, pn) { tela.querySelectorAll('.painel-ctx').forEach(function (x) { x.classList.toggle('is-sel', x === pn); }); }
  // telas com menu contextual sempre abrem com o primeiro item selecionado (sem tela de aterrissagem)
  function reiniciaPaineis() { document.querySelectorAll('[data-screen]').forEach(function (t) { var p = t.querySelectorAll('.painel-ctx'); if (p.length) { t.__mfOn = null; selecionaPainel(t, p[0]); } }); }
  function inicia() { reiniciaPaineis(); todas(); setInterval(todas, 500); window.addEventListener('hashchange', function () { reiniciaPaineis(); setTimeout(todas, 60); }); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', inicia); else inicia();
})();
