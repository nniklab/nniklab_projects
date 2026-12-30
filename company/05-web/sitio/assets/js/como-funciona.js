/* Cómo funciona: cambia de etapa y reproduce su demostración una vez. Cada etapa tiene su enlace (#conectar, #datos, #automatizacion, #ia) */
(function () {
  'use strict';
  const tabs = [...document.querySelectorAll('.cf-tab')], etapas = [...document.querySelectorAll('.cf-etapa')], mapa = document.querySelector('.cf-mapa'); if (!tabs.length) return;
  const quieto = matchMedia('(prefers-reduced-motion: reduce)'), wa = document.querySelectorAll('[data-wa]'); let actual = -1, reloj = 0, visto = false;
  const vista = (e, v) => { const d = e.querySelector('.cf-d-datos'); if (d) { d.dataset.v = v; d.querySelectorAll('[data-vista]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.vista === v)); } };
  const poner = (e, p) => { e.querySelectorAll('[data-en]').forEach(x => x.classList.toggle('si', p >= +x.dataset.en)); e.querySelectorAll('[data-hasta]').forEach(x => x.classList.toggle('no', p >= +x.dataset.hasta)); vista(e, p > 7 ? 2 : 1); };
  const reproducir = () => { clearTimeout(reloj); const e = etapas[actual], fin = +e.dataset.pasos, ap = e.querySelector('.cf-aprobar'); if (ap) { ap.disabled = false; ap.textContent = 'Aprobar compra'; }
    if (quieto.matches) { poner(e, fin); return; } let p = 0; poner(e, 0); const sigue = () => { poner(e, ++p); if (p < fin) reloj = setTimeout(sigue, +e.dataset.ritmo); }; reloj = setTimeout(sigue, 350); };
  const ir = (i, enlace) => { if (i === actual) return; actual = i; tabs.forEach((t, j) => { t.setAttribute('aria-selected', j === i); t.tabIndex = j === i ? 0 : -1; t.classList.toggle('hecha', j < i); }); etapas.forEach((e, j) => { e.hidden = j !== i; });
    wa.forEach(a => { a.href = 'https://wa.me/593995784113?text=' + encodeURIComponent('Hola, vi en su web ' + tabs[i].dataset.tema + ' y quiero saber más.'); });
    if (enlace) history.replaceState(null, '', '#' + tabs[i].dataset.id); if (visto) reproducir(); else poner(etapas[i], 0); };
  // Deja a la vista las capas y, si cabe, toda la capa elegida (en celular, su demostración)
  const alMapa = seco => { const lim = matchMedia('(max-width: 860px)').matches, e = etapas[actual], arriba = (lim ? e : mapa).getBoundingClientRect().top - (lim ? 82 : 84), abajo = (lim ? e.querySelector('.cf-demo') : mapa.parentNode).getBoundingClientRect().bottom + (lim ? 12 : 0) - innerHeight;
    const y = arriba < 0 ? arriba : Math.min(arriba, Math.max(0, abajo)); if (y) scrollTo({ top: scrollY + y, behavior: seco || quieto.matches ? 'auto' : 'smooth' }); };
  const deEnlace = () => tabs.findIndex(t => '#' + t.dataset.id === location.hash);
  tabs.forEach((t, i) => { t.addEventListener('click', () => { ir(i, true); alMapa(); });
    t.addEventListener('keydown', e => { const n = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key]; if (n === undefined) return; e.preventDefault(); const k = (n + tabs.length) % tabs.length; ir(k, true); tabs[k].focus(); }); });
  document.addEventListener('click', e => { const s = e.target.closest('[data-ir]'), a = e.target.closest('.cf-aprobar'); if (s) { ir(+s.dataset.ir, true); alMapa(); tabs[actual].focus({ preventScroll: true }); } if (e.target.closest('.cf-otra')) reproducir(); const v = e.target.closest('[data-vista]'); if (v) { clearTimeout(reloj); poner(etapas[actual], +etapas[actual].dataset.pasos); vista(etapas[actual], +v.dataset.vista); } if (a) { a.disabled = true; a.textContent = 'Compra aprobada'; } });
  // Cinta de seguridad: en pantallas táctiles, un toque la detiene y otro la reanuda
  const cinta = document.querySelector('.cf-seg'); if (cinta) cinta.addEventListener('pointerup', e => { if (e.pointerType !== 'mouse') cinta.classList.toggle('nk-quieta'); });
  addEventListener('hashchange', () => { const i = deEnlace(); if (i >= 0) { ir(i); alMapa(); } });
  const inicio = deEnlace(); ir(Math.max(0, inicio));
  if (inicio >= 0) { if (matchMedia('(max-width: 860px)').matches) scrollTo({ top: scrollY + etapas[actual].getBoundingClientRect().top - 82, behavior: 'auto' }); else alMapa(true); }
  const mira = new IntersectionObserver(x => { if (x.some(y => y.isIntersecting)) { mira.disconnect(); visto = true; reproducir(); } }, { threshold: .15 }); document.querySelectorAll('.cf-demo').forEach(d => mira.observe(d));
})();
