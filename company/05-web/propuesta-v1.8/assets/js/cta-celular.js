/* Celular: un solo "Agenda una reunión" a la vista. El del encabezado aparece cuando salen de pantalla el de la portada y el del cierre (estilos en claro-movil.css) */
(function () {
  'use strict';
  var cta = document.querySelector('.nk-nav-cta');
  var otros = document.querySelectorAll('.pv-btn-1, #contacto .nk-btn-primario');
  if (!cta) return;
  if (!('IntersectionObserver' in window)) { cta.classList.add('nk-cta-visible'); return; }
  var vistos = new Set();
  var obs = new IntersectionObserver(function (cambios) {
    cambios.forEach(function (c) { vistos[c.isIntersecting ? 'add' : 'delete'](c.target); });
    cta.classList.toggle('nk-cta-visible', vistos.size === 0);
  }, { rootMargin: '-70px 0px 0px 0px' });
  otros.forEach(function (b) { obs.observe(b); });
})();
