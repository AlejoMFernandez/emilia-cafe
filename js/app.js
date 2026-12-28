const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const root = document.documentElement, quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
const ancho = matchMedia('(min-width: 1024px)');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const plata = v => v == null ? 'A confirmar' : '$' + String(Math.round(v)).replace(/\B(?=(\d{3})+$)/g, '.');
root.classList.add('js');

/* ---------- intro: el logo arranca al centro y vuelve a su esquina ---------- */
if (root.classList.contains('con-intro')) {
  const l = $('.hero__logo'), w = l.offsetWidth, h = l.offsetHeight, e = Math.min(innerWidth * .62, 460) / w;
  const x = (innerWidth - w * e) / 2 - l.offsetLeft, y = f => innerHeight * f - h * e / 2 - l.offsetTop;
  l.style.setProperty('--logo-ini', `translate(${x}px,${y(.45)}px) scale(${e})`);
  l.style.setProperty('--logo-sube', `translate(${x}px,${y(.12)}px) scale(${e})`);
  const foto = new Image(); foto.src = 'img/c/prensadito.webp';
  Promise.all([document.fonts.load('italic 800 40px "Shantell Sans"', 'ES'), foto.decode().catch(() => {})]).then(() => window.__arranca());
}

/* ---------- la mirada ---------- */
const mirar = (x, y) => { root.style.setProperty('--ex', x.toFixed(1) + 'px'); root.style.setProperty('--ey', y.toFixed(1) + 'px'); };
if (matchMedia('(hover: hover)').matches) {
  let cola = 0;
  addEventListener('pointermove', e => { if (cola) return; cola = requestAnimationFrame(() => { cola = 0; mirar((e.clientX / innerWidth - .5) * 17, (e.clientY / innerHeight - .5) * 11); }); }, { passive: true });
} else if (!quieto) setInterval(() => mirar((Math.random() - .5) * 15, (Math.random() - .4) * 8), 2600);

/* ---------- entradas ---------- */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visto'); io.unobserve(e.target); } }), { threshold: .2 });
$$('[data-as],[data-asoma]').forEach(el => io.observe(el));

/* ---------- hero ---------- */
const HERO = [['PRENSADITO', 'prensadito', 15500], ['TOSTÓN #4', 'toston-4', 19500], ['CHEESECAKE VASCO', 'cheesecake', 12000], ['CHIPÁ', 'chipa', 6500], ['ROLL DE CANELA', 'roll', 6500]];
let hi = 0, reloj = 0; const hero = $('.hero');
function cargarHero() { $$('.esc image[data-href]').forEach(i => { if (getComputedStyle(i.closest('svg')).display !== 'none') { i.setAttribute('href', i.dataset.href); i.removeAttribute('data-href'); } }); }
function heroA(i) {
  hi = (i + HERO.length) % HERO.length; cargarHero();
  hero.classList.add('suelta'); setTimeout(() => hero.classList.remove('suelta'), 480);
  $$('.prod').forEach(p => p.classList.toggle('on', +p.dataset.i === hi));
  $('#hN').textContent = HERO[hi][0]; $('#hP').textContent = plata(HERO[hi][2]);
}
const ritmo = () => { clearInterval(reloj); if (!quieto) reloj = setInterval(() => { if (!document.hidden && scrollY < innerHeight * .6) heroA(hi + 1); }, 4800); };
$('#hA').onclick = () => { heroA(hi - 1); ritmo(); }; $('#hS').onclick = () => { heroA(hi + 1); ritmo(); };
setTimeout(() => { cargarHero(); ritmo(); }, 2600);

/* ---------- abierto o cerrado (los dos locales: todos los días 8:00 a 20:00) ---------- */
{
  const h = +new Intl.DateTimeFormat('en-GB', { timeZone: 'America/Argentina/Buenos_Aires', hour: '2-digit', hourCycle: 'h23' }).format(new Date()), si = h >= 8 && h < 20;
  $$('[data-estado]').forEach(e => { e.textContent = si ? 'Abierto' : 'Cerrado'; e.classList.toggle('no', !si); });
  $('[data-abre]').textContent = si ? 'Abierto hasta 20:00 hs' : 'Abrimos 8:00 hs';
}

