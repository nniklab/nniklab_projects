/* Qué puedes lograr: tarjeta animada "Un pedido, de principio a fin" y flechas de la fila en computador.
   Mapa en 2D (SVG) con el estilo del video del pedido por WhatsApp. Todo se dibuja a partir de t, en segundos.
   Los pedidos y los valores son inventados. Los íconos de WhatsApp y Google Sheets son marcas de sus dueños. */
(function () {
'use strict';
const IC = {
  whatsapp: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 256 258\" width=\"256\" height=\"258\"><defs>\n        <linearGradient x1=\"49.9999726%\" y1=\"100.000225%\" x2=\"49.9999726%\" y2=\"4.85578831e-05%\" id=\"whatsappLinearGradient-1\">\n            <stop stop-color=\"#1FAF38\" offset=\"0%\"></stop>\n            <stop stop-color=\"#60D669\" offset=\"100%\"></stop>\n        </linearGradient>\n        <linearGradient x1=\"50.0000414%\" y1=\"100.000108%\" x2=\"50.0000414%\" y2=\"-0.000129944756%\" id=\"whatsappLinearGradient-2\">\n            <stop stop-color=\"#F9F9F9\" offset=\"0%\"></stop>\n            <stop stop-color=\"#FFFFFF\" offset=\"100%\"></stop>\n        </linearGradient>\n    </defs>\n    <g>\n        <path d=\"M5.46329987,127.456258 C5.45681909,149.133181 11.1210232,170.299417 21.890788,188.954998 L21.890788,188.954998 L4.43285541,252.697385 L69.6645263,235.593304 C87.6357369,245.388359 107.871333,250.558727 128.464668,250.563912 L128.464668,250.563912 L128.519107,250.563912 C196.334018,250.563912 251.537325,195.380046 251.565851,127.55347 L251.565851,127.55347 C251.578802,94.6855323 238.790922,63.7799755 215.557316,40.5282231 L215.557316,40.5282231 C192.327598,17.2777669 161.43241,4.46655548 128.513922,4.45229776 L128.513922,4.45229776 C60.6912344,4.45229776 5.49181531,59.6322745 5.46329987,127.456258\" fill=\"url(#whatsappLinearGradient-1)\"></path>\n        <path d=\"M1.07062531,127.416078 C1.06284837,149.873286 6.93054909,171.796478 18.0839762,191.11958 L18.0839762,191.11958 L0,257.147091 L67.5712334,239.429927 C86.1892261,249.581425 107.15067,254.933255 128.481518,254.941032 L128.481518,254.941032 L128.535957,254.941032 C198.783754,254.941032 255.970181,197.772751 256,127.518474 L256,127.518474 C256.011658,93.4697375 242.763642,61.4533745 218.700495,37.3681934 L218.700495,37.3681934 C194.63346,13.2856047 162.632651,0.0142577221 128.535957,0 L128.535957,0 C58.2751986,0 1.09914076,57.1592078 1.07062531,127.416078 L1.07062531,127.416078 Z M41.3098055,187.792346 L38.7874848,183.787222 C28.1810358,166.922929 22.5829356,147.435216 22.5907045,127.423855 L22.5907045,127.423855 C22.6140434,69.0294095 70.1376234,21.5213834 128.576138,21.5213834 L128.576138,21.5213834 C156.875124,21.5330488 183.472256,32.5646372 203.47584,52.5811829 L203.47584,52.5811829 C223.479424,72.5990247 234.486386,99.2091187 234.478613,127.510697 L234.478613,127.510697 C234.452686,185.906438 186.92781,233.420945 128.535957,233.420945 L128.535957,233.420945 L128.49448,233.420945 C109.481159,233.410576 90.8346512,228.305015 74.571775,218.656426 L74.571775,218.656426 L70.7014515,216.360933 L30.6035524,226.874058 L41.3098055,187.792346 Z\" fill=\"url(#whatsappLinearGradient-2)\"></path>\n        <path d=\"M96.6782434,74.1484502 C94.2920192,68.8445776 91.781364,68.7382928 89.5117939,68.6449695 C87.6544015,68.565904 85.5300009,68.5710189 83.4081926,68.5710189 C81.2837921,68.5710189 77.8334233,69.369521 74.9157749,72.5554738 C71.9955342,75.7427228 63.7675324,83.4470773 63.7675324,99.1163139 C63.7675324,114.786847 75.181487,129.928547 76.7718711,132.05554 C78.3648475,134.178645 98.8052363,167.362845 131.176746,180.128691 C158.081068,190.737732 163.556033,188.627589 169.395218,188.096165 C175.234404,187.566037 188.238742,180.394403 190.891975,172.957057 C193.546503,165.521006 193.546503,159.146509 192.750663,157.815356 C191.954823,156.488091 189.830423,155.690955 186.645766,154.099275 C183.459813,152.506298 167.802242,144.800648 164.883297,143.737799 C161.963057,142.676247 159.839952,142.146119 157.715552,145.334664 C155.592447,148.519321 149.492734,155.690955 147.634046,157.815356 C145.776654,159.943645 143.917965,160.209357 140.733309,158.61638 C137.547356,157.018219 127.289573,153.658582 115.121255,142.809751 C105.652831,134.367884 99.2614834,123.942897 97.4027949,120.754351 C95.5454026,117.569695 97.204483,115.84451 98.8013479,114.256719 C100.232305,112.82965 101.987301,110.538045 103.580277,108.679357 C105.169365,106.819372 105.699493,105.492108 106.761045,103.367707 C107.823894,101.242011 107.292469,99.382026 106.496629,97.7890496 C105.699493,96.1960732 99.5103455,80.4464749 96.6782434,74.1484502\" fill=\"#FFFFFF\"></path>\n    </g></svg>",
  hojas: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"2.793 -0.48 18.415 24.96\" width=\"18.41\" height=\"24.96\" fill=\"#34A853\"><path d=\"M11.318 12.545H7.91v-1.909h3.41v1.91zM14.728 0v6h6l-6-6zm1.363 10.636h-3.41v1.91h3.41v-1.91zm0 3.273h-3.41v1.91h3.41v-1.91zM20.727 6.5v15.864c0 .904-.732 1.636-1.636 1.636H4.909a1.636 1.636 0 0 1-1.636-1.636V1.636C3.273.732 4.005 0 4.909 0h9.318v6.5h6.5zm-3.273 2.773H6.545v7.909h10.91v-7.91zm-6.136 4.636H7.91v1.91h3.41v-1.91z\"/></svg>"
};
const T = 16.4, L = '#c6f432', N = '#111418', G = '#667078';
const caja = document.querySelector('.ped');
if (!caja) return;
caja.classList.add('ped-viva');
const svg = caja.querySelector('.ped-lienzo');
const pasos = [...caja.querySelectorAll('.ped-pasos li')], textos = pasos.map(p => p.textContent);
const rot = document.createElement('p'); rot.className = 'ped-rot'; rot.setAttribute('aria-hidden', 'true'); caja.append(rot);
const lim = x => Math.min(1, Math.max(0, x)), tr = (t, a, b) => lim((t - a) / (b - a));
const io = x => x < .5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2, out = x => 1 - (1 - x) ** 3;
const reb = x => x <= 0 ? 0 : x >= 1 ? 1 : 1 + 2.7 * (x - 1) ** 3 + 1.7 * (x - 1) ** 2, mez = (a, b, k) => a + (b - a) * k;
const LLEGA = [.9, 4.5, 8.1, 11.5], SALE = [3.6, 7.2, 10.6], VUELVE = 14, APAGA = T - .7;

// Nodos del mapa: x, y del centro y medidas
const NODOS = [{ x: 0, y: 0, w: 104, h: 96, n: 'Llega un pedido' }, { x: 400, y: 0, w: 214, h: 96, n: 'Interpreta' }, { x: 0, y: 372, w: 104, h: 96, n: 'Registra' }, { x: 400, y: 372, w: 104, h: 96, n: 'Actualiza' }];
const uri = s => 'data:image/svg+xml,' + encodeURIComponent(s);
const tx = (x, y, s, z, c, p = 400, f = 'Inter', a = 'start', ex = '') => `<text x="${x}" y="${y}" font-family="${f}" font-size="${z}" font-weight="${p}" fill="${c}" text-anchor="${a}" ${ex}>${s}</text>`;
const re = (x, y, w, h, r, c, ex = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" ${ex}/>`;
const im = (k, x, y, z) => `<image href="${uri(IC[k])}" x="${x - z / 2}" y="${y - z / 2}" width="${z}" height="${z}"/>`;
const chispa = (x, y, e, c) => `<path transform="translate(${x} ${y}) scale(${e})" d="M0-12C1.6-3.6 3.6-1.6 12 0 3.6 1.6 1.6 3.6 0 12-1.6 3.6-3.6 1.6-12 0-3.6-1.6-1.6-3.6 0-12z" fill="${c}"/>`;
const barras = (x, y, e, c) => `<g transform="translate(${x} ${y}) scale(${e})" fill="${c}"><rect x="-17" y="2" width="9" height="14" rx="1.5"/><rect x="-4.500" y="-7" width="9" height="23" rx="1.500"/><rect x="8" y="-17" width="9" height="33" rx="1.500"/></g>`;
const dentro = [im('whatsapp', 0, 0, 52), chispa(-74, -2, 1.5, N) + chispa(-55, 17, .55, N) + tx(-44, 7, 'IA lee el pedido', 18, N, 600), im('hojas', 0, 0, 52), barras(0, 0, 1.4, N)];

// Tarjetas de cada paso (300 × 158), sobre su nodo
const cab = (ico, s) => ico + tx(46, 27, s, 14.5, N, 600) + re(0, 42, 300, 1.2, 0, '#e3e5e2');
const P = [
  cab(im('whatsapp', 27, 22, 20), 'Cliente') + tx(284, 27, '10:24', 11.5, G, 400, 'JetBrains Mono', 'end') + `<g data-a="msj"><path d="M26 58h240a10 10 0 0 1 10 10v66a10 10 0 0 1-10 10H36a10 10 0 0 1-10-10V68L16 58z" fill="#d9fdd3"/>${tx(40, 85, '', 17, '#111b21', 500, 'Inter', 'start', 'data-a="l1"')}${tx(40, 109, '', 17, '#111b21', 500, 'Inter', 'start', 'data-a="l2"')}<path data-a="vis" d="M246 130l4 4 9-10M253 131l3 3 9-10" fill="none" stroke="#34a3e0" stroke-width="1.800" stroke-linecap="round" stroke-linejoin="round"/></g>`,
  cab(chispa(27, 22, .85, N), 'Lo que pidió el cliente') + [['2', 'Café molido'], ['1', 'Miel de abeja'], ['Hoy', 'Entrega']].map(([a, b], i) => `<g data-a="d${i}">${re(14, 51 + i * 34, 272, 29, 7, '#eff1ee')}${re(18, 55 + i * 34, 42, 21, 5, N)}${tx(39, 70.5 + i * 34, a, 13.5, L, 600, 'Inter', 'middle')}${tx(72, 71 + i * 34, b, 15, N, 600)}</g>`).join(''),
  cab(im('hojas', 27, 22, 20), 'Pedidos de hoy') + [['1046', 'Café y té', '$9.70'], ['1047', 'Té, 2 unidades', '$6.40']].map((f, i) => tx(18, 65 + i * 30, f[0], 13.5, G) + tx(66, 65 + i * 30, f[1], 14, N) + tx(282, 65 + i * 30, f[2], 14, N, 400, 'Inter', 'end') + re(14, 74 + i * 30, 272, 1, 0, '#e3e5e2')).join('') + `<clipPath id="ped-f"><rect data-a="fila" x="8" y="108" width="284" height="40"/></clipPath><g clip-path="url(#ped-f)">${re(8, 109, 284, 38, 8, L)}${tx(18, 133, '1048', 14.5, N, 600)}${tx(66, 133, '2 café, 1 miel', 15, N, 600)}${tx(282, 133, '$21.00', 15, N, 600, 'Inter', 'end')}</g>`,
  cab(barras(27, 22, .55, N), 'Ventas de hoy') + tx(18, 92, '', 33, N, 700, 'Space Grotesk', 'start', 'data-a="tot"') + `<g data-a="mas">${re(18, 108, 86, 26, 6, L)}${tx(61, 126, '+ $21.00', 14, N, 600, 'Inter', 'middle')}</g>` + [30, 44, 36, 56].map((h, i) => re(168 + i * 24, 146 - h, 17, h, 3, '#c9ccc4')).join('') + `<rect data-a="bar" x="264" width="17" rx="3" fill="${N}"/>`
];

const borde = (a, b) => { const A = NODOS[a], B = NODOS[b]; return A.y === B.y ? `M${A.x + A.w / 2 + 2} ${A.y}C${A.x + 150} ${A.y - 26} ${B.x - B.w / 2 - 70} ${B.y + 26} ${B.x - B.w / 2 - 2} ${B.y}` : `M${A.x + A.w / 2 + 2} ${A.y}C${A.x + 230} ${A.y} ${A.x + 215} ${A.y + 150} ${A.x + 60} ${A.y + 158}S${B.x - 215} ${B.y - 205} ${B.x - 205} ${B.y - 90}S${B.x - 120} ${B.y} ${B.x - B.w / 2 - 2} ${B.y}`; };
const caminos = [borde(0, 1), borde(1, 2), borde(2, 3)];
svg.innerHTML = `<defs><pattern id="ped-p" width="34" height="34" patternUnits="userSpaceOnUse"><circle cx="17" cy="17" r="1.500" fill="#363c45"/></pattern>
<radialGradient id="ped-h"><stop offset="0" stop-color="${L}" stop-opacity=".34"/><stop offset="1" stop-color="${L}" stop-opacity="0"/></radialGradient>
<filter id="ped-s" x="-30%" y="-30%" width="160%" height="180%"><feDropShadow dx="0" dy="10" stdDeviation="11" flood-color="#000" flood-opacity=".5"/></filter></defs>
<g data-a="mundo"><rect x="-1400" y="-1400" width="3200" height="3200" fill="url(#ped-p)"/>
${caminos.map((d, i) => `<path d="${d}" fill="none" stroke="#4a525d" stroke-width="5" stroke-linecap="round"/><path data-a="c${i}" d="${d}" fill="none" stroke="${L}" stroke-width="6.500" stroke-linecap="round"/>`).join('')}
${NODOS.map((n, i) => `<g transform="translate(${n.x} ${n.y})"><circle data-a="h${i}" r="${n.w / 2 + 74}" fill="url(#ped-h)"/><g data-a="n${i}"><rect data-a="v${i}" x="${-n.w / 2 - 4}" y="${-n.h / 2 - 3}" width="${n.w + 8}" height="${n.h + 11}" rx="22" fill="${L}"/>${re(-n.w / 2, -n.h / 2, n.w, n.h, 18, '#f4f4f2')}${dentro[i]}<g data-a="k${i}"><circle cx="${n.w / 2 - 6}" cy="${n.h / 2 - 5}" r="14" fill="${L}" stroke="${N}" stroke-width="2.500"/><path d="M${n.w / 2 - 12} ${n.h / 2 - 5}l4.500 4.500 8-9" fill="none" stroke="${N}" stroke-width="2.800" stroke-linecap="round" stroke-linejoin="round"/></g></g>${tx(0, n.h / 2 + 34, n.n, 17, '#e5e7eb', 600, 'Inter', 'middle')}</g>`).join('')}
<g data-a="paq"><circle r="58" fill="url(#ped-h)"/><rect data-a="cubo" x="-13" y="-13" width="26" height="26" rx="5" fill="${L}"/></g>
${NODOS.map((n, i) => `<g data-a="p${i}"><g filter="url(#ped-s)">${re(0, 0, 300, 158, 14, '#ffffff')}</g>${P[i]}</g>`).join('')}</g>`;
const e = {}; svg.querySelectorAll('[data-a]').forEach(x => e[x.dataset.a] = x);
const at = (k, o) => { for (const n in o) e[k].setAttribute(n, o[n]); };
const largo = [0, 1, 2].map(i => { const l = e['c' + i].getTotalLength(); at('c' + i, { 'stroke-dasharray': l + ' ' + (l + 20) }); return l; });
let W = 0, H = 0, arr = 92; // arr: alto que ocupa el título (una o dos líneas)
const titulo = caja.querySelector('.ped-cab');

function pintar(t) {
  t = ((t % T) + T) % T; const ap = 1 - tr(t, APAGA, T - .05);
  // Cámara: del mapa completo a cada paso y de vuelta. El área libre deja fuera el título y el rótulo
  const aba = 84, alto = H - arr - aba, util = W - (W < 300 && innerWidth > 760 ? 16 : 36);
  const z1 = Math.min(1.35, util / 316, alto / 336), cerca = i => ({ x: NODOS[i].x, y: NODOS[i].y - 72, z: z1 }), todo = { x: 228, y: 196, z: Math.min(util / 580, alto / 536) };
  const K = [[0, todo], [.9, cerca(0)], [3.6, cerca(0)], [4.6, cerca(1)], [7.2, cerca(1)], [8.2, cerca(2)], [10.6, cerca(2)], [11.6, cerca(3)], [VUELVE - .4, cerca(3)], [VUELVE + .7, todo], [T, todo]];
  let i = 0; while (i < K.length - 2 && t >= K[i + 1][0]) i++;
  const A = K[i][1], B = K[i + 1][1], k = io(tr(t, K[i][0], K[i + 1][0])), viaje = A !== B && A.z === B.z ? Math.sin(k * Math.PI) * .16 : 0;
  const z = mez(A.z, B.z, k) * (1 - viaje), cx = mez(A.x, B.x, k) + Math.sin(t / T * Math.PI * 2) * 3, cy = mez(A.y, B.y, k);
  at('mundo', { transform: `translate(${W / 2} ${arr + alto / 2}) scale(${z}) translate(${-cx} ${-cy})` });
  // Nodos
  NODOS.forEach((n, j) => { const a = tr(t, LLEGA[j] - .1, LLEGA[j] + .2) * ap, g = tr(t, LLEGA[j], LLEGA[j] + .45), listo = [3.3, 6.6, 10, 12.9][j];
    at('v' + j, { opacity: a }); at('h' + j, { opacity: a * (.7 + .3 * Math.sin(t * 3 + j)) }); at('n' + j, { transform: `scale(${1 - Math.sin(g * Math.PI) * .07})` });
    const c = reb(tr(t, listo, listo + .35)) * ap; at('k' + j, { transform: `translate(${(n.w / 2 - 6) * (1 - c)} ${(n.h / 2 - 5) * (1 - c)}) scale(${Math.max(.001, c)})` });
    const s = [.95, 4.75, 8.35, 11.75][j], f = [3.5, 7.1, 10.5, VUELVE - .3][j], q = out(tr(t, s, s + .4)) * (1 - io(tr(t, f, f + .3)));
    at('p' + j, { opacity: q, visibility: q > .01 ? 'visible' : 'hidden', transform: `translate(${n.x} ${n.y - n.h / 2 - 20 + (1 - q) * 30}) scale(${.86 + .14 * q}) translate(-150 -158)` }); });
  // 1. El cliente escribe
  const m1 = 'Quiero 2 cafés molidos', m2 = 'y 1 miel, para hoy', l = Math.floor(tr(t, 1.35, 2.5) * (m1.length + m2.length)); e.l1.textContent = m1.slice(0, l); e.l2.textContent = m2.slice(0, Math.max(0, l - m1.length)); at('vis', { opacity: tr(t, 2.7, 2.85) });
  // 2. Los datos que saca la IA
  [0, 1, 2].forEach(j => { const q = out(tr(t, 5.2 + j * .3, 5.55 + j * .3)); at('d' + j, { opacity: q, transform: `translate(${(1 - q) * -16} 0)` }); });
  // 3. La fila nueva
  at('fila', { width: 284 * io(tr(t, 8.95, 9.55)) });
  // 4. El total sube
  const s4 = io(tr(t, 12.2, 12.9)); e.tot.textContent = '$' + (187.4 + 21 * s4).toFixed(2); at('mas', { opacity: tr(t, 12.85, 13.1) }); const hb = 40 + 44 * s4; at('bar', { y: 146 - hb, height: hb, fill: s4 > .02 ? '#a9d41f' : '#c9ccc4' });
  // Cables y paquete
  at('paq', { visibility: 'hidden' });
  largo.forEach((g, j) => { const q = io(tr(t, SALE[j] + .05, LLEGA[j + 1])); at('c' + j, { 'stroke-dashoffset': g * (1 - q), opacity: q > .002 ? ap : 0 }); if (q > .001 && q < .999) { const p = e['c' + j].getPointAtLength(g * q); at('paq', { visibility: 'visible', transform: `translate(${p.x} ${p.y})` }); at('cubo', { transform: `rotate(${q * 270})` }); } });
  // Rótulo y avance
  const n = t < LLEGA[1] - .3 ? 0 : t < LLEGA[2] - .3 ? 1 : t < LLEGA[3] - .3 ? 2 : 3; if (rot.textContent !== textos[n]) { rot.textContent = textos[n]; rot.animate([{ opacity: 0, translate: '0 6px' }, { opacity: 1, translate: '0 0' }], { duration: 260, easing: 'ease-out' }); }
  const cor = [.3, ...LLEGA.slice(1).map(x => x - .3), VUELVE]; pasos.forEach((p, j) => p.style.setProperty('--v', (tr(t, cor[j], cor[j + 1]) * ap).toFixed(3)));
}
let ahora = 0, previo = 0, ve = false; const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches; if (quieto) ahora = VUELVE + 1;
new ResizeObserver(() => { W = caja.clientWidth; H = caja.clientHeight; arr = Math.max(92, titulo.offsetTop + titulo.offsetHeight + 20); caja.style.setProperty('--arr', arr + 'px'); pintar(ahora); }).observe(caja);
new IntersectionObserver(x => { const v = x[x.length - 1].isIntersecting; if (v && !ve && !quieto) ahora = 0; ve = v; }, { threshold: .35 }).observe(caja); // empieza desde el inicio cada vez que la tarjeta aparece
requestAnimationFrame(function paso(x) { const dt = Math.min(.1, (x - previo) / 1000); previo = x; if (ve && !quieto) { ahora = (ahora + dt) % T; pintar(ahora); } requestAnimationFrame(paso); });

// Computador: flechas de la fila
const riel = document.querySelector('.par-riel'), [ant, sig] = document.querySelectorAll('.par-flechas button');
const estado = () => { const x = riel.scrollLeft, m = riel.scrollWidth - riel.clientWidth; ant.disabled = x < 8; sig.disabled = x > m - 8; };
const mover = d => { const w = riel.children[0].offsetWidth + 20, n = Math.max(1, Math.round((riel.clientWidth + 20) / w)); riel.scrollBy({ left: d * n * w, behavior: quieto ? 'auto' : 'smooth' }); };
ant.onclick = () => mover(-1); sig.onclick = () => mover(1); riel.addEventListener('scroll', estado, { passive: true }); new ResizeObserver(estado).observe(riel); estado();
// Celular: al llegar a la animación el carrusel deja de avanzar solo, para que se vea completa
new IntersectionObserver(x => { if (x[x.length - 1].isIntersecting && matchMedia('(max-width: 760px)').matches) riel.dispatchEvent(new Event('nk-frenar')); }, { threshold: .7 }).observe(caja);
})();
