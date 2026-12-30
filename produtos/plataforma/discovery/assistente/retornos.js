/* modo compacto: a escala é lida só na abertura, para o Ctrl + e Ctrl − continuarem funcionando */
(function () {
  if (!/Windows/.test(navigator.userAgent)) return;
  var k = window.devicePixelRatio || 1;
  if (k >= 1.45) document.documentElement.classList.add('pv-compacto-150');
  else if (k >= 1.2) document.documentElement.classList.add('pv-compacto-125');
})();
/* [PROPOSTA] Retornos das ações: diálogo de decisão, aviso de resultado e convite do assistente. */
(function () {
  function el(cls, html) { var d = document.createElement('div'); d.className = cls; d.innerHTML = html; return d; }

  /* o: { tom: 'acao' | 'perigo' | 'ok', titulo, texto, lista: [], campos: html, cancelar, ok, motivo: bool } */
  function dialogo(o, fn) {
    fecha();
    var antes = document.activeElement;
    var v = el('rt-veu', '<div class="rt-dlg t-' + (o.tom || 'acao') + '" role="dialog" aria-modal="true" aria-labelledby="rt-t"><h3 id="rt-t">' + o.titulo + '</h3><p>' + (o.texto || '') + '</p>'
      + (o.lista ? '<ul>' + o.lista.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>' : '') + (o.campos || '')
      + '<div class="rt-ac"><button type="button" class="rt-bt" data-rt="nao">' + (o.cancelar || 'Agora não') + '</button><button type="button" class="rt-bt p" data-rt="sim">' + o.ok + '</button></div></div>');
    document.body.appendChild(v);
    var sim = v.querySelector('[data-rt="sim"]');
    if (o.motivo) sim.disabled = true;
    function sai() { document.removeEventListener('keydown', tecla, true); v.remove(); if (antes && antes.isConnected) antes.focus({ preventScroll: true }); }
    function tecla(e) {
      if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); sai(); return; }
      if (e.key !== 'Tab') return;
      var f = [].slice.call(v.querySelectorAll('button:not(:disabled), input, [contenteditable="true"]')), k = f.indexOf(document.activeElement);
      e.preventDefault(); f[(k + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
    }
    v.__sai = sai;
    v.addEventListener('click', function (e) {
      e.stopPropagation();
      var chip = e.target.closest('.rt-chips button');
      if (chip) { chip.parentNode.querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-pressed', String(b === chip)); }); sim.disabled = false; return; }
      var b = e.target.closest('[data-rt]');
      if (!b) { if (e.target === v) sai(); return; }
      var escolhas = [].slice.call(v.querySelectorAll('.rt-chips button[aria-pressed="true"]')).map(function (x) { return x.textContent; });
      sai();
      if (b.getAttribute('data-rt') === 'sim' && fn) fn(escolhas);
    });
    document.addEventListener('keydown', tecla, true);
    (o.motivo ? v.querySelector('.rt-chips button') : sim).focus({ preventScroll: true });
  }
  function fecha() { var v = document.querySelector('.rt-veu'); if (v) v.__sai(); }

  var tm;
  /* aviso de resultado, com uma ação opcional (ex.: desfazer) */
  function aviso(titulo, desc, rotulo, fn, tom) {
    var a = document.querySelector('.rt-aviso'); if (a) a.remove();
    clearTimeout(tm);
    a = el('rt-aviso' + (tom ? ' t-' + tom : ''), '<span class="rt-ic" aria-hidden="true">' + (tom ? '!' : '✓') + '</span><div><b>' + titulo + '</b>' + desc + '</div>' + (rotulo ? '<button type="button" class="rt-acao">' + rotulo + '</button>' : '') + '<button type="button" class="rt-x" aria-label="Fechar" title="Fechar"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>');
    a.setAttribute('role', 'status');
    document.body.appendChild(a);
    a.querySelector('.rt-x').addEventListener('click', function (e) { e.stopPropagation(); clearTimeout(tm); a.remove(); });
    var b = a.querySelector('.rt-acao'); if (b) b.addEventListener('click', function (e) { e.stopPropagation(); a.remove(); if (fn) fn(); });
    var some = function () { if (a.matches(':hover, :focus-within')) { tm = setTimeout(some, 1500); return; } a.remove(); };
    tm = setTimeout(some, 7000);
  }
  function campo(rotulo, itens) { return '<div class="rt-campo">' + rotulo + '<div class="rt-chips">' + itens.map(function (x) { return '<button type="button" aria-pressed="false">' + x + '</button>'; }).join('') + '</div></div>'; }
  /* envio da guia ao cliente: canal, destinatário e mensagem editável com formatação. Todo "Enviar ao cliente" passa por aqui */
  var CANAIS = ['E-mail', 'WhatsApp', 'Acessórias'];
  var FORMATOS = [['bold', '<b>N</b>', 'Negrito'], ['italic', '<i>I</i>', 'Itálico'], ['underline', '<u>S</u>', 'Sublinhado'], ['insertUnorderedList', '• Lista', 'Lista com marcadores'], ['insertOrderedList', '1. Lista', 'Lista numerada'], ['removeFormat', 'Limpar', 'Limpar formatação']];
  function txt(t) { var d = document.createElement('div'); d.textContent = t; return d.innerHTML; }
  function enviarGuia(o, fn) {
    var emp = o.emp || 'o cliente';
    var dominio = emp.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\s+(ltda|me|sa|epp)\b/g, '').replace(/[^a-z0-9]+/g, '') || 'cliente';
    var para = { 'E-mail': 'financeiro@' + dominio + '.exemplo', 'WhatsApp': '(11) 90000-0000', 'Acessórias': 'Contatos do cliente no Acessórias' };
    var msg = '<p>Olá!</p><p>Segue a guia' + (o.valor ? ' de <b>' + txt(o.valor) + '</b>' : '') + ' de ' + txt(emp) + ', referente a ' + txt(o.comp || 'novembro/2026') + '.' + (o.venc ? ' Vencimento: <b>' + txt(o.venc) + '</b>.' : '') + '</p><p>Qualquer dúvida, estamos à disposição.</p><p>Abraço,<br>Fernanda</p>';
    var campos = '<div class="rt-campo">Enviar por<div class="rt-chips">' + CANAIS.map(function (c, i) { return '<button type="button" aria-pressed="' + !i + '">' + c + '</button>'; }).join('') + '</div></div>'
      + '<label class="rt-campo">Para<input class="rt-para" type="text" value="' + txt(para['E-mail']) + '"></label>'
      + '<div class="rt-campo"><span id="rt-msg-r">Mensagem</span><div class="rt-editor"><div class="rt-barra" role="toolbar" aria-label="Formatar a mensagem">' + FORMATOS.map(function (f) { return '<button type="button" data-fmt="' + f[0] + '" title="' + f[2] + '" aria-label="' + f[2] + '">' + f[1] + '</button>'; }).join('') + '</div><div class="rt-msg" contenteditable="true" role="textbox" aria-multiline="true" aria-labelledby="rt-msg-r">' + msg + '</div></div></div>';
    var canal, destino, mensagem;
    dialogo({ titulo: 'Enviar a guia ao cliente?', texto: txt(emp) + ' recebe a guia' + (o.valor ? ' de ' + txt(o.valor) : '') + ' e o vencimento.', campos: campos, ok: 'Enviar guia' }, function (por) {
      if (fn) fn();
      aviso('Guia enviada', 'O cliente recebeu por ' + (por[0] || canal) + (mensagem.textContent.trim() ? ', com a sua mensagem.' : ', sem mensagem.'));
    });
    var v = document.querySelector('.rt-veu');
    v.querySelector('.rt-dlg').classList.add('rt-envio');
    destino = v.querySelector('.rt-para'); mensagem = v.querySelector('.rt-msg'); canal = 'E-mail';
    v.querySelector('.rt-barra').addEventListener('mousedown', function (e) { e.preventDefault(); }); /* mantém a seleção do texto */
    v.querySelector('.rt-barra').addEventListener('click', function (e) {
      var b = e.target.closest('[data-fmt]'); if (!b) return;
      if (!mensagem.contains(window.getSelection().anchorNode)) mensagem.focus();
      document.execCommand(b.getAttribute('data-fmt'), false, null);
    });
    v.querySelector('.rt-chips').addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      canal = b.textContent; destino.value = para[canal]; destino.readOnly = canal === 'Acessórias';
    });
  }
  window.RETORNO = { dialogo: dialogo, aviso: aviso, campo: campo, fecha: fecha, enviarGuia: enviarGuia };
  window.addEventListener('hashchange', function () { fecha(); var a = document.querySelector('.rt-convite'); if (a) a.remove(); });

  /* convite do assistente na tela inicial: aparece uma vez, por 6 segundos, sem abrir o painel */
  function convite() {
    var tela = document.querySelector('[data-screen="01-inicio"]'), campoAsst = document.querySelector('.barra-topo .asst-form');
    if (!tela || !tela.classList.contains('is-active') || !campoAsst || window.__guiaAtivo || document.querySelector('.asst.is-aberto')) return;
    var c = el('rt-convite', '<span class="rt-ic" aria-hidden="true">✦</span><div><b>Precisa de ajuda?</b>Peça ao assistente aqui embaixo.</div><i></i>');
    c.setAttribute('role', 'status');
    document.body.appendChild(c);
    var r = campoAsst.getBoundingClientRect(), z = parseFloat(getComputedStyle(document.documentElement).zoom) || 1;
    c.style.left = (r.left + r.width / 2) / z + 'px';
    c.style.bottom = ((window.innerHeight - r.top) / z + 14) + 'px';
    var sai = function () { c.remove(); };
    setTimeout(sai, 6500);
    campoAsst.addEventListener('focusin', sai, { once: true });
    document.addEventListener('click', sai, { once: true, capture: true });
    c.addEventListener('click', function () { sai(); var t = campoAsst.querySelector('textarea, input'); if (t) t.focus(); });
  }
  window.addEventListener('load', function () { setTimeout(convite, 1500); });
})();

