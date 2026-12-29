/* Portada: red de sistemas en 3D. Lo que llega (Hojas, WhatsApp, Correo) entra al núcleo ni y sale resuelto: datos, automatización, IA.
   Bloques en WebGL2, rayos en un canvas 2D encima y tarjetas en HTML, todo con la misma cámara. En celular se cuenta una historia a la vez.
   Se detiene fuera de pantalla; con "reducir movimiento" queda quieta hasta pulsar reproducir */
(function () {
'use strict';
const $ = s => document.querySelector(s), po = $('.po'); if (!po) return;
const hueco = $('.po-h'), palabras = [...po.querySelectorAll('.po-t [data-i]')], lienzo = $('.po canvas');
const cel = matchMedia('(max-width: 860px)'), mqQuieto = matchMedia('(prefers-reduced-motion: reduce)'), quieto = mqQuieto.matches;
let W = 1, H = 1, D = 1, T = quieto ? 4.6 : 0, pausa = quieto, raton = [-9999, -9999], activa = -1, pintar = null;
const lim = (x, a, b) => Math.max(a, Math.min(b, x)), suave = x => { x = lim(x, 0, 1); return x * x * (3 - 2 * x); };
const encender = i => { if (i === activa) return; activa = i; palabras.forEach(p => p.classList.toggle('on', +p.dataset.i === i)); };
const caja = el => { const a = el.getBoundingClientRect(), b = po.getBoundingClientRect(); return { x: a.left - b.left, y: a.top - b.top, w: a.width, h: a.height, cx: a.left - b.left + a.width / 2, cy: a.top - b.top + a.height / 2 }; };

function red() {
  const g = lienzo.getContext('webgl2', { antialias: true, alpha: false, powerPreference: 'high-performance' }), sobre = document.createElement('canvas'), c = sobre.getContext('2d');
  sobre.className = 'r3-luz'; sobre.setAttribute('aria-hidden', 'true'); lienzo.after(sobre);
  const LIMA = '198,244,50', I = 'assets/img/tecnologias/', im = s => `<img src="${s}" alt="">`;
  const correo = '<svg viewBox="0 0 24 24" fill="none" stroke="#111418" stroke-width="2" stroke-linejoin="round"><path d="M3 5.500h18v13H3zM3 6l9 7 9-7"/></svg>', RESP = 'Sí, quedan 12 cajas. ¿Te separo una?';
  const crear = (cl, h) => { const e = document.createElement('div'); e.className = cl; e.setAttribute('aria-hidden', 'true'); e.innerHTML = h; po.append(e); return e; };
  const ent = [[im(I + 'hojas.svg'), 'Hojas', 'ventas del mes'], [im(I + 'whatsapp.svg'), 'WhatsApp', '2 cafés, 1 miel'], [correo, 'Correo', '¿tienen stock?']].map(d => crear('r3-in', `<i>${d[0]}</i><b>${d[1]}</b><small>${d[2]}</small>`));
  const sal = [
    crear('r3-out', `<header>${im(I + 'power-bi.svg')}<b>Tablero al día</b></header><div class="r3-bar">${[38, 55, 46, 72, 100].map(h => `<u style="--h:${h}%"></u>`).join('')}</div>`),
    crear('r3-out', `<header>${im(I + 'n8n.svg')}<b>Pedido registrado</b></header><div class="r3-ped"><span>Pedido 1048</span><svg viewBox="0 0 24 24" fill="none" stroke="#111418" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round"><path pathLength="1" d="M5 12.500l5 5 9-11"/></svg></div>`),
    crear('r3-out', `<header>${im(I + 'claude.svg')}<b>Respuesta lista</b></header><p class="r3-txt"></p>`)];
  const txt = sal[2].querySelector('.r3-txt');

  /* Cámara: el origen es el núcleo; ox, oy lo llevan a su lugar en la pantalla */
  const cam = { t: Math.tan(.26) }; let gx = 0, gy = 0;
  const poner = (dy, dp) => { const y = .66 + dy, p = .66 + dp, d = cam.d; cam.e = [d * Math.sin(y) * Math.cos(p), d * Math.sin(p), d * Math.cos(y) * Math.cos(p)]; cam.f = cam.e.map(v => -v / d); cam.r = [Math.cos(y), 0, -Math.sin(y)]; const f = cam.f, r = cam.r; cam.u = [r[1] * f[2] - r[2] * f[1], r[2] * f[0] - r[0] * f[2], r[0] * f[1] - r[1] * f[0]]; };
  const pun = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const aPant = p => { const q = [p[0] - cam.e[0], p[1] - cam.e[1], p[2] - cam.e[2]], z = pun(q, cam.f); return [((pun(q, cam.r) / z / (cam.t * W / H) + cam.ox) + 1) / 2 * W, (1 - (pun(q, cam.u) / z / cam.t + cam.oy)) / 2 * H]; };
  const aSuelo = (x, y, h) => { const a = (x / W * 2 - 1 - cam.ox) * cam.t * W / H, b = (1 - y / H * 2 - cam.oy) * cam.t, d = [0, 1, 2].map(i => cam.f[i] + cam.r[i] * a + cam.u[i] * b), s = (h - cam.e[1]) / d[1]; return [cam.e[0] + d[0] * s, h, cam.e[2] + d[2] * s]; };

  /* Bloques */
  const lo = new Image();
  const iniciar = () => {
    const p = g.createProgram(), sh = (t, s) => { const x = g.createShader(t); g.shaderSource(x, '#version 300 es\nprecision highp float;' + s); g.compileShader(x); if (!g.getShaderParameter(x, g.COMPILE_STATUS)) console.error(g.getShaderInfoLog(x)); g.attachShader(p, x); };
    sh(g.VERTEX_SHADER, `layout(location=0) in vec3 v;layout(location=1) in vec3 uf;layout(location=2) in vec3 k;
    uniform vec3 E,Fw,Ri,Up;uniform vec4 O;uniform vec4 L[4];uniform vec2 Wa;uniform float nu,alto,t,lado;out vec2 uv;out float cara,luz,niebla,hh;
    void main(){uv=uf.xy;cara=uf.z;vec3 p;float d=length(k.xy);luz=0.;niebla=1.;
    if(nu>.5){p=vec3(v.x*lado,v.y*alto,v.z*lado);hh=alto;luz=nu-1.;}
    else{for(int i=0;i<4;i++){vec2 q=k.xy-L[i].xy;luz+=L[i].z*exp(-dot(q,q)/(L[i].w*L[i].w));}
      float on=Wa.y*exp(-pow((d-Wa.x)/1.5,2.));luz+=on;
      float az=pow(max(0.,sin(k.z*40.+t*.5)),24.)*.22;hh=.16+k.z*.34+min(luz,1.3)*(.55+k.z*.75);luz=luz*(.55+.45*k.z)+az;
      if(max(abs(k.x),abs(k.y))<lado*.5+.2)hh=.05;p=vec3(k.x+v.x*.93,v.y*hh,k.y+v.z*.93);niebla=smoothstep(27.,9.,d);}
    vec3 q=p-E;float z=dot(q,Fw);gl_Position=vec4(dot(q,Ri)/O.x+O.z*z,dot(q,Up)/O.y+O.w*z,(z*101.-200.)/99.,z);}`);
    sh(g.FRAGMENT_SHADER, `in vec2 uv;in float cara,luz,niebla,hh;uniform vec3 fondo;uniform float nu;uniform sampler2D logo;out vec4 o;
    void main(){vec3 li=vec3(.776,.957,.196);vec2 b=min(uv,1.-uv);float an=nu>.5?.022:.045,ar=1.-smoothstep(an*.5,an,min(b.x,cara<.5?b.y:uv.y<.5?1.:1.-uv.y));float g=clamp(luz,0.,1.3);vec3 c;
    if(cara<.5){c=mix(vec3(.098,.114,.137),li*.62,min(1.,g*g*.8+g*.12));c+=ar*mix(vec3(.075,.085,.1),li*.75,min(1.,g*1.2));}
    else{float s=cara<1.5?1.:.62;c=vec3(.05,.058,.07)*s+li*g*.6*pow(uv.y,2.2)*s;c+=ar*mix(vec3(.04),li*.6,min(1.,g))*s;}
    if(nu>.5){if(cara<.5){vec4 q=texture(logo,uv);c=mix(vec3(.07,.08,.095),q.rgb,q.a)+li*ar*.9;}else{float s=cara<1.5?1.:.7;c=mix(vec3(.11,.128,.15),vec3(.04,.047,.055),1.-uv.y)*s+li*(ar*.95+(.1+g*.55)*pow(uv.y,3.)*s);float ra=step(.42,fract(uv.y*5.))*step(.12,uv.x)*step(uv.x,.88)*step(uv.y,.72)*step(.12,uv.y);c+=li*ra*(.05+g*.35)*s;}}
    o=vec4(mix(fondo,c,niebla),1.);}`);
    g.linkProgram(p); g.useProgram(p); g.enable(g.DEPTH_TEST); g.enable(g.POLYGON_OFFSET_FILL);
    const V = [], q = (a, b, d, e, f) => [[a, 0, 0], [b, 1, 0], [d, 1, 1], [a, 0, 0], [d, 1, 1], [e, 0, 1]].forEach(([x, u, w]) => V.push(...x, u, w, f)), m = .5;
    q([-m, 1, m], [m, 1, m], [m, 1, -m], [-m, 1, -m], 0); q([-m, 0, m], [m, 0, m], [m, 1, m], [-m, 1, m], 1); q([m, 0, m], [m, 0, -m], [m, 1, -m], [m, 1, m], 2);
    g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array(V), g.STATIC_DRAW); [0, 1].forEach(i => { g.enableVertexAttribArray(i); g.vertexAttribPointer(i, 3, g.FLOAT, false, 24, i * 12); });
    const R = 27, K = []; for (let x = -R; x <= R; x++) for (let z = -R; z <= R; z++) if (Math.hypot(x, z) <= R) K.push(x, z, Math.random());
    g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array(K), g.STATIC_DRAW); g.enableVertexAttribArray(2); g.vertexAttribPointer(2, 3, g.FLOAT, false, 0, 0); g.vertexAttribDivisor(2, 1);
    const tex = g.createTexture(); g.bindTexture(g.TEXTURE_2D, tex); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, 1, 1, 0, g.RGBA, g.UNSIGNED_BYTE, new Uint8Array(4));
    const ponerLogo = () => { const z = document.createElement('canvas'); z.width = z.height = 512; z.getContext('2d').drawImage(lo, 56, 56, 400, 400); g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL, true); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, z); g.generateMipmap(g.TEXTURE_2D); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR_MIPMAP_LINEAR); }; if (lo.complete && lo.naturalWidth) ponerLogo(); else lo.addEventListener('load', () => { ponerLogo(); pintar && pintar(); }, { once: true });
    const loc = {}, u = n => loc[n] ??= g.getUniformLocation(p, n);
    return (L, onda, late, alto) => { const f = cel.matches ? [.0706, .0784, .0863] : [.0667, .0784, .0941]; g.viewport(0, 0, lienzo.width, lienzo.height); g.clearColor(...f, 1); g.clear(g.COLOR_BUFFER_BIT | g.DEPTH_BUFFER_BIT);
      g.uniform3f(u('E'), ...cam.e); g.uniform3f(u('Fw'), ...cam.f); g.uniform3f(u('Ri'), ...cam.r); g.uniform3f(u('Up'), ...cam.u); g.uniform4f(u('O'), cam.t * W / H, cam.t, cam.ox, cam.oy); g.uniform4fv(u('L'), L.flat()); g.uniform2f(u('Wa'), ...onda); g.uniform1f(u('t'), T); g.uniform3f(u('fondo'), ...f); g.uniform1f(u('lado'), 3); g.uniform1f(u('alto'), alto);
      g.uniform1f(u('nu'), 0); g.drawArraysInstanced(g.TRIANGLES, 0, 18, K.length / 3); g.uniform1f(u('nu'), 1 + late); g.drawArraysInstanced(g.TRIANGLES, 0, 18, 1); };
  };
  lo.src = 'assets/img/marca/icono-512.png';
  let suelo = g ? iniciar() : null;
  if (g) { lienzo.addEventListener('webglcontextlost', e => { e.preventDefault(); suelo = null; }); lienzo.addEventListener('webglcontextrestored', () => { suelo = iniciar(); pintar && pintar(); }); }
  else lo.addEventListener('load', () => pintar && pintar());
  /* Sin WebGL2: el núcleo se dibuja en 2D y el fondo queda liso */
  const nucleo2D = alto => { const k = 1.5, P = (x, y, z) => aPant([x, y, z]), cara = (q, col) => { c.beginPath(); q.forEach((p, i) => c[i ? 'lineTo' : 'moveTo'](...p)); c.closePath(); c.fillStyle = col; c.fill(); c.strokeStyle = '#c6f432'; c.lineWidth = 1.6; c.stroke(); };
    const a = P(-k, alto, -k), b = P(k, alto, -k), d = P(k, alto, k), e = P(-k, alto, k); cara([e, d, P(k, 0, k), P(-k, 0, k)], '#1b1f25'); cara([d, b, P(k, 0, -k), P(k, 0, k)], '#13161a'); cara([a, b, d, e], '#14171b');
    if (lo.complete && lo.naturalWidth) { c.save(); c.transform((b[0] - a[0]) / 512, (b[1] - a[1]) / 512, (e[0] - a[0]) / 512, (e[1] - a[1]) / 512, ...a); c.drawImage(lo, 56, 56, 400, 400); c.restore(); } };

  /* Lugares y rutas, calculados con la cámara en reposo */
  let sitios = null, rutas = [], firma = '';
  const LADO = 3, detras = [];
  const alNucleo = a => { const porX = Math.abs(a[0]) > Math.abs(a[2]), s = Math.sign(porX ? a[0] : a[2]), b = porX ? [s * LADO / 2, a[1], 0] : [0, a[1], s * LADO / 2], co = porX ? [a[0], a[1], 0] : [0, a[1], a[2]]; const P = redondear([a, co, b]); P.detras = s < 0; return P; };
  const ruta = (a, b) => { const co = Math.abs(b[0] - a[0]) > Math.abs(b[2] - a[2]) ? [a[0], a[1], b[2]] : [b[0], a[1], a[2]]; return redondear([a, co, b]); };
  const redondear = P => { const o = [P[0]]; for (let i = 1; i < P.length - 1; i++) { const [a, b, d] = [P[i - 1], P[i], P[i + 1]], la = Math.hypot(a[0] - b[0], a[2] - b[2]), ld = Math.hypot(d[0] - b[0], d[2] - b[2]), r = Math.min(1.1, la / 2, ld / 2), A = b.map((v, j) => v + (a[j] - v) * r / (la || 1)), B = b.map((v, j) => v + (d[j] - v) * r / (ld || 1)); for (let s = 0; s <= 6; s++) { const t = s / 6, w = 1 - t; o.push(b.map((v, j) => w * w * A[j] + 2 * w * t * v + t * t * B[j])); } } o.push(P[P.length - 1]);
    const ac = [0]; for (let i = 1; i < o.length; i++) ac.push(ac[i - 1] + Math.hypot(o[i][0] - o[i - 1][0], o[i][2] - o[i - 1][2])); const n = 64, z = []; for (let i = 0, j = 0; i <= n; i++) { const x = ac[ac.length - 1] * i / n; while (j < o.length - 2 && ac[j + 1] < x) j++; const v = (x - ac[j]) / (ac[j + 1] - ac[j] || 1); z.push(o[j].map((q, m) => q + (o[j + 1][m] - q) * v)); } return z; };
  const colocar = () => { const mo = cel.matches, h = caja(hueco), corta = mo && h.h < 290, y0 = corta ? h.y + (h.h - 112) * .62 : mo ? h.cy - 8 : H * .5, x0 = mo ? W / 2 : W / 2 + Math.min(W, 1240) * .185; cam.d = mo ? H / 2 / cam.t / (corta ? 21 : 33) : H / 2 / cam.t / Math.max(46, Math.min(66, W * .043)); cam.ox = x0 / W * 2 - 1; cam.oy = 1 - y0 / H * 2; poner(0, 0); po.classList.toggle('r3-corta', corta); const Y = .95;
    const izq = W / 2 + Math.min(W, 1240) * .005, der = Math.min(W - 24, W / 2 + 576) - 104, fy = [.17, .5, .83];
    const pe = [0, 1, 2].map(i => mo ? [W * .3, corta ? h.y - 24 : h.y + 42] : [izq + [10, -14, 10][i], H * fy[i]]), ps = [0, 1, 2].map(i => mo ? [W / 2, h.y + h.h - 64] : [der, H * fy[i]]);
    const E = pe.map(q => aSuelo(...q, Y)), S = ps.map(q => aSuelo(...q, Y)), lejos = pe.map((q, i) => mo ? aSuelo(q[0] + (i - 1) * 90, -30, Y) : aSuelo(-60, q[1] + [70, 40, -30][i], Y));
    sitios = { E, S }; rutas = [0, 1, 2].map(i => [ruta(lejos[i], E[i]), alNucleo(E[i]), (P => { const d = P.detras; P = P.slice().reverse(); P.detras = d; return P; })(alNucleo(S[i]))]); };

  const CICLO = 3.6, INI = 1.7, tr = (x, a, b) => lim((x - a) / (b - a), 0, 1), sal3 = x => 1 - (1 - x) ** 3, rebote = x => x <= 0 ? 0 : x >= 1 ? 1 : 1 + 2.2 * (x - 1) ** 3 + 1.2 * (x - 1) ** 2;
  const linea = (P, a, b, col, w) => { const i0 = Math.max(0, Math.floor(a * 64)), i1 = Math.min(64, Math.ceil(b * 64)); if (i1 <= i0) return; c.beginPath(); for (let i = i0; i <= i1; i++) c[i > i0 ? 'lineTo' : 'moveTo'](...P[i]); c.strokeStyle = col; c.lineWidth = w; c.stroke(); };
  return () => {
    const f = [W, H, D, hueco.offsetHeight].join(); if (f !== firma) { sobre.width = W * D; sobre.height = H * D; colocar(); firma = f; }
    const tx = raton[0] > -999 && !cel.matches ? raton[0] / W - .5 : Math.sin(T * .35) * .22, ty = raton[1] > -999 && !cel.matches ? raton[1] / H - .5 : Math.cos(T * .3) * .15; if (!pausa) { gx += (tx - gx) * .05; gy += (ty - gy) * .05; } poner(-gx * .15, gy * .08);
    const x = T - INI, n = Math.floor(x / CICLO), s = x < 0 ? -1 : n % 3, l = x < 0 ? -1 : x - n * CICLO, conecta = sal3(tr(T, .45, 1.15)), nace = tr(T, .05, .7);
    const v0 = suave(tr(l, 0, .6)), v1 = suave(tr(l, .6, 1.3)), v2 = suave(tr(l, 1.45, 2.1)), fin = 1 - tr(l, 3.3, 3.6), late = l > 1.25 ? Math.exp(-(l - 1.25) * 2.2) : 0, llega = tr(l, 2.05, 2.25) * fin;
    encender(l > 1.3 ? s : l < 0 ? -1 : n ? (s + 2) % 3 : -1);
    // Luces del suelo: pulso, núcleo, resultado y halo fijo
    const R = s < 0 ? null : rutas[s], en = (P, u) => P[Math.round(u * 64)], cab = !R ? null : l < .6 ? en(R[0], v0) : l < 1.3 ? en(R[1], v1) : l > 1.45 && l < 2.12 ? en(R[2], v2) : null;
    const L = [cab ? [cab[0], cab[2], 1.15, 1.5] : [99, 99, 0, 1], [0, 0, .32 * conecta + .1 * Math.sin(T * 2) * conecta + late * .8, 3.3 + late * 1.6], R && llega ? [sitios.S[s][0], sitios.S[s][2], llega * .8, 2.3] : [99, 99, 0, 1], R && l > .45 && l < 1.6 ? [sitios.E[s][0], sitios.E[s][2], .7 * (1 - tr(l, 1.1, 1.6)), 1.7] : [99, 99, 0, 1]];
    const intro = tr(T, 1, 2.3), onda = T < 2.4 && T > 1 ? [intro * 27, 1.2 * (1 - intro * .6)] : l > 1.25 ? [(l - 1.25) * 9, .55 * Math.max(0, 1 - (l - 1.25) / 1.1)] : [0, 0];
    const altoN = 1.75 * rebote(tr(T, .2, .9)) * (1 + late * .16) + .01; suelo && suelo(L, onda, Math.min(1, late + .12 + (T < 2 ? tr(T, .9, 1.1) * (1 - tr(T, 1.2, 2)) : 0)), altoN);
    // Rayos
    c.setTransform(D, 0, 0, D, 0, 0); c.clearRect(0, 0, W, H); c.lineCap = c.lineJoin = 'round'; const m = cel.matches ? .7 : 1, pant = rutas.map(r => r.map(P => Object.assign(P.map(aPant), { detras: P.detras })));
    // El núcleo tapa los rayos que llegan por detrás
    const k = LADO / 2, silueta = [[-k, 0, k], [k, 0, k], [k, 0, -k], [k, altoN, -k], [-k, altoN, -k], [-k, altoN, k]].map(aPant), tapar = (P, fn) => { if (!P.detras) return fn(); c.save(); c.beginPath(); c.rect(0, 0, W, H); silueta.forEach((q, i) => c[i ? 'lineTo' : 'moveTo'](...q)); c.closePath(); c.clip('evenodd'); fn(); c.restore(); };
    if (!suelo) nucleo2D(altoN);
    const una = cel.matches, vis = i => una ? i === Math.max(0, s) : true;
    pant.forEach((r, i) => { if (!vis(i)) return; linea(r[0], 0, conecta, 'rgba(120,132,148,.30)', 1.6 * m); [r[1], r[2]].forEach((P, j) => { const a = j ? 0 : 1 - conecta, b = j ? conecta : 1; tapar(P, () => { linea(P, a, b, 'rgba(8,10,13,.75)', 8 * m); linea(P, a, b, 'rgba(136,149,166,.75)', 2.4 * m); }); }); });
    c.globalCompositeOperation = 'lighter';
    if (R) { const r = pant[s], brillo = (P, a, b, k) => tapar(P, () => { linea(P, a, b, `rgba(${LIMA},${.10 * k})`, 26 * m); linea(P, a, b, `rgba(${LIMA},${.22 * k})`, 12 * m); linea(P, a, b, `rgba(${LIMA},${.95 * k})`, 4 * m); }); if (l < 1.3) brillo(r[0], Math.max(0, v0 - .5), v0, 1 - tr(l, .6, 1)); if (v1 > 0) brillo(r[1], 0, v1, 1 - tr(l, 1.6, 2.4)); if (v2 > 0) brillo(r[2], 0, v2, fin); }
    const halo = (q, r, a) => { const h = c.createRadialGradient(...q, 0, ...q, r); h.addColorStop(0, `rgba(${LIMA},${a})`); h.addColorStop(1, `rgba(${LIMA},0)`); c.fillStyle = h; c.fillRect(q[0] - r, q[1] - r, 2 * r, 2 * r); };
    halo(aPant([0, altoN * .6, 0]), (cel.matches ? 170 : 380) * (1 + late * .25), (.15 + late * .2) * conecta); if (cab) tapar({ detras: l < .6 ? false : (l < 1.3 ? rutas[s][1] : rutas[s][2]).detras }, () => { const q = aPant(cab); halo(q, 70 * m, .6); c.globalCompositeOperation = 'source-over'; c.fillStyle = '#f1ffbf'; const k = 6.5 * m; c.fillRect(q[0] - k, q[1] - k, 2 * k, 2 * k); });
    c.globalCompositeOperation = 'source-over';
    // Tarjetas: sueltas y apagadas al inicio; se conectan al núcleo
    const poneT = (e, P, i, on, k) => { const q = aPant(P), a = sal3(tr(nace, i * .06, .6 + i * .06)), ab = 1 - sal3(tr(T, .4, 1.1)), d = [[-60, -40], [-90, 10], [-50, 50], [70, -50], [90, 0], [60, 60]][i]; e.style.opacity = a * (T < 1.1 ? .45 + .55 * tr(T, .7, 1.1) : 1); e.style.transform = `translate(${q[0] + d[0] * ab * m}px,${q[1] + d[1] * ab * m}px) translate(-50%,-50%) rotate(${(i % 2 ? 6 : -6) * ab}deg) scale(${1 + .06 * k})`; e.classList.toggle('on', on); };
    ent.forEach((e, i) => { const on = s === i && l > .45 && l < 1.9; poneT(e, sitios.E[i], i, on, on ? Math.sin(tr(l, .45, .85) * Math.PI) : 0); if (una) e.style.opacity = i === s ? tr(l, .3, .5) * (1 - tr(l, 3.2, 3.5)) : 0; });
    sal.forEach((e, i) => { const on = s === i && l > 2.05 && l < 3.45; poneT(e, sitios.S[i], i + 3, on, on ? Math.sin(tr(l, 2.05, 2.5) * Math.PI) : 0); if (una) e.style.opacity = i === s ? tr(l, 1.95, 2.2) * (1 - tr(l, 3.3, 3.55)) : 0; });
    // Resultados
    const res = i => s === i && l > .6 ? tr(l, 2.1, 2.9) : (n > 0 || quieto) ? 1 : 0; const b = res(0); sal[0].querySelectorAll('u').forEach((e, i) => e.style.setProperty('--v', sal3(tr(b, i * .12, .5 + i * .12)).toFixed(3))); sal[1].style.setProperty('--v', sal3(res(1)).toFixed(3));
    const letras = RESP.slice(0, Math.round(res(2) * RESP.length)); if (txt.textContent !== letras) txt.textContent = letras;
  };
}