/* ---------- navegación ---------- */
const links = $$('.nav a, .abajo a'), secs = ['combos', 'carta', 'brunch', 'cajas', 'locales'].map(i => $('#' + i));
let cola2 = 0, yAnt = 0;
function alScroll() {
  cola2 = 0; const m = scrollY + innerHeight * .4; let id = '';
  secs.forEach(s => { if (s.offsetTop <= m) id = s.id; });
  links.forEach(a => { const on = a.hash === '#' + id; a.classList.toggle('act', on); on ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'); });
  const c = $('#carta'), l = $('#locales'), y = scrollY + 40;
  $('#nav').classList.toggle('claro', (y > c.offsetTop && y < c.offsetTop + c.offsetHeight) || (y > l.offsetTop && y < l.offsetTop + l.offsetHeight));
  if (Math.abs(scrollY - yAnt) > 6) { $('#nav').classList.toggle('guardada', scrollY > yAnt && scrollY > innerHeight * .5); yAnt = scrollY; }
  root.classList.toggle('sin-pill', scrollY < c.offsetTop - innerHeight * .5 || scrollY + innerHeight > $('.pie').offsetTop + 60);
}
addEventListener('scroll', () => { if (!cola2) cola2 = requestAnimationFrame(alScroll); }, { passive: true }); addEventListener('resize', alScroll); alScroll();

/* ---------- la bandeja ---------- */
const COMBOS = [
  { id: 'combo-1', c: 'Medialunas', f: 'medias', sep: [['medialuna', 2]] }, { id: 'combo-2', c: 'Tostado', f: 'sandwich', sep: [['tostado', 1]] },
  { id: 'combo-3', c: 'Tostadas', f: 'tostadas', sep: [['tostadas', 1]] }, { id: 'combo-4', c: 'Torta del día', f: 'torta' },
  { id: 'combo-5', c: 'Tostón', f: 'toston', sep: [['toston-1', 1]] }, { id: 'combo-6', c: 'Prensadito', f: 'prensadito', sep: [['prensadito', 1]] },
  { id: 'combo-7', c: 'Chipá', f: 'chipa', sep: [['chipa', 1]] }, { id: 'combo-8', c: 'Huevos', f: 'huevos', sep: [['huevos', 1]] }];
const BEB = { cafe: ['Café', 'taza.webp', 'latte'], te: ['Té', 'te.webp', 'te'], limonada: ['Limonada', 'limonada.svg', 'limonada'] };
let prods = new Map(), kit = null, ci = 5, beb = 'cafe', sumado = false;
const chico = () => ancho.matches ? '' : 's-';
$('#colI').innerHTML = COMBOS.slice(0, 4).map(boton).join(''); $('#colD').innerHTML = COMBOS.slice(4).map((c, i) => boton(c, i + 4)).join('');
function boton(c, i) { return `<button type="button" class="nro" data-c="${i}" aria-pressed="${i === ci}" aria-label="Combo ${i + 1}, ${c.c}"><b>${i + 1}</b><span>${c.c}</span></button>`; }
// la imagen nueva se muestra recién cuando está lista: nunca queda la anterior con el nombre nuevo
function poner(img, src) {
  const url = /^(data:|blob:|https?:)/.test(src) ? src : 'img/c/' + src; if (img.dataset.src === url) return; img.dataset.src = url; img.style.visibility = 'hidden'; img.classList.remove('cae');
  const n = new Image(); n.src = url; n.decode().catch(() => {}).then(() => { if (img.dataset.src !== url) return; img.src = url; img.style.visibility = ''; void img.offsetWidth; img.classList.add('cae'); });
}
function pintarCombo() {
  const c = COMBOS[ci], p = prods.get(c.id), ops = (p?.opciones?.[0]?.valores || [{ id: 'cafe' }]).map(v => v.id);
  if (!ops.includes(beb)) beb = 'cafe';
  $$('.nro').forEach(b => b.setAttribute('aria-pressed', +b.dataset.c === ci));
  poner($('#bF'), chico() + c.f + '.webp'); poner($('#bB'), chico() + BEB[beb][1]);
  $('#bN').textContent = `COMBO ${ci + 1} · ${c.c.toUpperCase()}`;
  if (!p) return;
  $('#bD').textContent = (p.descripcion || '').replace(/, con café o \S+$/, '');
  $('#bP').textContent = plata(p.precio);
  const suelto = c.sep && p.precio != null ? c.sep.reduce((a, [id, n]) => a + (prods.get(id)?.precio || 0) * n, 0) + (prods.get(BEB[beb][2])?.precio || 0) : 0;
  $('#bS').textContent = suelto > p.precio ? 'Por separado, ' + plata(suelto) : 'Sin café saborizado';
  $('#bO').innerHTML = ops.map(o => `<button type="button" class="pil" data-b="${o}" aria-pressed="${o === beb}">${BEB[o][0]}</button>`).join('');
  const b = $('#bSumar'), hay = !kit || kit.pedible(p); b.disabled = !hay;
  b.textContent = !hay ? 'Hoy no hay' : sumado ? '¡Listo! Ver mi bandeja' : 'Sumar a mi bandeja'; b.classList.toggle('listo', sumado);
}
function elegir(i) { ci = (i + 8) % 8; sumado = false; pintarCombo(); if (!ancho.matches || matchMedia('(hover: none)').matches) mirar(-5, 6); }
$('.mesa').addEventListener('click', e => {
  const n = e.target.closest('.nro'), b = e.target.closest('.pil');
  if (n) elegir(+n.dataset.c);
  if (b) { beb = b.dataset.b; sumado = false; pintarCombo(); $(`.pil[data-b=${beb}]`)?.focus({ preventScroll: true }); }
});
$('#bSumar').onclick = () => {
  if (!kit) return; if (sumado) { kit.carrito.abrir(); return; }
  kit.carrito.agregar(COMBOS[ci].id, 1, { opc: { bebida: beb } }); sumado = true; pintarCombo();
  const ch = $('#charola'); ch.classList.remove('dale'); void ch.offsetWidth; ch.classList.add('dale');
};
{ // también se pasa deslizando, con el dedo o el mouse
  const ch = $('#charola'); let x0 = null;
  ch.addEventListener('pointerdown', e => { x0 = e.clientX; try { ch.setPointerCapture(e.pointerId); } catch (_) {} });
  ch.addEventListener('pointerup', e => { if (x0 == null) return; const d = e.clientX - x0; x0 = null; if (Math.abs(d) > 36) elegir(ci + (d < 0 ? 1 : -1)); });
  ch.addEventListener('pointercancel', () => { x0 = null; });
}

/* ---------- la carta ---------- */
const LAM = [['Cafetería', ['cafe', 'saborizados', 'otras'], 'flat-white'], ['Dulce', ['pasteleria', 'tortas'], 'chocotorta'], ['Salado', ['salados', 'desayunos'], 'toston-4'], ['Para tomar', ['jugos', 'tragos', 'bebidas'], 'kale']];
let lam = 1, cats = [];
let sec = 'pasteleria';
const CORTO = { cafe: 'Cafés', saborizados: 'Saborizados', otras: 'Té y más', pasteleria: 'Pastelería', tortas: 'Tortas', salados: 'Salados', desayunos: 'Desayunos', jugos: 'Jugos', tragos: 'Tragos', bebidas: 'Bebidas' };
// en la compu, cuatro láminas enteras; en el celu, una sección por vez
function pintarTabs() {
  const t = (n, i, s, on) => `<button type="button" class="tab" role="tab" aria-controls="lam${i}" aria-selected="${on}" data-l="${i}" data-s="${esc(s)}">${esc(n)}</button>`;
  $('#tabs').innerHTML = LAM.map(([n, cs], i) => ancho.matches ? t(n, i, cs[0], i === lam) : (i ? cs : secciones0()).filter(c => !prods.size || [...prods.values()].some(p => p.categoria === c)).map(c => t(CORTO[c] || cats.find(x => x.id === c)?.nombre || c, i, c, c === sec)).join('')).join('');
}
const secciones0 = () => { const con = new Set(LAM.flatMap(l => l[1]).concat('combos', 'cajas')); return LAM[0][1].concat(cats.filter(c => !con.has(c.id) && !c.tienda).map(c => c.id)); };
pintarTabs();
const conTam = p => (p.variantes?.length || p.opciones?.length);
const cuantos = id => (lineas || []).filter(l => l.id === id).reduce((a, l) => a + (l.cant || 0), 0);
let lineas = [];
function pintarCarta() {
  const enCat = c => [...prods.values()].filter(p => p.categoria === c);
  $('#laminas').innerHTML = LAM.map(([n, cs], i) => {
    const ids = i ? cs : secciones0() /* las secciones nuevas del panel van acá */;
    return `<div class="lamina${i === lam ? ' on' : ''}" id="lam${i}" role="tabpanel" aria-label="${n}" ${i === lam ? '' : 'inert'}>` + ids.map(c => {
      const ps = enCat(c); if (!ps.length) return '';
      return `<section data-sec="${esc(c)}"${c === sec ? ' class="on"' : ''}><h3>${esc((cats.find(x => x.id === c)?.nombre || c).toUpperCase())}</h3><ul>` + ps.map(item).join('') + '</ul></section>';
    }).join('') + '</div>';
  }).join('');
}
function fotoDe(p) { return p.foto ? (/^img\/c\//.test(p.foto) ? p.foto.replace('img/c/', 'img/c/s-') : p.foto) : ''; }
function item(p) {
  const f = fotoDe(p), hay = kit.pedible(p), n = cuantos(p.id);
  const precio = p.variantes?.length ? p.variantes.map(v => `<span>${plata(v.precio)}</span>`).join('') : plata(p.precio);
  return `<li class="it${f ? ' foto' : ''}" data-id="${esc(p.id)}"><span class="it__n"><b>${esc(p.nombre)}</b>${p.descripcion ? `<small>${esc(p.descripcion)}</small>` : ''}</span><span class="it__l"></span>
  ${f ? `<button type="button" class="it__f" data-ver="${esc(p.id)}" aria-label="Ver foto de ${esc(p.nombre)}"><img src="${esc(f)}" alt="" width="42" height="38" loading="lazy" data-kit-ph="no"></button>` : ''}<span class="it__p">${precio}</span>
  ${hay ? `<button type="button" class="mas" data-mas="${esc(p.id)}" aria-label="Sumar ${esc(p.nombre)}"><svg viewBox="0 0 18 18" aria-hidden="true"><path d="M9 2v14M2 9h14"/></svg><b ${n ? '' : 'hidden'}>${n}</b></button>` : '<span class="it__off">Hoy no hay</span>'}</li>`;
}
function verLamina(i, s = LAM[i][1][0]) {
  lam = i; sec = s; ocultarMuestra();
  $$('.tab').forEach(t => t.setAttribute('aria-selected', ancho.matches ? +t.dataset.l === i : t.dataset.s === s)); $$('.lamina section').forEach(x => x.classList.toggle('on', x.dataset.sec === s)); $$('.lamina').forEach((l, k) => { l.classList.toggle('on', k === i); l.inert = k !== i; });
  const t = $('.tab[aria-selected=true]'), tb = $('#tabs'); tb.scrollTo({ left: t.offsetLeft - (tb.clientWidth - t.offsetWidth) / 2, behavior: 'smooth' });
  if (ancho.matches) mostrar(LAM[i][2]);
  else if ($('#tabs').getBoundingClientRect().top <= 1) scrollTo({ top: $('.carta__cab').offsetTop + $('.medio').offsetHeight, behavior: 'instant' });
}
$('#tabs').addEventListener('click', e => { const t = e.target.closest('.tab'); if (t) verLamina(+t.dataset.l, t.dataset.s); });
$('#tabs').addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { const ts = $$('.tab'), n = ts[(ts.indexOf($('.tab[aria-selected=true]')) + d + ts.length) % ts.length]; verLamina(+n.dataset.l, n.dataset.s); n.focus(); } });
let tM = 0;
const ocultarMuestra = () => { clearTimeout(tM); $('#muestra').classList.remove('on'); };
function mostrar(id) {
  const p = prods.get(id); if (!p?.foto) return;
  poner($('#mF'), /^img\/c\//.test(p.foto) ? p.foto.replace('img/c/', 's-') : /^(data:|blob:|https?:)/.test(p.foto) ? p.foto : '../../' + p.foto);
  $('#mN').textContent = p.nombre; $('#mP').textContent = p.variantes?.length ? 'desde ' + plata(p.variantes[0].precio) : plata(p.precio);
  if (!ancho.matches) { $('#muestra').classList.add('on'); clearTimeout(tM); tM = setTimeout(ocultarMuestra, 3200); }
}
$('#laminas').addEventListener('pointerover', e => { if (!ancho.matches || e.pointerType === 'touch') return; const it = e.target.closest('.it.foto'); if (it) mostrar(it.dataset.id); });
$('#laminas').addEventListener('click', e => {
  const v = e.target.closest('[data-ver]'), m = e.target.closest('[data-mas]');
  if (v) return mostrar(v.dataset.ver);
  if (m) { const p = prods.get(m.dataset.mas); conTam(p) ? abrirTam(p) : kit.carrito.agregar(p.id, 1, { origen: m }); return; }
  const it = e.target.closest('.it.foto'); if (it) mostrar(it.dataset.id);
});
addEventListener('scroll', () => { if (!ancho.matches && $('#muestra').classList.contains('on') && !cola2) { const r = $('#laminas').getBoundingClientRect(); if (r.bottom < 200 || r.top > innerHeight) ocultarMuestra(); } }, { passive: true });

/* ---------- diálogos ---------- */
$$('.dlg').forEach(d => d.addEventListener('click', e => { if (e.target === d || e.target.closest('[data-cerrar]')) d.close(); }));
const traba = d => { root.style.overflow = 'hidden'; d.showModal(); d.addEventListener('close', () => { root.style.overflow = ''; }, { once: true }); };
let elegido = null;
function abrirTam(p) {
  elegido = p; $('#dtN').textContent = p.nombre;
  const v = p.variantes?.length ? p.variantes.map(x => ({ t: x.nombre, p: x.precio, o: { variante: x.id } })) : p.opciones[0].valores.map(x => ({ t: x.nombre, p: p.precio + (x.precio || 0), o: { opc: { [p.opciones[0].id]: x.id } } }));
  $('#dtO').innerHTML = v.map((x, i) => `<button type="button" data-i="${i}"><span>${esc(x.t)}</span><span>${plata(x.p)}</span></button>`).join('');
  $('#dtO').onclick = e => { const b = e.target.closest('button'); if (!b) return; $('#dTam').close(); kit.carrito.agregar(p.id, 1, v[+b.dataset.i].o); };
  traba($('#dTam'));
}
$('#abrirCaja').onclick = () => traba($('#dCaja'));
$('#dcTxt').oninput = e => { $('#dcV').textContent = e.target.value.trim() || 'Acá va tu dedicatoria'; };
$('#fCaja').onsubmit = e => {
  e.preventDefault(); if (!kit) return; const f = e.target, t = $('#dcTxt').value.trim();
  $('#dCaja').close(); kit.carrito.setSucursal(f.suc.value);
  kit.carrito.agregar('caja-regalo', 1, { nota: t ? `Dedicatoria: ${t}` : '' }); f.reset(); $('#dcV').textContent = 'Acá va tu dedicatoria'; kit.carrito.abrir();
};

/* ---------- mapa con los dos locales ---------- */
document.addEventListener('kit:mapa', e => {
  const { map, marcador } = e.detail, O = marcador.options.icon.options, F = [-34.5247704, -58.4853034], S = [-34.5588534, -58.4872005];
  const icono = new marcador.options.icon.constructor({ ...O, html: String(O.html).replace('FLORIDA', 'SAAVEDRA') });
  const m2 = new marcador.constructor(S, { icon: icono, title: 'Emilia Café Saavedra', riseOnHover: true }).addTo(map);
  m2.on('click', () => ir(1)); marcador.on('click', () => ir(0));
  const todo = () => map.fitBounds([F, S], { paddingTopLeft: [50, 130], paddingBottomRight: [50, 40] }); todo();
  function ir(i) { $$('.local').forEach((l, k) => l.classList.toggle('on', k === i)); map.flyTo([F, S][i], 16, { duration: quieto ? 0 : .9 }); }
  $$('.local__v').forEach((b, i) => { b.onclick = () => { ir(i); if (!ancho.matches) $('.mapa').scrollIntoView({ block: 'center' }); }; });
});

/* ---------- kit ---------- */
const { initKit } = await import('../kit/kit.js?v=1');
kit = await initKit({ config: 'cliente.json', carrito: { fab: false, label: 'Mi bandeja' }, imagenes: { lqip: 'img/lqip.json' }, badgeTexto: 'Probá el panel del dueño' });
async function traer() {
  const [ps, cs] = await Promise.all([kit.store.getProductos(), kit.store.getCategorias()]);
  prods = new Map(ps.map(p => [p.id, p])); cats = cs;
  HERO.forEach(h => { h[2] = prods.get(h[1])?.precio ?? h[2]; }); $('#hP').textContent = plata(HERO[hi][2]);
  pintarCombo(); pintarTabs(); pintarCarta();
}
function contar(ls, salta) {
  lineas = ls; const n = ls.reduce((a, l) => a + (l.cant || 0), 0);
  $$('.n').forEach(b => { b.hidden = !n; b.textContent = n; if (salta) { b.classList.remove('salta'); void b.offsetWidth; b.classList.add('salta'); } });
  $$('.mas').forEach(m => { const c = cuantos(m.dataset.mas), b = $('b', m); b.hidden = !c; b.textContent = c; });
}
document.addEventListener('kit:carrito', e => contar(e.detail?.lineas || [], true));
await traer(); kit.store.onChange(traer);
try { const l = kit.carrito.lineas; contar((typeof l === 'function' ? l() : l) || []); } catch (_) {}
if (ancho.matches) mostrar(LAM[lam][2]);
else { const t = $('.tab[aria-selected=true]'), tb = $('#tabs'); tb.scrollLeft = t.offsetLeft - (tb.clientWidth - t.offsetWidth) / 2; }
ancho.addEventListener('change', () => { cargarHero(); pintarCombo(); pintarTabs(); });
