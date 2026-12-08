/* [PROPOSTA] Entrada da tela em blocos, de cima para baixo: cada bloco se desenha em sequência e o menu contextual acompanha. */
(function () {
  var PASSO = 110, fim = null, anterior = null;

  function entra(sec) {
    if (!sec) return;
    /* de cima para baixo: o primeiro bloco carrega, depois o de baixo e assim por diante; o menu contextual acompanha */
    var filhos = [].slice.call(sec.querySelectorAll('.pagina > *'));
    filhos.forEach(function (c, k) { c.style.setProperty('--d', k * PASSO + 'ms'); });
    var tr = sec.querySelector('.menu-trilho'); if (tr) tr.style.setProperty('--d', Math.max(0, filhos.length - 1) * PASSO + 'ms');
    sec.classList.remove('entrando'); void sec.offsetWidth; sec.classList.add('entrando');
    clearTimeout(fim); fim = setTimeout(function () { sec.classList.remove('entrando'); }, 3200);
  }
  function confere() { var s = document.querySelector('[data-screen].is-active'); if (s && s !== anterior) { anterior = s; entra(s); } }
  new MutationObserver(confere).observe(document.body, { subtree: true, attributes: true, attributeFilter: ['class'] });
  window.addEventListener('load', function () { setTimeout(confere, 250); });
})();
