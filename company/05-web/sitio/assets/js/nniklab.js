/* nniklab · sitio web v1 — interacciones */
(function () {
  'use strict';

  // Menú de celular
  var boton = document.querySelector('.nk-menu-btn');
  var menu = document.getElementById('nk-menu');
  if (boton && menu) {
    boton.addEventListener('click', function () {
      var abierto = menu.classList.toggle('nk-abierto');
      boton.setAttribute('aria-expanded', abierto ? 'true' : 'false');
      boton.setAttribute('aria-label', abierto ? 'Cerrar menú' : 'Abrir menú');
    });
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape' || !menu.classList.contains('nk-abierto')) return;
      boton.click();
      boton.focus();
    });
    menu.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        menu.classList.remove('nk-abierto');
        boton.setAttribute('aria-expanded', 'false');
        boton.setAttribute('aria-label', 'Abrir menú');
      }
    });
  }

  // Botones: un toque corto en celular deja ver el efecto completo
  var tocado = null;
  function soltarBoton() {
    var b = tocado;
    tocado = null;
    if (b) setTimeout(function () { if (b !== tocado) b.classList.remove('nk-tocado'); }, 350);
  }
  document.addEventListener('pointerdown', function (e) {
    var b = e.pointerType !== 'mouse' && e.target.closest('.nk-exp, .nk-barre');
    if (!b) return;
    soltarBoton();
    tocado = b;
    b.classList.add('nk-tocado');
  });
  document.addEventListener('pointerup', soltarBoton);
  document.addEventListener('pointercancel', soltarBoton);

  // Halo lima que sigue el mouse en la portada
  var reduceMovimiento = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var zona = document.querySelector('[data-halo-zona]');
  var halo = document.getElementById('nk-halo');
  if (zona && halo && !reduceMovimiento) {
    var pendiente = null;
    zona.addEventListener('mousemove', function (e) {
      var r = zona.getBoundingClientRect();
      // Anclado detrás del panel: se acerca al mouse un 40 %, sin alejarse del panel
      var ax = Math.min(r.width / 2 + 304, r.width * 0.75 + 4) - halo.offsetWidth / 2, ay = 40;
      var x = ax + (e.clientX - r.left - halo.offsetWidth / 2 - ax) * 0.4;
      var y = ay + (e.clientY - r.top - halo.offsetHeight / 2 - ay) * 0.4;
      if (pendiente) cancelAnimationFrame(pendiente);
      pendiente = requestAnimationFrame(function () {
        halo.style.transform = 'translate(' + x + 'px, ' + y + 'px)';
      });
    });
    zona.addEventListener('mouseleave', function () { halo.style.transform = ''; });
  }

  // Carruseles en celular: avanzan solos, con flechas, indicadores y deslizando
  function nkCarrusel(caja) {
    var DURACION = parseInt(caja.getAttribute('data-duracion'), 10) || 5000;
    var riel = caja.querySelector('.nk-carrusel-riel');
    var tarjetas = Array.prototype.slice.call(riel.children);
    var puntos = Array.prototype.slice.call(caja.querySelectorAll('.nk-carrusel-punto, .nk-ficha'));
    var ant = caja.querySelector('.nk-carrusel-ant'), sig = caja.querySelector('.nk-carrusel-sig');
    var celular = window.matchMedia('(max-width: 760px)');
    var quieto = window.matchMedia('(prefers-reduced-motion: reduce)');
    var actual = 0, reloj = null, asentar = null, visible = false, tocando = false, detenido = false;
    // Botón de pausa: detiene el avance solo; también se detiene cuando la persona elige una tarjeta
    var pausa = document.createElement('button');
    pausa.type = 'button'; pausa.className = 'nk-barre nk-carrusel-flecha nk-carrusel-pausar';
    pausa.innerHTML = '<svg width="20" height="20" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path></path></svg>';
    if (sig && !quieto.matches) sig.parentNode.insertBefore(pausa, sig);
    function detener(si) {
      detenido = si;
      pausa.setAttribute('aria-label', caja.getAttribute('aria-label') + (si ? ': avanzar solo' : ': pausar el avance'));
      pausa.querySelector('path').setAttribute('d', si ? 'M4 2l9 6-9 6z' : 'M4 2.5h2.6v11H4zM9.4 2.5H12v11H9.4z');
    }
    // Con pestañas (Servicios) no avanza solo: la persona elige
    detener(!!caja.querySelector('.nk-fichas'));
    if (quieto.matches) caja.classList.add('nk-carrusel-quieto');
    function relleno() { return parseFloat(getComputedStyle(riel).paddingLeft) || 0; }
    function marcar(i) {
      actual = i;
      puntos.forEach(function (p, j) {
        p.classList.remove('nk-activo');
        p.setAttribute('aria-current', j === i ? 'true' : 'false');
      });
      void caja.offsetWidth; // reinicia la barra de tiempo
      if (puntos[i]) puntos[i].classList.add('nk-activo');
    }
    function puede() { return celular.matches && visible && !tocando && !detenido && !quieto.matches && !document.hidden; }
    function programar() {
      clearTimeout(reloj);
      caja.classList.toggle('nk-carrusel-pausa', !puede());
      if (puede()) reloj = setTimeout(function () { ir((actual + 1) % tarjetas.length); }, DURACION);
    }
    function ir(i) {
      var x = riel.scrollLeft + tarjetas[i].getBoundingClientRect().left - riel.getBoundingClientRect().left - relleno();
      riel.scrollTo({ left: x, behavior: quieto.matches ? 'auto' : 'smooth' });
      marcar(i); programar();
    }
    function alDesplazar() {
      clearTimeout(asentar);
      asentar = setTimeout(function () {
        var izq = riel.getBoundingClientRect().left + relleno(), mejor = 0, dist = Infinity;
        tarjetas.forEach(function (t, j) { var d = Math.abs(t.getBoundingClientRect().left - izq); if (d < dist) { dist = d; mejor = j; } });
        if (mejor !== actual) { detener(true); marcar(mejor); }
        programar();
      }, 140);
    }
    function tocar() { tocando = true; programar(); }
    function soltar() { if (tocando) { tocando = false; programar(); } }
    function anterior() { detener(true); ir((actual - 1 + tarjetas.length) % tarjetas.length); }
    function siguiente() { detener(true); ir((actual + 1) % tarjetas.length); }
    var clics = puntos.map(function (p, j) { var f = function () { detener(true); ir(j); }; p.addEventListener('click', f); return f; });
    riel.addEventListener('scroll', alDesplazar, { passive: true });
    riel.addEventListener('pointerdown', tocar);
    riel.addEventListener('touchstart', tocar, { passive: true });
    window.addEventListener('pointerup', soltar);
    window.addEventListener('touchend', soltar);
    function alternar() { detener(!detenido); programar(); }
    pausa.addEventListener('click', alternar);
    function frenar() { detener(true); programar(); }
    riel.addEventListener('nk-frenar', frenar); // la persona abrió una tarjeta
    if (ant) ant.addEventListener('click', anterior);
    if (sig) sig.addEventListener('click', siguiente);
    document.addEventListener('visibilitychange', programar);
    if (celular.addEventListener) celular.addEventListener('change', programar);
    var obs = null;
    if ('IntersectionObserver' in window) {
      obs = new IntersectionObserver(function (e) { visible = e[0].isIntersecting; programar(); }, { threshold: 0.5 });
      obs.observe(riel);
    } else { visible = true; }
    marcar(0); programar();
    return function () {
      clearTimeout(reloj); clearTimeout(asentar);
      pausa.remove();
      puntos.forEach(function (p, j) { p.removeEventListener('click', clics[j]); });
      riel.removeEventListener('scroll', alDesplazar);
      riel.removeEventListener('nk-frenar', frenar);
      riel.removeEventListener('pointerdown', tocar);
      riel.removeEventListener('touchstart', tocar);
      window.removeEventListener('pointerup', soltar);
      window.removeEventListener('touchend', soltar);
      if (ant) ant.removeEventListener('click', anterior);
      if (sig) sig.removeEventListener('click', siguiente);
      document.removeEventListener('visibilitychange', programar);
      if (celular.removeEventListener) celular.removeEventListener('change', programar);
      if (obs) obs.disconnect();
    };
  }
  Array.prototype.forEach.call(document.querySelectorAll('.nk-carrusel'), nkCarrusel);

  // "Agenda una reunión" del cierre: el formulario de n8n se conectará más adelante.
})();

