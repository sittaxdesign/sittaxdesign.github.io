/* [PROPOSTA] Troca de posição animada na Esteira (subir/descer): as linhas deslizam até o novo lugar e a linha movida se destaca. */
(function () {
  var REDUZ = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var LINHAS = '.cfg-linha, .cfg-p, .cfg-l.ord';
  function chave(l) { var n = l.querySelector('.nome'); return l.getAttribute('data-id') || (n ? n.textContent.split(/\s+/).join(' ').trim() : ''); }
  function medidas(c) { var m = {}; c.querySelectorAll(LINHAS).forEach(function (l) { m[chave(l)] = l.getBoundingClientRect(); }); return m; }

  document.addEventListener('click', function (ev) {
    var mv = ev.target.closest && ev.target.closest('[data-mv]');
    if (!mv || mv.disabled || REDUZ) return;
    var linha = mv.closest(LINHAS), cont = linha && linha.closest('[id]');
    if (!cont) return;
    var id = cont.id, movida = chave(linha), dir = mv.getAttribute('data-mv'), antes = medidas(cont);
    // o handler da tela redesenha a lista de forma síncrona; a animação roda logo depois
    setTimeout(function () {
      var c = document.getElementById(id); if (!c) return;
      c.querySelectorAll(LINHAS).forEach(function (l) {
        var k = chave(l), a = antes[k]; if (!a) return;
        var d = a.top - l.getBoundingClientRect().top; if (!d) return;
        var eh = k === movida;
        l.style.position = l.style.position || 'relative';
        var an = l.animate(eh
          ? [{ transform: 'translateY(' + d + 'px) scale(1)', boxShadow: 'var(--shadow-elevation-3)', zIndex: 3, offset: 0 },
             { transform: 'translateY(' + (d * 0.4) + 'px) scale(1.015)', boxShadow: 'var(--shadow-elevation-3)', zIndex: 3, offset: 0.45 },
             { transform: 'translateY(0) scale(1)', boxShadow: 'var(--shadow-elevation-1)', zIndex: 3, offset: 1 }]
          : [{ transform: 'translateY(' + d + 'px)', offset: 0 }, { transform: 'translateY(0)', offset: 1 }],
          { duration: eh ? 520 : 440, easing: 'cubic-bezier(.3,.7,.2,1)' });
        if (eh) { l.classList.add('trocou'); an.onfinish = an.oncancel = function () { l.classList.remove('trocou'); l.style.position = ''; }; }
        else an.onfinish = an.oncancel = function () { l.style.position = ''; };
      });
      // mantém o foco no mesmo botão, para continuar movendo com o teclado
      c.querySelectorAll(LINHAS).forEach(function (l) {
        if (chave(l) === movida) { var b = l.querySelector('[data-mv="' + dir + '"]:not([disabled])') || l.querySelector('[data-mv]:not([disabled])'); if (b) b.focus({ preventScroll: true }); }
      });
    }, 0);
  }, true);
})();