/* leva as demais abas do protótipo para o padrão de cápsula, com a cor conforme o que cada uma pede */
(function () {
  var GRUPOS = '.tabs.ach-abas, .tabs.av-tabs, #mt-abas, .ex-edita .tabs';
  function tom(g, t) {
    var n = (t.querySelector('.tab-n') || t.querySelector(':scope > span > span')), q = n ? parseInt(n.textContent, 10) : null, f = t.getAttribute('data-f'), s = t.getAttribute('data-s');
    if (g.id === 'mt-abas') return { pre: 'tm-r', rev: 'tm-a', aut: 'tm-v' }[f] || 'tm-n';
    if (s) return { error: 'tm-r', alert: 'tm-a' }[s] || 'tm-n';
    if (t.hasAttribute('data-nt-v')) return t.getAttribute('data-nt-v') === 'avisos' ? (q ? 'tm-a' : 'tm-v') : 'tm-n';
    if (t.hasAttribute('data-nt-f')) return t.getAttribute('data-nt-f') === 'prob' ? (q ? 'tm-a' : 'tm-v') : 'tm-n';
    if (t.hasAttribute('data-gr')) return t.classList.contains('tem-crit') || q ? 'tm-r' : 'tm-v'; /* tudo o que falta resolver fica vermelho */
    return 'tm-n';
  }
  function aplica() {
    document.querySelectorAll(GRUPOS).forEach(function (g) {
      g.classList.add('pv-tabset');
      g.querySelectorAll('.tab').forEach(function (t) {
        var nome = tom(g, t), n = (t.querySelector('.tab-n') || t.querySelector(':scope > span > span')), tem = !n || parseInt(n.textContent, 10) > 0;
        ['tm-n', 'tm-v', 'tm-a', 'tm-r'].forEach(function (x) { t.classList.toggle(x, x === nome); });
        t.classList.toggle('tem-item', tem);
      });
    });
  }
  var marcado = false;
  function agenda() { if (marcado) return; marcado = true; requestAnimationFrame(function () { marcado = false; aplica(); }); }
  new MutationObserver(agenda).observe(document.body, { childList: true, subtree: true, characterData: true });
  document.addEventListener('click', agenda, true);
  window.addEventListener('load', agenda); agenda();
})();