/* Barra de tecnologías: en pantallas táctiles, un toque la detiene y otro la reanuda */
(function () {
  'use strict';
  var v = document.querySelector('.nk-tec-ventana');
  if (!v) return;
  v.addEventListener('click', function () {
    if (window.matchMedia('(hover: none)').matches) v.classList.toggle('nk-quieta');
  });
})();

/* Qué puedes lograr: "¿Cómo lo arreglamos?" cambia la tarjeta a la solución. Solo una abierta a la vez */
(function () {
  'use strict';
  var riel = document.querySelector('.par-riel');
  if (!riel) return;
  var tarjetas = Array.prototype.slice.call(riel.querySelectorAll('.par'));

  function poner(t, abierta) {
    var boton = t.querySelector('.par-btn');
    t.classList.toggle('par-abierta', abierta);
    boton.setAttribute('aria-expanded', abierta);
    boton.inert = abierta;
    t.querySelector('.par-foto').inert = abierta;
    t.querySelector('.par-clara').inert = !abierta;
  }
  function cerrar(t) {
    poner(t, false);
    t.querySelector('.par-btn').focus({ preventScroll: true });
  }

  tarjetas.forEach(function (t) {
    poner(t, false);
    t.querySelector('.par-btn').addEventListener('click', function () {
      tarjetas.forEach(function (o) { poner(o, o === t); });
      riel.dispatchEvent(new CustomEvent('nk-frenar')); // en celular, el carrusel deja de avanzar solo
      t.querySelector('.par-clara h3').focus({ preventScroll: true });
    });
    t.querySelector('.par-volver').addEventListener('click', function () { cerrar(t); });
    t.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && t.classList.contains('par-abierta')) cerrar(t);
    });
  });
  riel.classList.add('par-activo');
})();
