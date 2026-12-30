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
      var f = [].slice.call(v.querySelectorAll('button:not(:disabled), input')), k = f.indexOf(document.activeElement);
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
  window.RETORNO = { dialogo: dialogo, aviso: aviso, campo: campo, fecha: fecha };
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
    if (t.hasAttribute('data-gr')) return t.classList.contains('tem-crit') ? 'tm-r' : q ? 'tm-a' : 'tm-v';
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

/* risco vermelho na borda dos filtros críticos (o filtro é redesenhado a cada troca de aba) */
(function () {
  var medidas = new ResizeObserver(function (l) { l.forEach(function (e) { desenha(e.target); }); });
  /* o traçado passa no meio das linhas de 1px que já cercam o filtro; só o primeiro tem os cantos redondos da faixa */
  function desenha(b) {
    var s = b.querySelector('.pv-risco'); if (!s || !b.offsetWidth) return;
    var w = b.offsetWidth + 1, h = b.offsetHeight + 2, x = w - .5, y = h - .5, r = b === b.parentNode.firstElementChild ? 16.5 : 0;
    s.setAttribute('width', w); s.setAttribute('height', h);
    s.firstChild.setAttribute('d', 'M' + (r + .5) + ' .5H' + x + 'V' + y + 'H' + (r + .5) + (r ? 'A' + r + ' ' + r + ' 0 0 1 .5 ' + (y - r) + 'V' + (r + .5) + 'A' + r + ' ' + r + ' 0 0 1 ' + (r + .5) + ' .5' : 'H.5V.5') + 'Z');
  }
  function risca() {
    document.querySelectorAll('#vis-resumo .rs-it.tom-c').forEach(function (b) {
      if (b.querySelector('.pv-risco')) return;
      b.insertAdjacentHTML('beforeend', '<svg class="pv-risco" aria-hidden="true"><path pathLength="100"/></svg>');
      medidas.observe(b); desenha(b);
    });
  }
  new MutationObserver(risca).observe(document.body, { childList: true, subtree: true });
  risca();
})();
