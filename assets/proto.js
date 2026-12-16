// Denúncia Animal · protótipo navegável. Nada é processado: só navegação e avisos visuais.
(function () {
  if (window.self !== window.top) document.documentElement.classList.add('in-viewer');

  var toastEl;
  function toast(msg) {
    if (!toastEl) {
      toastEl = document.createElement('div');
      toastEl.className = 'toast';
      toastEl.setAttribute('role', 'status');
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastEl._t);
    toastEl._t = setTimeout(function () { toastEl.classList.remove('show'); }, 2600);
  }

  document.addEventListener('click', function (e) {
    var sim = e.target.closest('[data-sim]');
    if (sim) {
      e.preventDefault();
      toast(sim.getAttribute('data-sim') || 'Simulado no protótipo');
      return;
    }
    // Liga/desliga uma classe num alvo (ex.: C7 "enviar fotos" mostra as miniaturas).
    var tog = e.target.closest('[data-toggle]');
    if (tog) {
      e.preventDefault();
      var alvo = document.querySelector(tog.getAttribute('data-target'));
      if (alvo) alvo.classList.add(tog.getAttribute('data-toggle'));
      if (tog.hasAttribute('data-msg')) toast(tog.getAttribute('data-msg'));
      return;
    }
    var row = e.target.closest('tr[data-href]');
    if (row) { window.location.href = row.getAttribute('data-href'); return; }
    if (e.target.closest('[data-back]')) { e.preventDefault(); history.back(); }
  });

  document.addEventListener('keydown', function (e) {
    var row = e.target.closest && e.target.closest('tr[data-href]');
    if (row && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); window.location.href = row.getAttribute('data-href'); }
  });

  // Visualizador: abre a tela atual numa moldura de celular.
  var v = document.querySelector('.pb-viewer');
  if (v) {
    var atual = location.pathname.split('/').pop() || 'index.html';
    v.setAttribute('href', 'celular.html?p=' + encodeURIComponent(atual));
  }
})();