/* tooltip dos quadrados da Esteira: nome da etapa, situação e, quando há, o problema */
(function () {
  var dica;
  function some() { if (dica) { dica.remove(); dica = null; } }
  function mostra(q) {
    some();
    var seg = q.parentNode, lin = seg.closest('.mt-lin'), i = [].indexOf.call(seg.children, q);
    var nome = window.ESTEIRA && window.ESTEIRA.nomes[i];
    if (!nome || !lin) return;
    var tag = lin.querySelector('.tags'), que = lin.querySelector('.c-que'), sit = lin.getAttribute('data-sit');
    var tom = 'pendente', texto = 'Ainda não começou';
    if (q.classList.contains('f')) { tom = 'ok'; texto = 'Concluída'; }
    else if (q.classList.contains('a')) {
      if (sit === 'aut') { tom = 'anda'; texto = 'Em andamento pela plataforma'; }
      else if (sit === 'rev') { tom = 'ok'; texto = 'Pronta para revisar'; }
      else { tom = lin.classList.contains('pv-crit') ? 'crit' : lin.classList.contains('pv-urg') ? 'urg' : 'aten'; texto = (tag ? tag.textContent.trim() : 'Precisa de você'); }
    }
    var problema = q.classList.contains('a') && sit !== 'aut' && que ? que.textContent.trim() : '';
    dica = document.createElement('div');
    dica.className = 'pv-dica d-' + tom;
    dica.setAttribute('role', 'tooltip');
    dica.innerHTML = '<small>Etapa ' + (i + 1) + ' de ' + seg.children.length + '</small><b></b><span class="pd-s"></span>' + (problema ? '<span class="pd-p"></span>' : '');
    dica.querySelector('b').textContent = nome;
    dica.querySelector('.pd-s').textContent = texto;
    if (problema) dica.querySelector('.pd-p').textContent = problema;
    document.body.appendChild(dica);
    var z = parseFloat(getComputedStyle(document.documentElement).zoom) || 1, r = q.getBoundingClientRect();
    var w = dica.offsetWidth, h = dica.offsetHeight, cx = (r.left + r.width / 2) / z;
    var x = Math.max(8, Math.min(cx - w / 2, window.innerWidth / z - w - 8)), acima = r.top / z - h - 8;
    dica.style.left = x + 'px';
    dica.style.top = (acima < 8 ? r.bottom / z + 8 : acima) + 'px';
    if (acima < 8) dica.classList.add('abaixo');
    dica.style.setProperty('--seta', (cx - x) + 'px');
  }
  /* leitor de tela: a etapa escolhida pelas setas é anunciada numa região fixa */
  var voz = document.createElement('div'); voz.setAttribute('aria-live', 'polite'); voz.style.cssText = 'position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)'; document.body.appendChild(voz);
  function noFoco() { var a = document.activeElement; return a && a.classList && a.classList.contains('es-seg') ? a : null; }
  function escolhe(seg, k) {
    [].forEach.call(seg.children, function (x, i) { x.classList.toggle('foco', i === k); });
    seg.__k = k; mostra(seg.children[k]);
    if (dica) voz.textContent = [].map.call(dica.children, function (c) { return c.textContent; }).join(', ');
  }
  document.addEventListener('mouseover', function (e) { var q = e.target.closest && e.target.closest('.es-seg i'); if (q) mostra(q); else if (!noFoco()) some(); });
  document.addEventListener('focusin', function (e) {
    if (!e.target.classList || !e.target.classList.contains('es-seg') || !e.target.matches(':focus-visible')) return;
    var k = [].findIndex.call(e.target.children, function (x) { return x.classList.contains('a'); });
    escolhe(e.target, k < 0 ? 0 : k);
  });
  document.addEventListener('focusout', function (e) { if (e.target.classList && e.target.classList.contains('es-seg')) { [].forEach.call(e.target.children, function (x) { x.classList.remove('foco'); }); some(); } });
  document.addEventListener('keydown', function (e) {
    var seg = noFoco(); if (!seg) return;
    var n = seg.children.length, k = seg.__k || 0;
    var vai = e.key === 'ArrowRight' ? Math.min(n - 1, k + 1) : e.key === 'ArrowLeft' ? Math.max(0, k - 1) : e.key === 'Home' ? 0 : e.key === 'End' ? n - 1 : -1;
    if (e.key === 'Escape') { some(); e.stopPropagation(); return; }
    if (vai < 0) return;
    e.preventDefault(); e.stopPropagation(); escolhe(seg, vai);
  }, true);
  window.addEventListener('scroll', function () { var seg = noFoco(); if (seg && seg.matches(':focus-visible')) mostra(seg.children[seg.__k || 0]); else some(); }, true);
  window.addEventListener('hashchange', some);
  document.addEventListener('click', some, true);
})();
