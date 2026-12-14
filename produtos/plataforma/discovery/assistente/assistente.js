/* [PROPOSTA] Assistente da Plataforma Sittax (simulação para validação).
   Não chama IA de verdade: reconhece alguns pedidos por palavras e responde como um agente responderia.
   Configuração por proposta em window.ASSISTENTE = { dicas: {tela: {t, s}}, passo, roteiro, ajustes }. */
(function () {
  var C = window.ASSISTENTE || {}, D = C.dicas || {};
  var E = { pend: 3, notas: false, apurado: false, guia: false, enviado: false, oferta: null, aberto: false, tela: null, ctx: '', ctxEmp: false, etapa: '', feitas: 0, pend0: 3, perfil: null };
  var BARRA = document.body.classList.contains('lay2'); // proposta A: o assistente mora na barra inferior (campo sempre aberto) e a janela de conversa abre acima dela
  var SIMBOLO = (document.querySelector('.navbar .marca') || {}).src || '';
  SIMBOLO = SIMBOLO.replace('sittax-logotipo', 'sittax-simbolo');

  var no = document.createElement('div');
  no.className = 'asst'; no.setAttribute('data-component', '[PROPOSTA] Assistente / Janela de conversa');
  no.innerHTML =
    '<div class="asst-ancora">' +
    '<section class="asst-janela" role="dialog" aria-label="Assistente Sittax">' +
    '<header class="asst-cab"><span class="asst-cab-faisca" aria-hidden="true">✦</span><div class="tit"><b>Assistente<span class="sx"> Sittax</span></b><span>Conhece a rotina do escritório</span></div><span class="asst-ctx" role="status" aria-live="polite"><b class="ct-n"></b></span><button type="button" class="asst-sug" aria-pressed="false"><span class="icone-sug" aria-hidden="true"></span><span class="sg-t">Ocultar sugestões</span></button><button type="button" class="asst-x btn-fechar com-texto" aria-label="Fechar o assistente"><span class="bf-t">Fechar</span><span class="icone-fechar" aria-hidden="true"></span></button></header>' +
    '<div class="asst-ctx-det" hidden></div>' +
    '<div class="asst-msgs" role="log" aria-live="polite"></div>' +
    '<div class="asst-fila"><button type="button" class="fl-nav fl-ant" aria-label="Sugestões anteriores" hidden><span class="icone icone-caret-left" aria-hidden="true"></span></button><div class="asst-chips"></div><button type="button" class="fl-nav fl-prox" aria-label="Próximas sugestões" hidden><span class="icone icone-caret-right" aria-hidden="true"></span></button></div>' +
    '<form class="asst-form"><div class="asst-anexos" hidden></div><button type="button" class="asst-clipe" aria-label="Anexar arquivo" aria-haspopup="menu" aria-expanded="false" title="Anexar"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21.4 11.1l-9.2 9.2a6 6 0 01-8.5-8.5l9.2-9.2a4 4 0 015.7 5.7l-9.2 9.2a2 2 0 01-2.8-2.8l8.5-8.5"/></svg></button><textarea rows="1" placeholder="Pergunte ao assistente sobre notas, apuração ou guias" aria-label="Mensagem para o assistente" autocomplete="off"></textarea><input type="file" class="asst-arquivo" multiple hidden><button type="submit" class="asst-enviar" aria-label="Enviar"><span class="faisca" aria-hidden="true">✦</span>Enviar</button></form>' +
    '<div class="asst-aviso-rodape">O assistente pode errar. Confira os resultados antes de enviar ao cliente.</div>' +
    '</section>' +
    '<button type="button" class="asst-fab" aria-haspopup="dialog"><span class="faisca">✦</span>Assistente<span class="ponto"></span></button>' +
    '</div>';
  var msgs = no.querySelector('.asst-msgs'), chips = no.querySelector('.asst-chips'), form = no.querySelector('form'), campo = form.querySelector('textarea'), arquivo = form.querySelector('.asst-arquivo'), clipe = form.querySelector('.asst-clipe'), anexosEl = form.querySelector('.asst-anexos'), anexos = [];

  /* as sugestões ficam dentro da caixa de mensagens, no fim da conversa; a escolhida fica registrada e as outras somem */
  var filaEl = no.querySelector('.asst-fila'); msgs.appendChild(filaEl);
  function congela(b) {
    if (filaEl.parentNode !== msgs) return;
    var c = filaEl.cloneNode(true), orig = [].slice.call(chips.children);
    c.classList.add('is-escolhida'); c.removeAttribute('hidden');
    [].slice.call(c.querySelector('.asst-chips').children).forEach(function (n, i) { if (n.classList.contains('asst-chip') && orig[i] !== b) n.remove(); });
    c.querySelectorAll('.fl-nav').forEach(function (n) { n.remove(); });
    msgs.insertBefore(c, filaEl); rola();
  }
  if (BARRA) no.classList.add('asst-barra');
  function esc(s) { var d = document.createElement('div'); d.textContent = s; return d.innerHTML; }
  no.querySelector('.asst-cab .tit').insertAdjacentElement('afterend', no.querySelector('.asst-ctx-det')); // a etapa atual fica ao lado do título
  function rola() { msgs.scrollTop = msgs.scrollHeight; }
  function add(cls, html, acoes) {
    var m = document.createElement('div'); m.className = 'asst-m ' + (cls || ''); m.innerHTML = '<div class="t">' + html + '</div>';
    if (acoes && acoes.length) {
      var a = document.createElement('div'); a.className = 'asst-acoes';
      acoes.forEach(function (x, i) {
        var b = document.createElement('button'); b.type = 'button'; b.textContent = x.l; if (i === 0 && !x.sec) b.className = 'prim';
        b.addEventListener('click', function () { a.querySelectorAll('button').forEach(function (y) { y.disabled = true; }); x.fn(); });
        a.appendChild(b);
      });
      m.appendChild(a);
    }
    msgs.insertBefore(m, filaEl); rola(); return m;
  }
  function trabalha(texto, ms, depois) {
    var m = add('', '<span class="asst-trab"><i></i><i></i><i></i><span>' + texto + '</span></span>');
    setTimeout(function () { m.remove(); depois(); }, ms || 1100);
  }
  function ir(tela) { if (tela) location.hash = '#' + tela; }
  function sugestoes(lista) {
    chips.innerHTML = '';
    (lista || []).forEach(function (t) {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'asst-chip'; b.textContent = t;
      b.addEventListener('click', function () { enviar(t); }); chips.appendChild(b);
    });
  }

  /* ---- Agente na barra: a jornada é conduzida por ele ----
     fila() lista o que o agente propõe agora (resolver, seguir, sugerir); a primeira vira o botão do campo e todas aparecem na janela */
  /* etapas do roteiro (nomes longos de MF.PENDENTES); a tabela do Início usa nomes curtos */
  function etapasRoteiro() { return Object.keys((window.MF && window.MF.PENDENTES) || {}); }
  function chaveEtapa(n) { var l = etapasRoteiro(), i = l.indexOf(n); if (i < 0) l.forEach(function (k, x) { if (i < 0 && (k.indexOf(n) === 0 || n.indexOf(k) === 0)) i = x; }); return i; }
  function proxEtapa(n) { var l = etapasRoteiro(), i = chaveEtapa(n); return i >= 0 && i + 1 < l.length ? l[i + 1] : null; }
  function cap(s) { s = String(s || ''); return s.charAt(0).toUpperCase() + s.slice(1); }
  /* tarefas das empresas que seguem o roteiro simples: resolver o que está pendente e avançar de etapa */
  function resolverEtapa() {
    var pr = E.perfil || {};
    trabalha('Resolvendo: ' + (pr.precisa || 'a pendência') + '…', 1300, function () {
      E.pend = 0; E.oferta = 'avancar'; agChave = ''; pintaCtx();
      add('asst-ok', 'Resolvi <b>' + esc(pr.precisa || 'a pendência') + '</b> em <b>' + esc(E.etapa) + '</b> de <b>' + esc(E.ctx) + '</b>. Posso avançar a empresa para a próxima etapa?', [{ l: 'Avançar etapa', fn: avancar }, { l: 'Depois', sec: true, fn: function () { E.oferta = null; add('', 'Combinado, a empresa fica em <b>' + esc(E.etapa) + '</b>.'); } }]);
    });
  }
  function avancar() {
    var prox = proxEtapa(E.etapa), nome = E.ctx;
    trabalha('Concluindo ' + E.etapa + '…', 1100, function () {
      E.oferta = null; E.pend = 0; E.pend0 = 0;
      if (prox) { var antes = E.etapa; E.etapa = prox; E.feitas = Math.min(10, (E.feitas || 0) + 1); add('asst-ok', 'Concluí <b>' + esc(antes) + '</b> de <b>' + esc(nome) + '</b>. A empresa está agora em <b>' + esc(prox) + '</b>.'); }
      else { E.feitas = 10; E.etapa = 'Concluída'; add('asst-ok', '<b>' + esc(nome) + '</b> concluiu todas as etapas deste mês.'); }
      agChave = ''; pintaCtx();
    });
  }
  /* o agente guarda, por empresa, a etapa em que ela está e o que falta, e só sugere o que faz sentido nesse ponto */
  function fila() {
    var l = [], pr = E.perfil || {};
    if (E.ctxEmp) {
      if (/boa vista/i.test(E.ctx)) {
        if (E.pend > 0 && !E.notas) l.push({ tipo: 'Resolver', c: 'Conferir as notas de saída', t: 'Conferir as 312 notas de saída e resolver os avisos de ' + E.ctx, fn: conferirNotas });
        else if (E.pend > 0) l.push({ tipo: 'Resolver', c: 'Resolver ' + E.pend + ' avisos', t: 'Aplicar as sugestões da plataforma nos ' + E.pend + ' avisos das notas de saída', fn: function () { resolvePend(); } });
        if (!E.apurado) l.push({ tipo: 'Seguir', c: 'Fazer a apuração', t: 'Fazer a apuração de dezembro' + (E.pend > 0 ? ' (resolvo os avisos antes)' : ''), fn: apurar });
        else if (!E.guia) l.push({ tipo: 'Seguir', c: 'Gerar as guias', t: 'Gerar as guias da apuração', fn: gerarGuia });
        else if (!E.enviado) l.push({ tipo: 'Seguir', c: 'Enviar ao cliente', t: 'Enviar as guias ao cliente', fn: enviarCliente });
        else l.push({ tipo: 'Seguir', c: 'Próxima empresa', t: 'Empresa concluída: seguir para a próxima da fila', fn: function () { ir('01-inicio'); } });
      } else if (E.etapa === 'Concluída') {
        l.push({ tipo: 'Seguir', c: 'Próxima empresa', t: E.ctx + ' concluiu o mês: seguir para a próxima da fila', fn: function () { ir('01-inicio'); } });
      } else if (E.pend > 0) {
        l.push({ tipo: 'Resolver', c: 'Resolver pendência', t: E.etapa + ': ' + pr.precisa.charAt(0).toLowerCase() + pr.precisa.slice(1), fn: resolverEtapa });
      } else {
        var rev = /pronta para revisar/i.test(pr.sit || '') && /ok final/i.test(pr.precisa || '');
        l.push({ tipo: 'Seguir', c: rev ? 'Dar o ok final' : 'Concluir etapa', t: (rev ? 'Dar o ok final em ' : 'Concluir ') + E.etapa + ' e avançar para ' + (proxEtapa(E.etapa) || 'a conclusão'), fn: avancar });
      }
    } else if (E.tela === '01-inicio') {
      l.push({ tipo: 'Resolver', c: 'Refazer a apuração da Auto Peças Santos', t: 'Auto Peças Santos: uma nota foi cancelada depois da apuração e é preciso refazê-la', fn: function () { ir('02-empresa'); } });
      l.push({ tipo: 'Seguir', c: 'Abrir a Mercado Boa Vista', t: 'Sua próxima tarefa: Mercado Boa Vista Ltda, notas de saída com 3 avisos', fn: function () { ir('02-empresa'); } });
    } else {
      l.push({ tipo: 'Sugestão', c: 'Personalizar uma empresa', t: 'Ajustar o roteiro só para uma empresa, sem mudar a do escritório', fn: function () { ir('04-empresa-ajuste'); } });
    }
    if (!E.lembrar) l.push({ tipo: 'Sugestão', c: 'Lembrar do certificado', t: 'O certificado da Transportadora Rota Sul vence em 9 dias: posso avisar você amanhã', fn: function () { E.lembrar = true; add('asst-ok', 'Combinado, aviso você amanhã sobre o certificado da <b>Transportadora Rota Sul</b>.'); } });
    l.push({ tipo: 'Sugestão', c: 'Explicar este passo', t: 'Explicar o que fazer neste passo', fn: explicaTela });
    return l;
  }
  var agChave = '';
  function atualizaAgente(forca) {
    if (!BARRA) return;
    var l = fila(), ch = [E.ctx, E.etapa, E.feitas, E.pend, E.tela, E.notas, E.apurado, E.guia, E.enviado, E.lembrar].join('|');
    if (!forca && ch === agChave) return;
    agChave = ch; no.__fila = l; pintaCtx();
    chips.innerHTML = '';
    l.forEach(function (x, i) {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'asst-chip tarefa' + (i === 0 ? ' prim' : '');
      var tk = x.tipo.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''), gl = { resolver: '!', seguir: '→', sugestao: '✦' }[tk] || '•';
      b.innerHTML = '<span class="ic ic-' + tk + '" aria-hidden="true">' + gl + '</span><span class="cx"><span class="tp tp-' + tk + '">' + x.tipo + '</span><span class="tx">' + esc(x.t) + '</span></span><span class="go" aria-hidden="true">→</span>';
      b.addEventListener('click', function () { congela(b); abre(true); x.fn(); }); chips.appendChild(b);
    });
  }
  /* linha de contexto da empresa: etapa atual e o que está pendente */
  function descCtx() {
    var pr = E.perfil || {};
    var pend = E.pend > 0 ? (/boa vista/i.test(E.ctx) ? E.pend + ' avisos nas notas de saída' : (pr.precisa || 'pendência')) : '';
    if (!pend && /ok final/i.test(pr.precisa || '') && chaveEtapa(E.etapa) === chaveEtapa(pr.etapa || '')) pend = pr.precisa;
    return { etapa: E.etapa, n: Math.min(10, (E.feitas || 0) + 1), pend: pend };
  }
  function pintaCtx() {
    var det = no.querySelector('.asst-ctx-det'); if (!det) return;
    if (!E.ctxEmp) { det.hidden = true; return; }
    var d = descCtx(); det.hidden = false;
    det.innerHTML = '<span><span class="cd-r">Etapa atual</span> <b>' + esc(d.etapa) + '</b>' + (d.etapa === 'Concluída' ? '' : ' <span class="cd-n">(' + d.n + ' de 10)</span>') + '</span>';
  }
  /* navegação da fila de sugestões: setas aparecem quando há mais cartões do que cabem */
  var flAnt = no.querySelector('.fl-ant'), flProx = no.querySelector('.fl-prox'), btnSug = no.querySelector('.asst-sug');
  function setasFila() {
    var max = chips.scrollWidth - chips.clientWidth;
    flAnt.hidden = !(max > 2 && chips.scrollLeft > 2); flProx.hidden = !(max > 2 && chips.scrollLeft < max - 2);
  }
  function rolaFila(d) { chips.scrollBy({ left: d * Math.max(chips.clientWidth * .8, 280), behavior: 'smooth' }); }
  flAnt.addEventListener('click', function () { rolaFila(-1); }); flProx.addEventListener('click', function () { rolaFila(1); });
  chips.addEventListener('scroll', setasFila); window.addEventListener('resize', setasFila); setInterval(setasFila, 500);
  /* recolher e mostrar de novo as sugestões */
  function pintaSug() { var oc = no.classList.contains('is-conversa'); btnSug.setAttribute('aria-pressed', oc ? 'true' : 'false'); btnSug.querySelector('.sg-t').textContent = oc ? 'Mostrar sugestões' : 'Ocultar sugestões'; }
  btnSug.addEventListener('click', function () { transita(function () { no.classList.toggle('is-conversa'); }); pintaSug(); setTimeout(setasFila, 60); });
  setInterval(pintaSug, 400);
  var agChave = '';
  function atualizaAgente(forca) {
    if (!BARRA) return;
    var l = fila(), ch = [E.ctx, E.tela, E.pend, E.notas, E.apurado, E.guia, E.enviado, E.lembrar].join('|');
    if (!forca && ch === agChave) return;
    agChave = ch; no.__fila = l;
    chips.innerHTML = '<div class="asst-fila-tit">O que o agente propõe agora</div>';
    l.forEach(function (x, i) {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'asst-chip tarefa' + (i === 0 ? ' prim' : '');
      var tk = x.tipo.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''), gl = { resolver: '!', seguir: '→', sugestao: '✦' }[tk] || '•';
      b.innerHTML = '<span class="ic ic-' + tk + '" aria-hidden="true">' + gl + '</span><span class="cx"><span class="tp tp-' + tk + '">' + x.tipo + '</span><span class="tx">' + esc(x.t) + '</span></span><span class="go" aria-hidden="true">→</span>';
      b.addEventListener('click', function () { congela(b); abre(true); x.fn(); }); chips.appendChild(b);
    });
  }
  /* o campo vive na barra inferior da tela ativa (a barra é recriada por tela) */
  function acopla(tela) {
    if (!BARRA) return;
    var slot = tela.querySelector(':scope > .barra-topo .bt-asst');
    if (slot && form.parentNode !== slot) slot.appendChild(form);
  }

  /* ---- Ações que o assistente executa ---- */
  function conferirNotas() {
    if (E.notas) { add('asst-ok', 'As notas já foram conferidas neste mês. Restam <b>' + E.pend + ' avisos</b> nas notas de saída.'); return; }
    trabalha('Conferindo as 312 notas de saída…', 1300, function () {
      E.notas = true;
      add('asst-aviso', '<b>Conferência concluída.</b> 309 notas estão certas. <b>' + (E.pend0 || E.pend) + ' notas</b> têm imposto diferente do esperado e precisam da sua decisão.', [
        { l: 'Aplicar as sugestões', fn: function () { resolvePend(); } },
        { l: 'Abrir o passo', sec: true, fn: function () { ir(C.passo); add('', 'Abri o passo <b>Notas de saída</b>.'); } }
      ]);
      E.oferta = 'resolve';
    });
  }
  function resolvePend(depois) {
    trabalha('Aplicando as sugestões da plataforma…', 1200, function () {
      E.pend = 0; E.notas = true;
      add('asst-ok', 'Pronto: resolvi os <b>' + (E.pend0 || 3) + ' avisos</b> com as sugestões (CFOP mantido e 1 nota reclassificada). Tudo ficou registrado no histórico da empresa.');
      E.oferta = null; if (depois) depois();
    });
  }
  function apurar() {
    if (E.apurado) { add('asst-ok', 'A apuração de dezembro já foi feita: <b>ICMS a pagar R$ 18.420,35</b>.', [{ l: 'Gerar a guia', fn: gerarGuia }]); return; }
    if (E.pend > 0) {
      add('asst-aviso', 'Ainda não consigo apurar: há <b>' + E.pend + ' avisos</b> nas notas de saída e a apuração sairia errada. Posso <b>aplicar as sugestões e apurar em seguida</b>. Confirma?', [
        { l: 'Sim, resolva e apure', fn: function () { resolvePend(realApurar); } },
        { l: 'Abrir o passo', sec: true, fn: function () { ir(C.passo); } }
      ]);
      E.oferta = 'resolve+apura'; return;
    }
    realApurar();
  }
  function realApurar() {
    trabalha('Calculando ICMS e DIFAL…', 1600, function () {
      E.apurado = true; E.oferta = 'guia'; E.etapa = 'Guia e envio ao cliente'; E.feitas = 9; pintaCtx();
      add('asst-ok', '<b>Apuração concluída.</b><ul><li>ICMS a pagar: R$ 18.420,35</li><li>DIFAL: R$ 1.208,10</li></ul>Quer que eu gere as guias?', [
        { l: 'Gerar as guias', fn: gerarGuia }, { l: 'Depois', sec: true, fn: function () { E.oferta = null; add('', 'Combinado. É só pedir quando quiser.'); } }
      ]);
    });
  }
  function gerarGuia() {
    if (!E.apurado) {
      add('asst-aviso', 'A guia depende da apuração, que ainda não foi feita. Posso <b>apurar e gerar a guia</b> em sequência. Confirma?', [{ l: 'Sim, apure e gere', fn: function () { E.oferta = 'apura+guia'; apurar(); } }]);
      E.oferta = 'apura+guia'; return;
    }
    trabalha('Gerando as guias…', 1000, function () {
      E.guia = true; E.oferta = 'enviar';
      add('asst-ok', '<b>Guias geradas.</b>' +
        '<div class="asst-arq">📄 Guia-ICMS-12-2026.pdf<span>R$ 18.420,35</span></div>' +
        '<div class="asst-arq">📄 Guia-DIFAL-12-2026.pdf<span>R$ 1.208,10</span></div>' +
        'Quer que eu envie ao cliente?', [{ l: 'Enviar ao cliente', fn: enviarCliente }, { l: 'Só revisar', sec: true, fn: function () { E.oferta = null; add('', 'Certo, ficam salvas em Documentos.'); } }]);
    });
  }
  function enviarCliente() {
    if (!E.guia) { gerarGuia(); return; }
    trabalha('Enviando por e-mail…', 900, function () {
      E.enviado = true; E.oferta = null; E.etapa = 'Concluída'; E.feitas = 10; pintaCtx();
      add('asst-ok', 'Enviei as guias para <b>contato@' + String(E.ctx || 'cliente').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/s+(ltda|me|sa|epp)/g, '').replace(/[^a-z0-9]+/g, '') + '.com.br</b>. O passo <b>Guias e envio ao cliente</b> foi marcado como feito.');
    });
  }
  function explicaTela() {
    var d = D[E.tela] || D['01-inicio'];
    if (d) add('asst-dica', '<span class="rot">Dica</span>' + d.t);
  }

  /* ---- Entendimento do pedido ---- */
  function responde(t) {
    var s = t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
    var sim = /^(sim|pode|ok|isso|claro|confirmo|vai la)\b/.test(s) && s.split(/\s+/).length <= 4, nao = /^(nao|cancela|deixa|depois)\b/.test(s);
    if (sim && E.oferta) {
      var o = E.oferta; E.oferta = null;
      if (o === 'resolve') return resolvePend();
      if (o === 'resolve+apura') return resolvePend(realApurar);
      if (o === 'apura+guia') return apurar();
      if (o === 'guia') return gerarGuia();
      if (o === 'enviar') return enviarCliente();
      if (o === 'avancar') return avancar();
    }
    if (nao) { E.oferta = null; return add('', 'Tudo bem, não fiz nada. Se precisar, é só pedir.'); }
    if (/(pagar|pague|pagamento|transfer|exclu|apag|delet|senha|renov)/.test(s))
      return add('asst-aviso', 'Isso eu <b>não consigo fazer</b>: não pago guias, não apago dados nem mexo em senhas e certificados. Posso <b>gerar a guia, enviar ao cliente</b> e avisar o vencimento. Quer que eu gere a guia?', [{ l: 'Gerar a guia', fn: gerarGuia }]);
    if (/(confer|valid|revis).*(nota)|nota.*(confer)|^confer/.test(s)) return conferirNotas();
    if (/(apur|calcul)/.test(s)) return apurar();
    if (/(enviar|mandar|manda).*(cliente)|envie/.test(s)) return enviarCliente();
    if (/(guia|documento|relatorio|pdf|boleto|das\b)/.test(s)) return gerarGuia();
    if (/(roteiro|rotina|ordem|etapa|desligar|pular)/.test(s))
      return add('', 'A ' + (C.rotulo || 'roteiro') + ' é do <b>escritório</b> e vale para todas as empresas. Só abro a tela, a alteração é sua.', [
        { l: 'Abrir a configuração do escritório', fn: function () { ir(C.roteiro); } },
        { l: 'Ajustar só esta empresa', sec: true, fn: function () { ir(C.ajustes); } }]);
    if (/(difal|protege|\bst\b|substituicao)/.test(s))
      return add('asst-dica', '<span class="rot">O que é</span>O <b>DIFAL</b> é a diferença de alíquota nas vendas para outro estado. A <b>ST</b> (substituição tributária) antecipa o imposto de toda a cadeia, e o <b>Protege</b> vale para quem tem benefício fiscal em Goiás. A plataforma calcula os três e você só confere.');
    if (/(certificado)/.test(s)) return add('asst-dica', '<span class="rot">O que é</span>O <b>certificado digital</b> é a chave que deixa a plataforma buscar notas e transmitir declarações. O da Transportadora Rota Sul vence em 9 dias. Eu não renovo, mas posso avisar você de novo amanhã.');
    if (/(ajuda|duvida|como|o que|nao sei|explica|dica|proximo|agora|fazer)/.test(s)) return explicaTela();
    add('asst-aviso', 'Não consegui executar isso. Tentei entender como um pedido de <b>conferir, apurar, gerar documento ou explicar</b> e não achei. Pode reformular? Por exemplo:', [
      { l: 'Conferir as notas', sec: true, fn: conferirNotas }, { l: 'Fazer a apuração', sec: true, fn: apurar }, { l: 'Explicar este passo', sec: true, fn: explicaTela }]);
  }

  /* ---- Anexos: menu com o que dá para enviar; o arquivo é escolhido no computador ---- */
  var TIPOS = [
    { r: 'Notas fiscais', d: 'XML de NF-e, NFC-e, NFS-e e CT-e', acc: '.xml', i: '</>' },
    { r: 'Planilhas', d: 'XLSX ou CSV, para importar dados', acc: '.xlsx,.xls,.csv', i: '▦' },
    { r: 'PDFs e guias', d: 'Guias, recibos, certidões e relatórios', acc: '.pdf', i: '▤' },
    { r: 'Imagens', d: 'Fotos e capturas de tela, para explicar um problema', acc: 'image/*', i: '▣' },
    { r: 'Outros arquivos', d: 'Qualquer documento da rotina do escritório', acc: '', i: '+' }
  ];
  var menuAnx = document.createElement('div'); menuAnx.className = 'asst-menu-anx'; menuAnx.setAttribute('role', 'menu'); menuAnx.hidden = true;
  menuAnx.innerHTML = '<div class="mn-tit">Anexar ao chat</div>' + TIPOS.map(function (t, i) { return '<button type="button" role="menuitem" data-i="' + i + '"><span class="mn-ic" aria-hidden="true">' + esc(t.i) + '</span><span class="mn-tx"><b>' + esc(t.r) + '</b><small>' + esc(t.d) + '</small></span></button>'; }).join('');
  no.appendChild(menuAnx);
  function fechaMenu() { menuAnx.hidden = true; clipe.setAttribute('aria-expanded', 'false'); }
  window.addEventListener('popover-abriu', function (e) { if (e.detail !== 'anx') fechaMenu(); });
  clipe.addEventListener('click', function () { var v = menuAnx.hidden; if (v) window.dispatchEvent(new CustomEvent('popover-abriu', { detail: 'anx' })); menuAnx.hidden = !v; clipe.setAttribute('aria-expanded', v ? 'true' : 'false'); posiciona(); });
  menuAnx.addEventListener('click', function (e) { var b = e.target.closest('button[data-i]'); if (!b) return; var t = TIPOS[+b.getAttribute('data-i')]; arquivo.accept = t.acc; fechaMenu(); arquivo.value = ''; arquivo.click(); });
  document.addEventListener('pointerdown', function (e) { if (!menuAnx.hidden && !menuAnx.contains(e.target) && !clipe.contains(e.target)) fechaMenu(); }, true);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') fechaMenu(); });
  function pintaAnexos() {
    anexosEl.hidden = !anexos.length; anexosEl.innerHTML = '';
    anexos.forEach(function (n, i) { var c = document.createElement('span'); c.className = 'asst-anx'; c.innerHTML = '<span class="an">' + esc(n) + '</span><button type="button" aria-label="Remover ' + esc(n) + '">×</button>'; c.querySelector('button').addEventListener('click', function () { anexos.splice(i, 1); pintaAnexos(); ajusta(); campo.focus(); }); anexosEl.appendChild(c); });
  }
  arquivo.addEventListener('change', function () { Array.prototype.forEach.call(arquivo.files, function (f) { anexos.push(f.name); }); pintaAnexos(); ajusta(); campo.focus(); });
  /* o campo cresce para baixo da linha: o texto quebra ao chegar no fim da largura (até 5 linhas) */
  function ajusta() { campo.style.height = 'auto'; campo.style.height = Math.min(campo.scrollHeight, 120) + 'px'; }
  campo.addEventListener('input', ajusta);
  campo.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); form.requestSubmit(); } });
  function recebeuAnexos(an) {
    var n = an.length, xml = an.some(function (x) { return /.xml$/i.test(x); }), plan = an.some(function (x) { return /.(xlsx?|csv)$/i.test(x); });
    trabalha('Lendo ' + (n > 1 ? n + ' arquivos' : 'o arquivo') + '…', 1200, function () {
      add('asst-ok', 'Recebi <b>' + esc(an.join(', ')) + '</b>.' + (xml ? ' Parecem notas fiscais: posso importar e conferir com as notas da apuração.' : plan ? ' É uma planilha: posso ler as colunas e importar os dados na empresa.' : ' Posso guardar em Documentos da empresa e usar na conferência.'), [
        { l: xml ? 'Importar e conferir' : 'Usar na conferência', fn: conferirNotas }, { l: 'Só guardar', sec: true, fn: function () { add('', 'Guardei em <b>Documentos</b> da empresa.'); } }]);
    });
  }
  function enviar(texto) {
    texto = (texto || '').trim(); var an = anexos.slice(); if (!texto && !an.length) return;
    var m = document.createElement('div'); m.className = 'asst-m eu'; m.textContent = texto;
    an.forEach(function (n) { var c = document.createElement('span'); c.className = 'asst-anx eu'; c.textContent = '📎 ' + n; m.appendChild(c); });
    msgs.insertBefore(m, filaEl); rola();
    campo.value = ''; anexos = []; pintaAnexos(); ajusta();
    if (BARRA) { abre(true); no.classList.add('is-conversa'); if (!no.classList.contains('is-grande')) transita(function () { no.classList.add('is-grande'); }); } // ao enviar, a janela passa a ocupar 1/3 da tela
    expande(); setTimeout(function () { if (an.length) recebeuAnexos(an); else responde(texto); }, 350);
  }
  form.addEventListener('submit', function (e) { e.preventDefault(); e.stopPropagation(); enviar(campo.value); });
  ['click', 'keydown', 'keyup'].forEach(function (ev) { form.addEventListener(ev, function (e) { e.stopPropagation(); }); });
  ['click', 'keydown', 'keyup'].forEach(function (ev) { no.addEventListener(ev, function (e) { e.stopPropagation(); }); });

  var tempo = null;
  /* muda o tamanho da janela com transição suave (altura e largura) */
  var jan = no.querySelector('.asst-janela'), fimT = null;
  function transita(mudar) {
    var reduz = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches, h0 = jan.offsetHeight, w0 = jan.offsetWidth;
    mudar();
    var h1 = jan.offsetHeight, w1 = jan.offsetWidth;
    if (reduz || !h0 || (h0 === h1 && w0 === w1)) return;
    clearTimeout(fimT);
    jan.style.transition = 'none'; jan.style.height = h0 + 'px'; jan.style.width = w0 + 'px'; void jan.offsetHeight;
    jan.style.transition = 'height .45s cubic-bezier(.22,1,.36,1), width .45s cubic-bezier(.22,1,.36,1)';
    jan.style.height = h1 + 'px'; jan.style.width = w1 + 'px';
    fimT = setTimeout(function () { jan.style.transition = jan.style.height = jan.style.width = ''; rola(); }, 480);
  }
  /* recolhimento: ampliado sem uso (10 s) ou clique fora -> reduzido; reduzido sem uso (5 s) -> botão */
  var compactoMs = 10000;
  function vigia() {
    clearTimeout(tempo);
    if (BARRA || !E.aberto) return; // na barra a janela só fecha por clique fora ou no ×
    tempo = setTimeout(no.classList.contains('is-compacto') ? paraBotao : recolhe, no.classList.contains('is-compacto') ? compactoMs : 10000);
  }
  function paraBotao() {
    if (document.activeElement === campo || campo.value) { tempo = setTimeout(paraBotao, 3000); return; }
    abre(false); no.querySelector('.ponto').style.display = '';
  }
  function recolhe() {
    if (!E.aberto || no.classList.contains('is-compacto')) return;
    transita(function () { no.classList.add('is-compacto'); no.classList.remove('is-sugestoes'); });
    compactoMs = 3000; vigia();
  }
  function expande() { transita(function () { no.classList.remove('is-compacto', 'is-sugestoes'); }); rola(); vigia(); }
  var autoAberto = false;
  function abre(v, semFoco) {
    if (v) { terminaIntro(); expande(); }
    autoAberto = !!(v && semFoco);
    var estavaAberto = E.aberto; E.aberto = v; no.classList.toggle('is-aberto', v); if (!v) { clearTimeout(tempo); no.classList.remove('is-conversa'); if (estavaAberto) window.dispatchEvent(new Event('assistente-fechou')); }
    if (v) { if (!semFoco) setTimeout(function () { campo.focus(); }, 50); no.querySelector('.ponto').style.display = 'none'; }
  }
  no.querySelector('.asst-fab').addEventListener('click', function () { abre(true); });
  no.querySelector('.asst-x').addEventListener('click', function () { abre(false); });

  /* ---- Acompanha a tela ativa: move a janela e mostra a dica do momento ---- */
  function telaAtiva() {
    var ss = document.querySelectorAll('[data-screen]');
    for (var i = 0; i < ss.length; i++) if (ss[i].offsetParent !== null || getComputedStyle(ss[i]).display !== 'none') return ss[i];
    return null;
  }
  /* contexto: o assistente sempre mostra em qual empresa (ou visão) está trabalhando; cada empresa tem o seu andamento */
  var CAMPOS = ['pend', 'pend0', 'notas', 'apurado', 'guia', 'enviado', 'oferta', 'etapa', 'feitas', 'perfil'], ESTADOS = {}, ctxEl = no.querySelector('.asst-ctx');
  function ctxDe(id) {
    if (id === '01-inicio') return { t: 'Todas as empresas', r: 'Visão', emp: false };
    if (id === '03-config') return { t: 'Roteiro do escritório', r: 'Escopo', emp: false };
    if (id === '05-escritorio') return { t: 'Escritório', r: 'Escopo', emp: false };
    var h = document.querySelector('[data-screen="02-empresa"] .title-bar-hub h1');
    return { t: (h && h.textContent.trim()) || 'Empresa', r: 'Empresa', emp: true };
  }
  /* a tabela do Início guarda, por empresa, a etapa em que está e o que precisa */
  function perfilDe(nome) {
    var out = null;
    document.querySelectorAll('[data-screen="01-inicio"] #visao-linhas .mt-lin').forEach(function (r) {
      var c = r.children; if (out || c.length < 4 || (c[0].textContent || '').trim().indexOf(nome) !== 0) return;
      var m = (c[3].textContent || '').match(/(\d+)\/10\s*\(([^)]+)\)/);
      out = { sit: (c[1].textContent || '').trim(), precisa: (c[2].textContent || '').trim(), etapa: m ? m[2].trim() : 'Notas de saída', feitas: m ? parseInt(m[1], 10) : 1 };
    });
    return out;
  }
  function estadoInicial(nome) {
    var p = perfilDe(nome) || { sit: '', precisa: '', etapa: 'Notas de saída', feitas: 1 };
    var longa = etapasRoteiro()[chaveEtapa(p.etapa)] || p.etapa;
    var num = (p.precisa.match(/(\d+)\s+(avisos?|pendências?|notas?)/) || [])[1];
    var pend = /nada por enquanto|ok final/i.test(p.precisa) ? 0 : num ? parseInt(num, 10) : (/precisa|urgente/i.test(p.sit) ? 1 : 0);
    if (/boa vista/i.test(nome)) pend = 3;
    return { pend: pend, pend0: pend, notas: false, apurado: false, guia: false, enviado: false, oferta: null, etapa: longa, feitas: p.feitas, perfil: p };
  }
  function ctxSync(id) {
    var c = ctxDe(id); if (c.t === E.ctx) return;
    var primeira = !E.ctx;
    if (E.ctx) { var s = {}; CAMPOS.forEach(function (k) { s[k] = E[k]; }); ESTADOS[E.ctx] = s; }
    var d = ESTADOS[c.t] || (c.emp ? estadoInicial(c.t) : { pend: 0, pend0: 0, notas: false, apurado: false, guia: false, enviado: false, oferta: null, etapa: '', feitas: 0, perfil: null });
    CAMPOS.forEach(function (k) { E[k] = d[k]; }); E.ctx = c.t; E.ctxEmp = c.emp;
    ctxEl.querySelector('.ct-n').textContent = c.t; ctxEl.classList.toggle('ct-emp', c.emp);
    campo.placeholder = c.emp ? 'Pergunte ao assistente sobre ' + c.t : id === '01-inicio' ? 'Pergunte ao assistente sobre qualquer empresa' : 'Pergunte ao assistente sobre o roteiro do escritório';
    agChave = ''; pintaCtx();
    if (!primeira) { var dd = c.emp ? descCtx() : null; add('asst-ctx-msg', 'Agora em <b>' + esc(c.t) + '</b>' + (dd ? ' · etapa <b>' + esc(dd.etapa) + '</b> · ' + (dd.pend ? 'pendente: ' + esc(dd.pend) : 'sem pendências') : '')); }
  }
  function sync() {
    var s = telaAtiva(); if (!s) return;
    var id = s.getAttribute('data-screen');
    if (no.parentNode !== s) s.appendChild(no);
    acopla(s);
    if (BARRA) ctxSync(id);
    if (id !== E.tela) {
      E.tela = id; var d = D[id];
      if (id === '01-inicio') { if (!E.aberto && typeof iniciaIntro === 'function') iniciaIntro(); } // primeira vez na tela inicial
      else if (typeof terminaIntro === 'function' && no.classList.contains('is-intro')) { terminaIntro(); } // saiu da inicial no meio da animação
      if (BARRA) {
        atualizaAgente(true);
      } else {
        if (d) { add('asst-dica', '<span class="rot">Dica para esta tela</span>' + d.t); sugestoes(d.s); }
        else sugestoes(['Faça a conferência das notas', 'Faça a apuração agora']);
        if (!E.aberto) no.querySelector('.ponto').style.display = '';
      }
    }
    atualizaAgente();
  }
  /* entrada: depois da tela, aparece o botão (só com borda), a borda se desenha, o botão se preenche e só então expande
     para a janela reduzida com o campo de texto; sem uso em 20 s vira botão flutuante */
  var intro = [];
  function passo(fn, ms) { intro.push(setTimeout(fn, ms)); }
  function terminaIntro() { intro.forEach(clearTimeout); intro = []; no.classList.remove('is-intro', 'i1', 'i2'); }
  /* a animação de entrada só acontece na tela inicial; nas outras telas o botão fica parado e o assistente só reage à interação */
  var introFeita = BARRA; // na barra não há botão nem animação de entrada
  E.aberto = false;
  function iniciaIntro() {
    if (introFeita) return; introFeita = true;
    no.classList.add('is-intro');
    passo(function () { no.classList.add('i1'); }, 1500);
    passo(function () { no.classList.add('i2'); }, 2250);
    passo(abreReduzido, 5250);
  }
  var t0 = telaAtiva();
  if (t0 && t0.getAttribute('data-screen') === '01-inicio') iniciaIntro();
  /* o botão se expande em janela reduzida (na entrada, 3 s depois de preenchido; ou ao passar o mouse); o texto "Assistente" vai para o título */
  function abreReduzido() {
    if (E.aberto) return;
    var fab = no.querySelector('.asst-fab'), fb = fab.getBoundingClientRect(), sc = no.parentNode, zz = sc && sc.offsetWidth ? sc.getBoundingClientRect().width / sc.offsetWidth : 1;
    no.style.setProperty('--fab-w', (fb.width / zz) + 'px'); no.style.setProperty('--fab-h', (fb.height / zz) + 'px');
    terminaIntro(); no.classList.add('is-aberto', 'is-compacto', 'is-surgindo'); E.aberto = true;
    var tb = no.querySelector('.tit b').getBoundingClientRect();
    no.style.setProperty('--t-dx', ((fb.left + 42 * zz - tb.left) / zz) + 'px'); no.style.setProperty('--t-dy', (((fb.top + fb.height / 2) - (tb.top + tb.height / 2)) / zz) + 'px');
    no.querySelector('.ponto').style.display = 'none';
    setTimeout(function () { no.classList.remove('is-surgindo'); }, 1100);
    vigia();
  }
  no.querySelector('.asst-fab').addEventListener('mouseenter', function () { if (!E.aberto && !no.classList.contains('is-intro')) { compactoMs = 3000; abreReduzido(); } });
  var JAN = no.querySelector('.asst-janela');
  ['pointerdown', 'focusin', 'keydown'].forEach(function (ev) { JAN.addEventListener(ev, function () { if (ev !== 'focusin' || !no.classList.contains('is-compacto')) compactoMs = 3000; vigia(); }); });
  /* clicar (ou focar) no campo do modo reduzido expande para o chat maior */
  campo.addEventListener('focus', function () { if (BARRA) { if (!E.aberto) abre(true); return; } if (E.aberto && no.classList.contains('is-compacto')) expande(); });
  /* clique fora do chat: recolhe (na barra, fecha a janela) */
  document.addEventListener('pointerdown', function (e) {
    if (!E.aberto || no.contains(e.target) || (e.target.closest && e.target.closest('.mt-asst, .bt-asst'))) return;
    if (BARRA) abre(false);
    else if (!no.classList.contains('is-compacto')) recolhe();
    else if (no.classList.contains('is-sugestoes')) transita(function () { no.classList.remove('is-sugestoes'); });
  }, true);
  /* mantém o assistente dentro da área da tela (não deixa cair no fundo cinza quando a tela é mais curta que a janela) */
  function posiciona() {
    var sec = no.parentNode; if (!sec || !sec.getBoundingClientRect || !sec.offsetWidth) return;
    var r = sec.getBoundingClientRect(), z = r.width / sec.offsetWidth || 1, mapa = document.querySelector('.proto-mapa'), barra = mapa && getComputedStyle(mapa).display !== 'none' ? window.innerHeight - mapa.getBoundingClientRect().top : 0;
    var rod = sec.querySelector(':scope > .barra-topo'), rf = rod && getComputedStyle(rod).position === 'fixed' ? rod.getBoundingClientRect().height : 0; // rodapé fixo: o assistente fica acima dele
    var baixo = Math.max(barra + rf + 16, window.innerHeight - r.bottom + 16), dir = Math.max(24, window.innerWidth - r.right + 24);
    no.style.bottom = (baixo / z) + 'px'; no.style.right = (dir / z) + 'px';
    var slot = sec.querySelector(':scope > .barra-topo .bt-asst');
    if (BARRA && slot) { // a janela vira extensão da barra: largura toda, colada nela, com o texto alinhado ao campo
      var fr = form.getBoundingClientRect(); no.style.setProperty('--anx-esq', ((fr.left - r.left) / z) + 'px');
      no.style.left = (r.left / z) + 'px'; no.style.right = ((document.documentElement.clientWidth - r.right) / z) + 'px'; no.style.bottom = (Math.max(barra + rf, window.innerHeight - r.bottom + rf) / z) + 'px';
    }
  }
  var raf = 0; function agenda() { cancelAnimationFrame(raf); raf = requestAnimationFrame(posiciona); }
  window.addEventListener('scroll', agenda, true); window.addEventListener('resize', agenda); setInterval(posiciona, 300);
  add('', 'Oi, sou o <b>Assistente Sittax</b>. Posso explicar o passo em que você está e também <b>executar tarefas</b>: conferir notas, apurar, gerar guias e enviar ao cliente.');
  sync(); setInterval(sync, 400);
  /* ao carregar a tela inicial o agente se apresenta e depois de alguns segundos se recolhe; só fica aberto se o cursor estiver no campo de digitação */
  function fechaAuto() { if (autoAberto && E.aberto && document.activeElement !== campo) abre(false); }
  if (BARRA) setTimeout(function () { if (!E.aberto && E.tela === '01-inicio' && !window.__guiaAtivo) { abre(true, true); setTimeout(fechaAuto, 6000); } }, 1500);
  campo.addEventListener('blur', function () { if (autoAberto) setTimeout(fechaAuto, 600); });
  window.addEventListener('hashchange', sync);
})();