/* Bucle, tamaño, mouse y pausa */
pintar = red();
const b = $('.po-pausa'), trazo = b.querySelector('path'); let visible = true, cuadro = 0, ant = 0, tope = 2, lentos = 0;
const medir = () => { if (!po.clientWidth || !po.clientHeight) return; W = po.clientWidth; H = po.clientHeight; D = Math.min(devicePixelRatio || 1, tope); lienzo.width = W * D; lienzo.height = H * D; pintar(); };
const paso = x => { const real = x - ant, d = Math.min(.05, real / 1000); ant = x; T += d; pintar();
  // Equipo lento (menos de 25 cuadros por segundo sostenidos): baja la resolución
  if (tope > 1 && real < 250) { lentos = real > 40 ? lentos + 1 : Math.max(0, lentos - 2); if (lentos > 40) { tope = tope > 1.5 ? 1.5 : 1; lentos = 0; medir(); } }
  cuadro = requestAnimationFrame(paso); };
const seguir = () => { const anda = !pausa && visible; if (anda && !cuadro) { ant = performance.now(); cuadro = requestAnimationFrame(paso); } else if (!anda && cuadro) { cancelAnimationFrame(cuadro); cuadro = 0; }
  b.classList.toggle('quieta', pausa); b.setAttribute('aria-label', pausa ? 'Reproducir animación' : 'Pausar animación'); trazo.setAttribute('d', pausa ? 'M3 1l11 7-11 7z' : 'M3 2h3.5v12H3zM9.5 2H13v12H9.5z'); };
b.hidden = false; b.addEventListener('click', () => { pausa = !pausa; seguir(); });
if (mqQuieto.addEventListener) mqQuieto.addEventListener('change', () => { pausa = mqQuieto.matches; seguir(); });
if (matchMedia('(hover: hover)').matches) { po.addEventListener('pointermove', e => { const q = po.getBoundingClientRect(); raton = [e.clientX - q.left, e.clientY - q.top]; }); po.addEventListener('pointerleave', () => { raton = [-9999, -9999]; }); }
if ('ResizeObserver' in window) new ResizeObserver(medir).observe(po); else addEventListener('resize', medir);
if ('IntersectionObserver' in window) new IntersectionObserver(e => { visible = e[e.length - 1].isIntersecting; seguir(); }).observe(po);
medir(); seguir(); if (document.fonts) document.fonts.ready.then(medir);
})();
