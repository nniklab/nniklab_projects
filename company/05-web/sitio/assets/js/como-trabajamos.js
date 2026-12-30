/* Animación de "Cómo trabajamos" (solo celular): se descarga al acercarse, corre en silencio mientras se ve, permite saltar de etapa y oír la voz */
(() => {
  const caja = document.querySelector('.nk-mapa'); if (!caja) return;
  const v = caja.querySelector('video'), pausa = caja.querySelector('.nk-mapa-pausa'), trazo = pausa.querySelector('path'), voz = caja.querySelector('.nk-mapa-voz'), pasos = [...caja.querySelectorAll('[data-ir]')];
  const cel = matchMedia('(max-width: 760px)'), quieto = matchMedia('(prefers-reduced-motion: reduce)');
  let visible = false, detenido = quieto.matches, carga = null;
  const cargar = () => carga || (carga = fetch(caja.dataset.video).then(r => { if (!r.ok) throw 0; return r.blob(); }).then(b => URL.createObjectURL(b)).catch(() => caja.dataset.video)
    .then(u => new Promise(ok => { v.addEventListener('loadedmetadata', ok, { once: true }); v.src = u; v.load(); })));
  const seguir = () => { if (visible && !detenido && cel.matches) cargar().then(() => { if (visible && !detenido) v.play().catch(e => { if (e.name === 'NotAllowedError' && !v.muted) { sonar(false); v.play().catch(() => {}); } }); }); else v.pause(); pintar(); };
  // Con sonido se cuenta una sola vez; al terminar vuelve al bucle en silencio
  const sonar = si => {
    v.muted = !si; v.loop = !si; voz.setAttribute('aria-pressed', si); voz.querySelector('span').textContent = si ? 'Callar' : 'Oír';
    voz.setAttribute('aria-label', si ? 'Quitar el sonido' : 'Escuchar la explicación desde el inicio');
  };
  const pintar = () => {
    pausa.setAttribute('aria-label', detenido ? 'Reproducir animación' : 'Pausar animación'); trazo.setAttribute('d', detenido ? 'M3 1l11 7-11 7z' : 'M3 2h3.5v12H3zM9.5 2H13v12H9.5z');
    const t = v.currentTime; let a = -1; if (t >= 2.7 && t < 38.3) pasos.forEach((b, i) => { if (t >= +b.dataset.ir - .05) a = i; });
    pasos.forEach((b, i) => i === a ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current'));
  };
  pasos.forEach(b => b.addEventListener('click', () => cargar().then(() => { v.currentTime = +b.dataset.ir + (detenido ? 4.6 : 0); seguir(); })));
  pausa.addEventListener('click', () => { detenido = !detenido; seguir(); });
  voz.addEventListener('click', () => { const si = v.muted; sonar(si); if (si) { detenido = false; cargar().then(() => { v.currentTime = 0; seguir(); }); } });
  v.addEventListener('ended', () => { sonar(false); v.currentTime = 0; seguir(); });
  document.addEventListener('visibilitychange', () => { if (document.hidden) v.pause(); else seguir(); });
  v.addEventListener('timeupdate', pintar); v.addEventListener('seeked', pintar);
  new IntersectionObserver(e => { if (e[0].isIntersecting && cel.matches) cargar(); }, { rootMargin: '600px 0px' }).observe(caja);
  new IntersectionObserver(e => { visible = e[0].isIntersecting; seguir(); }, { threshold: .35 }).observe(v);
  cel.addEventListener('change', seguir); pintar();
})();
