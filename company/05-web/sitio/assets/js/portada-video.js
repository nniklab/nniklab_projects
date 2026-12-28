/* Portada: elige la animación según el ancho y la pausa fuera de pantalla; con "reducir movimiento" o ahorro de datos queda la imagen fija hasta pulsar reproducir */
(function () {
  'use strict';
  var v = document.getElementById('portada-video'), b = document.getElementById('pv-pausa');
  if (!v || !b) return;
  var celular = window.matchMedia('(max-width: 860px)'), quieto = window.matchMedia('(prefers-reduced-motion: reduce)');
  var red = navigator.connection || {};
  var pausado = quieto.matches || !!red.saveData, visible = true;
  var trazo = b.querySelector('path');
  function rotulo() {
    b.classList.toggle('pv-quieta', pausado); // en celular, muestra el ícono de reproducir solo en pausa
    b.setAttribute('aria-label', pausado ? 'Reproducir animación' : 'Pausar animación');
    trazo.setAttribute('d', pausado ? 'M3 1l11 7-11 7z' : 'M3 2h3.5v12H3zM9.5 2H13v12H9.5z');
  }
  function seguir() {
    rotulo();
    if (pausado || !visible) { v.pause(); return; }
    var archivo = celular.matches ? v.dataset.celular : v.dataset.ancho;
    if (v.getAttribute('src') !== archivo) v.src = archivo;
    var p = v.play();
    if (p) p.catch(function () {});
  }
  b.hidden = false;
  b.addEventListener('click', function () { pausado = !pausado; seguir(); });
  if ('IntersectionObserver' in window) new IntersectionObserver(function (e) { visible = e[e.length - 1].isIntersecting; seguir(); }).observe(v);
  function cambio() { if (v.getAttribute('src')) { v.removeAttribute('src'); v.load(); } seguir(); }
  if (celular.addEventListener) celular.addEventListener('change', cambio);
  if (quieto.addEventListener) quieto.addEventListener('change', function () { pausado = quieto.matches; seguir(); });
  seguir();
})();
