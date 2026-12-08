/* [PROPOSTA] Assistente da Plataforma Sittax (simulação para validação).
   Não chama IA de verdade: reconhece alguns pedidos por palavras e responde como um agente responderia.
   Configuração por proposta em window.ASSISTENTE = { dicas: {tela: {t, s}}, passo, esteira, ajustes }. */
(function () {
  var C = window.ASSISTENTE || {}, D = C.dicas || {};
  var E = { pend: 3, notas: false, apurado: false, guia: false, enviado: false, oferta: null, aberto: false, tela: null };
  var SIMBOLO = (document.querySelector('.navbar .marca') || {}).src || '';
  SIMBOLO = SIMBOLO.replace('sittax-logotipo', 'sittax-simbolo');

  var no = document.createElement('div');
  no.className = 'asst'; no.setAttribute('data-component', '[PROPOSTA] Assistente / Janela de conversa');
  no.innerHTML =
    '<div class="asst-ancora">' +
    '<section class="asst-janela" role="dialog" aria-label="Assistente Sittax">' +
    '<header class="asst-cab"><img src="' + SIMBOLO + '" alt=""><div class="tit"><b>Assistente<span class="sx"> Sittax</span></b><span>Conhece a rotina do escritório</span></div><button type="button" class="asst-x" aria-label="Fechar o assistente">×</button></header>' +
    '<div class="asst-msgs" role="log" aria-live="polite"></div>' +
    '<div class="asst-chips"></div>' +
    '<form class="asst-form"><input type="text" placeholder="Pergunte ou peça algo, ex.: faça a apuração" aria-label="Mensagem para o assistente" autocomplete="off"><button type="submit" class="asst-enviar" aria-label="Enviar">Enviar</button></form>' +
    '<div class="asst-aviso-rodape">O assistente pode errar. Confira os resultados antes de enviar ao cliente.</div>' +
    '</section>' +
    '<button type="button" class="asst-fab" aria-haspopup="dialog"><span class="faisca">✦</span>Assistente<span class="ponto"></span></button>' +
    '</div>';
  var msgs = no.querySelector('.asst-msgs'), chips = no.querySelector('.asst-chips'), form = no.querySelector('form'), campo = form.querySelector('input');

  function esc(s) { var d = document.createElement('div'); d.textContent = s; return d.innerHTML; }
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
    msgs.appendChild(m); rola(); return m;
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

  /* ---- Ações que o assistente executa ---- */
  function conferirNotas() {
    if (E.notas) { add('asst-ok', 'As notas já foram conferidas neste mês. Restam <b>' + E.pend + ' avisos</b> nas notas de saída.'); return; }
    trabalha('Conferindo as 312 notas de saída…', 1300, function () {
      E.notas = true;
      add('asst-aviso', '<b>Conferência concluída.</b> 309 notas estão certas. <b>3 notas</b> têm imposto diferente do esperado e precisam da sua decisão.', [
        { l: 'Aplicar as sugestões', fn: function () { resolvePend(); } },
        { l: 'Abrir o passo', sec: true, fn: function () { ir(C.passo); add('', 'Abri o passo <b>Notas de saída</b>.'); } }
      ]);
      E.oferta = 'resolve';
    });
  }
  function resolvePend(depois) {
    trabalha('Aplicando as sugestões da plataforma…', 1200, function () {
      E.pend = 0; E.notas = true;
      add('asst-ok', 'Pronto: resolvi os <b>3 avisos</b> com as sugestões (CFOP mantido e 1 nota reclassificada). Tudo ficou registrado no histórico da empresa.');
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
    trabalha('Calculando ICMS, DIFAL e PIS/Cofins…', 1600, function () {
      E.apurado = true; E.oferta = 'guia';
      add('asst-ok', '<b>Apuração concluída.</b><ul><li>ICMS a pagar: R$ 18.420,35</li><li>DIFAL: R$ 1.208,10</li><li>PIS e Cofins: R$ 6.952,44</li></ul>Quer que eu gere as guias?', [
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
      E.enviado = true; E.oferta = null;
      add('asst-ok', 'Enviei as guias para <b>contato@mercadoboavista.com.br</b>. O passo <b>Guias e envio ao cliente</b> foi marcado como feito.');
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
    }
    if (nao) { E.oferta = null; return add('', 'Tudo bem, não fiz nada. Se precisar, é só pedir.'); }
    if (/(pagar|pague|pagamento|transfer|exclu|apag|delet|senha|renov)/.test(s))
      return add('asst-aviso', 'Isso eu <b>não consigo fazer</b>: não pago guias, não apago dados nem mexo em senhas e certificados. Posso <b>gerar a guia, enviar ao cliente</b> e avisar o vencimento. Quer que eu gere a guia?', [{ l: 'Gerar a guia', fn: gerarGuia }]);
    if (/(confer|valid|revis).*(nota)|nota.*(confer)|^confer/.test(s)) return conferirNotas();
    if (/(apur|calcul)/.test(s)) return apurar();
    if (/(enviar|mandar|manda).*(cliente)|envie/.test(s)) return enviarCliente();
    if (/(guia|documento|relatorio|pdf|boleto|das\b)/.test(s)) return gerarGuia();
    if (/(esteira|rotina|ordem|etapa|desligar|pular)/.test(s))
      return add('', 'A ' + (C.rotulo || 'esteira') + ' é do <b>escritório</b> e vale para todas as empresas. Só abro a tela, a alteração é sua.', [
        { l: 'Abrir a configuração do escritório', fn: function () { ir(C.esteira); } },
        { l: 'Ajustar só esta empresa', sec: true, fn: function () { ir(C.ajustes); } }]);
    if (/(difal|protege|\bst\b|substituicao)/.test(s))
      return add('asst-dica', '<span class="rot">O que é</span>O <b>DIFAL</b> é a diferença de alíquota nas vendas para outro estado. A <b>ST</b> (substituição tributária) antecipa o imposto de toda a cadeia, e o <b>Protege</b> vale para quem tem benefício fiscal em Goiás. A plataforma calcula os três e você só confere.');
    if (/(certificado)/.test(s)) return add('asst-dica', '<span class="rot">O que é</span>O <b>certificado digital</b> é a chave que deixa a plataforma buscar notas e transmitir declarações. O da Transportadora Rota Sul vence em 9 dias. Eu não renovo, mas posso avisar você de novo amanhã.');
    if (/(ajuda|duvida|como|o que|nao sei|explica|dica|proximo|agora|fazer)/.test(s)) return explicaTela();
    add('asst-aviso', 'Não consegui executar isso. Tentei entender como um pedido de <b>conferir, apurar, gerar documento ou explicar</b> e não achei. Pode reformular? Por exemplo:', [
      { l: 'Conferir as notas', sec: true, fn: conferirNotas }, { l: 'Fazer a apuração', sec: true, fn: apurar }, { l: 'Explicar este passo', sec: true, fn: explicaTela }]);
  }

  function enviar(texto) {
    texto = (texto || '').trim(); if (!texto) return;
    var m = document.createElement('div'); m.className = 'asst-m eu'; m.textContent = texto; msgs.appendChild(m); rola();
    campo.value = ''; expande(); setTimeout(function () { responde(texto); }, 350);
  }
  form.addEventListener('submit', function (e) { e.preventDefault(); e.stopPropagation(); enviar(campo.value); });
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
    if (!E.aberto) return;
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
  function abre(v) {
    if (v) { terminaIntro(); expande(); }
    E.aberto = v; no.classList.toggle('is-aberto', v); if (!v) clearTimeout(tempo);
    if (v) { setTimeout(function () { campo.focus(); }, 50); no.querySelector('.ponto').style.display = 'none'; }
  }
  no.querySelector('.asst-fab').addEventListener('click', function () { abre(true); });
  no.querySelector('.asst-x').addEventListener('click', function () { abre(false); });

  /* ---- Acompanha a tela ativa: move a janela e mostra a dica do momento ---- */
  function telaAtiva() {
    var ss = document.querySelectorAll('[data-screen]');
    for (var i = 0; i < ss.length; i++) if (ss[i].offsetParent !== null || getComputedStyle(ss[i]).display !== 'none') return ss[i];
    return null;
  }
  function sync() {
    var s = telaAtiva(); if (!s) return;
    var id = s.getAttribute('data-screen');
    if (no.parentNode !== s) s.appendChild(no);
    if (id !== E.tela) {
      E.tela = id; var d = D[id];
      if (id === '01-inicio') { if (!E.aberto && typeof iniciaIntro === 'function') iniciaIntro(); } // primeira vez na tela inicial
      else if (typeof terminaIntro === 'function' && no.classList.contains('is-intro')) { terminaIntro(); } // saiu da inicial no meio da animação
      if (d) { add('asst-dica', '<span class="rot">Dica para esta tela</span>' + d.t); sugestoes(d.s); }
      else sugestoes(['Faça a conferência das notas', 'Faça a apuração agora']);
      if (!E.aberto) no.querySelector('.ponto').style.display = '';
    }
  }
  /* entrada: depois da tela, aparece o botão (só com borda), a borda se desenha, o botão se preenche e só então expande
     para a janela reduzida com o campo de texto; sem uso em 20 s vira botão flutuante */
  var intro = [];
  function passo(fn, ms) { intro.push(setTimeout(fn, ms)); }
  function terminaIntro() { intro.forEach(clearTimeout); intro = []; no.classList.remove('is-intro', 'i1', 'i2'); }
  /* a animação de entrada só acontece na tela inicial; nas outras telas o botão fica parado e o assistente só reage à interação */
  var introFeita = false;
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
  campo.addEventListener('focus', function () { if (E.aberto && no.classList.contains('is-compacto')) expande(); });
  /* clique fora do chat: recolhe */
  document.addEventListener('pointerdown', function (e) {
    if (!E.aberto || no.contains(e.target) || (e.target.closest && e.target.closest('.mt-asst'))) return;
    if (!no.classList.contains('is-compacto')) recolhe();
    else if (no.classList.contains('is-sugestoes')) transita(function () { no.classList.remove('is-sugestoes'); });
  }, true);
  /* mantém o assistente dentro da área da tela (não deixa cair no fundo cinza quando a tela é mais curta que a janela) */
  function posiciona() {
    var sec = no.parentNode; if (!sec || !sec.getBoundingClientRect || !sec.offsetWidth) return;
    var r = sec.getBoundingClientRect(), z = r.width / sec.offsetWidth || 1, mapa = document.querySelector('.proto-mapa'), barra = mapa && getComputedStyle(mapa).display !== 'none' ? window.innerHeight - mapa.getBoundingClientRect().top : 0;
    var rod = sec.querySelector(':scope > .barra-topo'), rf = rod && getComputedStyle(rod).position === 'fixed' ? rod.getBoundingClientRect().height : 0; // rodapé fixo: o assistente fica acima dele
    var baixo = Math.max(barra + rf + 16, window.innerHeight - r.bottom + 16), dir = Math.max(24, window.innerWidth - r.right + 24);
    no.style.bottom = (baixo / z) + 'px'; no.style.right = (dir / z) + 'px';
  }
  var raf = 0; function agenda() { cancelAnimationFrame(raf); raf = requestAnimationFrame(posiciona); }
  window.addEventListener('scroll', agenda, true); window.addEventListener('resize', agenda); setInterval(posiciona, 300);
  add('', 'Oi, sou o <b>Assistente Sittax</b>. Posso explicar o passo em que você está e também <b>executar tarefas</b>: conferir notas, apurar, gerar guias e enviar ao cliente.');
  sync(); setInterval(sync, 400);
  window.addEventListener('hashchange', sync);
})();
