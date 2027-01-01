/* ══ umh3648 · interfaz. Los números salen de src/nucleo.js, los retos de src/retos.js y los textos docentes de src/labs.js (JSON del profesorado).
   Ciclo de cada laboratorio: 1 predice (pre-test) → 2 experimenta → 3 explica → 4 practica (post-test, ruta adaptativa y repaso espaciado).
   Idiomas: el español está escrito aquí y se traduce con t(); los textos de LABS llevan sus tres idiomas. ══ */
const STEPS = ['Inicio', 'Ruta', 'Progreso'];
const HUBS = [...MISIONES.map(m => m.hub), 'Simulacro', 'Profesorado'];
const H0 = STEPS.length, HEX = H0 + MISIONES.length, HPROF = HEX + 1;
const NAV = [['Empezar', 'Seis laboratorios; funciona sin clave.'], ['Ver mi progreso', 'Sigue la recomendación o elige un laboratorio.'], ['Volver al inicio', 'Exporta tu registro solo si participas en un estudio.'],
  ...MISIONES.map(() => ['Volver a la ruta', 'Predice, experimenta, explica y practica.']), ['Volver a la ruta', 'Formato de la guía: 30 preguntas, −0,25 por fallo.'], ['Volver al inicio', 'Nada sale de este navegador.']];
const RENDER = {0: pintaInicio, 1: pintaRuta, 2: pintaProgreso, [HEX]: pintaExamen, [HPROF]: pintaProf};
MISIONES.forEach((m, i) => { RENDER[H0 + i] = () => pintaLab(m.id); });
const GLOS = [
  ['¿Qué es umh3648?', 'Seis laboratorios interactivos y un simulacro de examen para la asignatura Diagnóstico por imagen (UMH 3648). Todo funciona en tu navegador, sin cuenta y sin clave.'],
  ['Para aprender, no para decidir', 'Los casos son ficticios, las dosis son valores medios publicados y las reglas, esquemas docentes. No uses la app para decidir sobre pacientes reales ni escribas en ella datos de pacientes: mandan los protocolos de tu servicio, el radiólogo y tu juicio clínico.'],
  ['Predecir, experimentar, explicar', 'Cada laboratorio empieza con una predicción (el pre-test), sigue con el simulador para comprobarla, te pide explicar el porqué y termina con práctica corregida por código (el post-test).'],
  ['Ruta adaptativa', 'Un modelo de dominio por tema (Bayesian Knowledge Tracing con olvido de semivida 14 días) decide qué laboratorio te conviene y te dice por qué. Dentro de cada laboratorio, las cajas de Leitner reparten el repaso y se intercalan los tipos de reto.'],
  ['Simulacro de examen', 'Treinta preguntas de cuatro opciones con las reglas de la guía docente: +1 por acierto, −0,25 por fallo y 0 en blanco. La guía no fija el número de preguntas. El examen pesa el 60 % de la nota y la evaluación continua (foros y seminarios), el 40 %; hay que hacer las dos partes. No es el examen oficial ni usa sus preguntas.'],
  ['Tutor de IA', 'Con tu clave, un tutor socrático (diseño inspirado en Kestin et al., 2025) te guía paso a paso. Recibe la solución resuelta para orientarte, pero el código elimina de su respuesta cualquier frase que la revele. Sin clave, tienes pistas graduadas.'],
  ['Qué fuentes sigue', 'Dosis efectivas: Mettler et al. (2008); embarazo: ACOG (2017); contraste yodado: ESUR (van der Molen et al., 2018). Tromboembolia: Wells (2000), PERC (Kline et al., 2004) y dímero D ajustado a la edad (Righini et al., 2014). Apendicitis: Alvarado (1986). Traumatismo craneal: regla canadiense (Stiell et al., 2001). Tobillo: Ottawa (Stiell et al., 1993); columna cervical: NEXUS (Hoffman et al., 2000). Aorta: ADD-RS (Rogers et al., 2011) y ADvISED (Nazerian et al., 2018); probabilidad tras la prueba: Fagan (1975).'],
  ['Contenido pendiente de revisión', 'La guía no publica resultados de aprendizaje: la app usa como tales su objetivo y tres de sus competencias, copiados literalmente. El resto de textos docentes son propuestas pendientes de revisión por el profesorado, que puede corregirlas en su panel sin tocar el código.'],
  ['Privacidad', 'Tus respuestas, explicaciones y progreso se guardan solo en este navegador. Solo si usas el tutor de IA sale hacia tu proveedor el reto y lo que escribes, con los datos personales enmascarados y tras un aviso previo.'],
  ['Datos para investigación', 'Puedes exportar un registro anónimo (seudónimo aleatorio, sin hora exacta y sin tus textos salvo que lo marques). Exportar es voluntario. Para publicar resultados hacen falta la aprobación del Órgano Evaluador de Proyectos (OEP) de la UMH, el consentimiento informado y, idealmente, un prerregistro en OSF.']
];

/* ── utilidades de texto y números ── */
const L = (o, l = LANG) => o === null || o === undefined ? '' : typeof o === 'string' ? o : (o[l] !== undefined ? o[l] : o.es || '');
const SUP = {'-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹'};
function fmtN(x) {
  if (!isFinite(x)) return '∞';
  const a = Math.abs(x);
  if (a && a < 0.01) { const e = Math.floor(Math.log10(a)); return (x / 10 ** e).toLocaleString(locale(), {maximumFractionDigits: 2}) + '·10' + String(e).split('').map(c => SUP[c]).join(''); }
  return x.toLocaleString(locale(), {maximumFractionDigits: a >= 100 ? 0 : a >= 10 ? 1 : 3});
}
function rt(x, l = LANG) {
  if (x === null || x === undefined) return ''; if (typeof x === 'number') return fmtN(x); if (typeof x === 'boolean') return x ? t('sí') : t('no'); if (typeof x === 'string') return x;
  if (Array.isArray(x)) return x.map(y => rt(y, l)).join(' · '); if (x.j) return x.j.map(y => { const z = rt(y, l); return /^\p{Lu}\p{Ll}/u.test(z) ? z.charAt(0).toLowerCase() + z.slice(1) : z; }).join('; '); if (x.t) return fillT(L(x.t, l), x.a, l); return L(x, l);
}
const fillT = (s, a, l = LANG) => String(s).replace(/\{(\d+)\}/g, (m, i) => a && a[+i] !== undefined ? rt(a[+i], l) : m);
const cap = s => s ? s.charAt(0).toUpperCase() + s.slice(1) : s;
const plt = reto => LABS[reto.lab].retos[reto.pl];
const enunciado = (reto, l = LANG) => cap(fillT(L(plt(reto).enun, l), reto.a, l));
const solucion = (reto, l = LANG) => cap(fillT(L(plt(reto).sol, l), reto.solA, l));
const pistaTxt = (reto, i) => cap(fillT(L(plt(reto).pistas[i]), reto.pistaA));
const okTxt = (reto, l = LANG) => reto.tipo === 'om' ? cap(rt(reto.opc[reto.ok], l)) : reto.tipo === 'vf' ? rt(reto.ok ? LABS.meta.vf.v : LABS.meta.vf.f, l) : reto.tipo === 'num' ? fmtN(reto.ok) + ' ' + reto.unidad : rt(reto.solA[0], l);
const temaDe = id => TEMAS.find(x => x.id === id);
const mision = id => MISIONES.find(m => m.id === id);
const hubDe = id => H0 + MISIONES.findIndex(m => m.id === id);
const pct = p => Math.round(p * 100);

/* ── estado (solo datos; las frases se traducen al pintar) ── */
const nuevoS = () => ({v: 1, pid: 'p-' + Math.random().toString(36).slice(2, 10), t0: Date.now(), labs: {}, hist: [], cajas: {}, log: [], tutor: {}});
let S = nuevoS(), MODO_DEMO = false, ENVIO_OK = false;
const KEYP = () => MODO_DEMO ? 'demo' : 'main';
const lab = id => S.labs[id] || (S.labs[id] = {fase: 0, pre: null, preResp: null, preConf: null, preShown: 0, prePistas: 0, exp: 0, expl: null, cur: null, post: [], sim: {}, ultimaPl: null});
const retoPre = id => nuevoReto(id, 'pre', hashStr(S.pid + '|' + id + '|pre'));
function registro(ev) { S.log.push({ts: Date.now(), ...ev}); if (S.log.length > 6000) S.log.splice(0, S.log.length - 6000); guarda(); }
const temasIds = () => TEMAS.map(x => x.id);
const dom = () => dominios(S.hist, temasIds());
const hechas = () => MISIONES.filter(m => (S.labs[m.id]?.post || []).filter(x => x.ok).length >= 3).map(m => m.id);
const domLab = (id, D = dom()) => Math.min(...mision(id).temas.map(x => D[x].p));
let _expT = {};
function experimento(id) { const Lb = lab(id); Lb.exp++; if (Date.now() - (_expT[id] || 0) > 20000) { _expT[id] = Date.now(); registro({v: 'experimento', lab: id}); } else guarda(); if (Lb.fase === 1) pintaReto(id); }

/* ── pantallas de laboratorio: se crean a partir de MISIONES (8 secciones fuera del recorrido lineal) ── */
MISIONES.forEach((m, i) => {
  const s = document.createElement('section'); s.className = 'screen'; s.dataset.step = H0 + i; s.id = 'scr-' + m.id;
  s.innerHTML = `<header class="sh" style="--c:${m.c}"><div class="sh-ico">${ico(m.ico)}</div><div><p class="sh-step" id="lk-${m.id}"></p><h2 id="lt-${m.id}"></h2><p class="sh-lede" id="ld-${m.id}"></p></div></header>
    <ol class="fa-fases" id="fases-${m.id}"></ol>
    <div class="fa-lab"><div class="card fa-sim" id="sim-${m.id}"></div><div><div class="card fa-reto" id="reto-${m.id}" aria-live="polite"></div><div class="card fa-tutor" id="tutor-${m.id}"></div></div></div>
    <p class="fa-modelo" id="lm-${m.id}"></p>`;
  $('app').insertBefore(s, document.querySelector('[data-step="' + HEX + '"]'));
});
const FASES = ['Predice', 'Experimenta', 'Explica', 'Practica'];
function pintaLab(id) {
  const m = mision(id), i = MISIONES.indexOf(m);
  $('lk-' + id).textContent = t('Laboratorio {0} de {1}', i + 1, MISIONES.length) + ' · ' + m.temas.join(' · ');
  $('lt-' + id).textContent = L(m.t); $('ld-' + id).textContent = L(m.d);
  $('lm-' + id).textContent = L(LABS.meta.modelo) + ' ' + L(LABS.meta.aviso);
  pintaFases(id); pintaSim(id); pintaReto(id); pintaTutor(id);
}
function pintaFases(id) { const f = lab(id).fase; $('fases-' + id).innerHTML = FASES.map((x, i) => `<li data-s="${i < f ? 'done' : i === f ? 'now' : ''}">${i < f ? '✓ ' : (i + 1) + ' · '}${esc(t(x))}</li>`).join(''); }
function pintaSim(id) {
  const box = $('sim-' + id), Lb = lab(id);
  SIM[id].pinta(box);
  box.classList.toggle('fa-bloq', Lb.fase === 0);
  if (Lb.fase === 0) { const v = document.createElement('div'); v.className = 'fa-velo'; v.innerHTML = `<p>${esc(t('Primero haz tu predicción: el simulador se abre después.'))}</p>`; box.appendChild(v); }
}

/* ── reto activo de un laboratorio: el de predicción en las fases 0–2 y el de práctica en la 3 ── */
function retoActivo(id) {
  const Lb = lab(id);
  if (Lb.fase < 3) return {reto: retoPre(id), resp: Lb.pre ? Lb.pre.resp : Lb.preResp, resuelto: Lb.fase >= 2, ok: Lb.pre ? Lb.pre.ok : null, ctx: 'pre'};
  if (!Lb.cur) nuevoPost(id);
  return {reto: Lb.cur.reto, resp: Lb.cur.resp, resuelto: !!Lb.cur.res, ok: Lb.cur.res ? Lb.cur.res.ok : null, ctx: 'post'};
}
function nuevoPost(id, plFijo = null) {
  const Lb = lab(id), e = plFijo ? {pl: plFijo, motivo: 'toca_repaso'} : eligePlantilla(id, S.cajas, Lb.ultimaPl);
  const seed = hashStr(S.pid + '|' + id + '|' + e.pl + '|' + (Lb.post.length + 1) + '|' + (Lb.cur ? Lb.cur.reto.seed : 0));
  Lb.cur = {reto: nuevoReto(id, e.pl, seed), motivo: e.motivo, shown: Date.now(), pistas: 0, resp: null, res: null}; Lb.ultimaPl = e.pl; guarda();
}
const MOTIVO = {nueva: 'Tipo de reto nuevo para ti', toca_repaso: 'Toca repasarlo (caja de Leitner)', menor_caja: 'Es el tipo de reto que menos dominas aquí'};

/* interfaz de respuesta según el tipo de reto */
function uiResp(id, reto, resp, cerrado) {
  const letra = i => 'ABCDE'[i];
  if (reto.tipo === 'om') return `<div class="fa-opc" role="group" aria-label="${esc(t('Opciones'))}">${reto.opc.map((o, i) => `<button type="button" data-r="${i}" aria-pressed="${resp === i}" ${cerrado ? 'disabled' : ''} class="${cerrado && reto.ok === i ? 'fa-bien' : cerrado && resp === i ? 'fa-mal' : ''}"><span class="fa-let">${letra(i)}</span><span>${esc(cap(rt(o)))}</span></button>`).join('')}</div>`;
  if (reto.tipo === 'vf') return `<div class="fa-opc fa-vf" role="group">${[true, false].map(v => `<button type="button" data-r="${v}" aria-pressed="${resp === v}" ${cerrado ? 'disabled' : ''} class="${cerrado && reto.ok === v ? 'fa-bien' : cerrado && resp === v ? 'fa-mal' : ''}">${esc(rt(v ? LABS.meta.vf.v : LABS.meta.vf.f))}</button>`).join('')}</div>`;
  if (reto.tipo === 'num') return `<div class="fa-num"><label class="sr-only" for="num-${id}">${esc(t('Tu respuesta'))}</label><input type="text" inputmode="decimal" id="num-${id}" autocomplete="off" value="${esc(resp ?? '')}" ${cerrado ? 'disabled' : ''} aria-label="${esc(t('Tu respuesta'))}"><span>${esc(reto.unidad)}</span></div>`;
  return '';
}
/* datos visuales que acompañan algunos retos */
function extraReto(reto) { const T = reto.data && reto.data.tabla; if (!T) return '';
  return `<div class="fa-tw" style="margin:0 0 12px"><table class="fa-2x2"><thead><tr>${T.cab.map(x => `<th scope="col">${esc(rt(x))}</th>`).join('')}</tr></thead><tbody>${T.filas.map(f => `<tr><th scope="row">${esc(rt(f[0]))}</th>${f.slice(1).map(x => `<td>${esc(rt(x))}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`; }
function pintaReto(id) {
  const Lb = lab(id), box = $('reto-' + id), K = LABS[id].ciclo;
  if (Lb.fase === 0) {
    const reto = retoPre(id); if (!Lb.preShown) { Lb.preShown = Date.now(); guarda(); }
    box.innerHTML = `<p class="fa-kicker">${esc(t('1 · Predice'))} <span class="fa-chip vio">${esc(t('pre-test'))}</span></p><p class="fa-h">${esc(enunciado(reto))}</p>${extraReto(reto)}${uiResp(id, reto, Lb.preResp, false)}
      <fieldset class="fa-conf"><legend>${esc(t('¿Cuánta confianza tienes en tu predicción?'))}</legend><div class="seg">${[1, 2, 3].map(c => `<button type="button" data-conf="${c}" aria-pressed="${Lb.preConf === c}">${esc(t(['Poca', 'Bastante', 'Mucha'][c - 1]))}</button>`).join('')}</div></fieldset>
      <div class="actions"><button class="btn btn-primary" type="button" data-act="predice">${esc(t('Anotar mi predicción'))}</button></div><p class="help">${esc(t('No sabrás si aciertas hasta comprobarlo con el simulador.'))}</p>`;
  } else if (Lb.fase === 1) {
    const reto = retoPre(id);
    box.innerHTML = `<p class="fa-kicker">${esc(t('2 · Experimenta'))}</p><p class="fa-h">${esc(enunciado(reto))}</p><p>${esc(t('Tu predicción:'))} <b>${esc(respTxt(reto, Lb.pre.resp))}</b> · ${esc(t('confianza'))}: ${esc(t(['Poca', 'Bastante', 'Mucha'][(Lb.pre.conf || 2) - 1]))}</p>
      <div class="fa-pista">${esc(L(K.experimenta))}</div><p class="help">${esc(Lb.exp ? t('Usos del simulador: {0}.', Lb.exp) : t('Usa el simulador de la izquierda (o de arriba, en el móvil).'))}</p>
      <div class="actions"><button class="btn btn-primary" type="button" data-act="comprobado" ${Lb.exp ? '' : 'aria-disabled="true"'}>${esc(t('Ya lo he comprobado'))}</button></div>`;
  } else if (Lb.fase === 2) {
    const reto = retoPre(id), ok = Lb.pre.ok, ex = Lb.expl || {texto: '', conceptos: []};
    box.innerHTML = `<p class="fa-kicker">${esc(t('3 · Explica'))}</p><div class="fa-fb ${ok ? 'ok' : 'no'}" style="margin-top:0"><b>${esc(ok ? t('Tu predicción era correcta.') : t('Tu predicción no era correcta.'))}</b>${esc(solucion(reto))}</div>
      <p class="fa-h" style="margin-top:14px">${esc(L(K.explica))}</p><label class="sr-only" for="expl-${id}">${esc(t('Tu explicación'))}</label><textarea class="fa-ta" id="expl-${id}" rows="4">${esc(ex.texto)}</textarea>
      <div class="actions"><button class="btn btn-ghost" type="button" data-act="guardaExpl">${esc(t('Revisar mi explicación'))}</button>${getKey() ? `<button class="btn btn-ghost" type="button" data-act="iaExpl">${ico('sparkles')}${esc(t('Comentario del tutor de IA'))}</button>` : ''}</div>
      <div id="exc-${id}">${conceptosHTML(id, ex)}</div><div id="exia-${id}">${ex.ia ? `<div class="fa-msg a">${md(ex.ia)}</div>` : ''}</div>
      <div class="actions"><button class="btn btn-primary" type="button" data-act="aPractica">${esc(t('Pasar a la práctica'))}</button></div>`;
  } else {
    const {reto} = retoActivo(id), c = Lb.cur, cerr = !!c.res, D = dom();
    box.innerHTML = `<p class="fa-kicker">${esc(t('4 · Practica'))} <span class="fa-chip">${esc(t(MOTIVO[c.motivo] || ''))}</span> <span class="fa-chip vio">${esc(reto.tema)}</span></p>
      <p class="fa-h">${esc(enunciado(reto))}</p>${extraReto(reto)}${uiResp(id, reto, c.resp, cerr)}
      ${cerr ? `<div class="fa-fb ${c.res.ok ? 'ok' : 'no'}"><b>${esc(c.res.ok ? t('¡Correcto!') : t('No es correcto. Respuesta: {0}', okTxt(reto)))}</b>${esc(solucion(reto))}</div><div class="actions"><button class="btn btn-primary" type="button" data-act="siguiente">${esc(t('Siguiente reto'))}${ico('right')}</button></div>`
        : `<div class="actions"><button class="btn btn-primary" type="button" data-act="responde">${esc(t('Comprobar'))}</button></div>`}
      <hr style="border:0;border-top:1px solid var(--linea-2);margin:16px 0 10px"><p class="help" style="margin:0 0 6px">${esc(t('Dominio en este laboratorio'))}</p>
      ${mision(id).temas.map(x => barraTema(x, D[x].p, mision(id).c)).join('')}<p class="help">${esc(t('Retos de práctica: {0} · correctos: {1}', Lb.post.length, Lb.post.filter(x => x.ok).length))}</p>`;
  }
}
const barraTema = (x, p, c = '#BD2A34') => `<div class="fa-tbar" title="${esc(L(temaDe(x).t))}"><span><b>${x}</b> ${esc(L(temaDe(x).t)).slice(0, 38)}${L(temaDe(x).t).length > 38 ? '…' : ''}</span><div class="fa-bar" style="--c:${c}" role="img" aria-label="${esc(t('Dominio de {0}: {1} %', x, pct(p)))}"><span style="width:${pct(p)}%"></span></div><b>${pct(p)} %</b></div>`;
function respTxt(reto, r) {
  if (r === null || r === undefined) return '—';
  if (reto.tipo === 'om') return cap(rt(reto.opc[r])); if (reto.tipo === 'vf') return rt(r ? LABS.meta.vf.v : LABS.meta.vf.f); return String(r);
}
function conceptosHTML(id, ex) {
  if (!ex.texto) return '';
  const C = LABS[id].ciclo.conceptos, n = ex.conceptos.length;
  return `<p class="help" style="margin:10px 0 0">${esc(t('Conceptos clave que aparecen en tu explicación: {0} de {1}. Es una guía para revisar, no una nota.', n, C.length))}</p><div class="fa-concept">${C.map(c => `<span class="fa-chip ${ex.conceptos.includes(c.id) ? 'ok' : ''}">${ex.conceptos.includes(c.id) ? '✓' : '○'} ${esc(rt(c.txt))}</span>`).join('')}</div>`;
}
/* detección de conceptos clave por sinónimos, en los tres idiomas (no depende del idioma de la interfaz) */
function detectaConceptos(id, texto) {
  const n = ' ' + norm(texto) + ' ', hay = s => { const k = norm(s); return !!k && (s.startsWith(' ') ? n.includes(' ' + k + ' ') : n.includes(k)); };
  return LABS[id].ciclo.conceptos.filter(c => ['es', 'en', 'pt'].some(l => (c.sin[l] || []).some(hay))).map(c => c.id);
}

/* acciones del panel de reto (delegación de eventos) */
document.addEventListener('click', e => {
  const b = e.target.closest('[data-act],[data-r],[data-conf]'); if (!b) return;
  const box = b.closest('.fa-reto'); if (!box) return;
  const id = box.id.slice(5), Lb = lab(id);
  if (b.dataset.conf) { Lb.preConf = +b.dataset.conf; guarda(); return pintaReto(id); }
  if (b.dataset.r !== undefined) {
    const v = b.dataset.r === 'true' ? true : b.dataset.r === 'false' ? false : +b.dataset.r;
    if (Lb.fase === 0) Lb.preResp = v; else if (Lb.fase === 3 && Lb.cur && !Lb.cur.res) Lb.cur.resp = v;
    guarda(); pintaReto(id); const nb = $('reto-' + id).querySelector(`[data-r="${b.dataset.r}"]`); if (nb) nb.focus(); return;
  }
  const a = b.dataset.act;
  if (a === 'predice') return predice(id);
  if (a === 'comprobado') { if (!Lb.exp) return toast(t('Antes, prueba tu predicción en el simulador.')); Lb.fase = 2; guarda(); return pintaLab(id); }
  if (a === 'guardaExpl') return guardaExpl(id);
  if (a === 'iaExpl') return iaExpl(id);
  if (a === 'aPractica') { guardaExpl(id, true); if (wc(Lb.expl?.texto) < 8) return toast(t('Escribe al menos una o dos frases (8 palabras o más).')); Lb.fase = 3; registro({v: 'explicacion', lab: id, conceptos: Lb.expl.conceptos.length}); return pintaLab(id); }
  if (a === 'responde') return responde(id);
  if (a === 'siguiente') { nuevoPost(id); pintaLab(id); const f = $('reto-' + id).querySelector('.fa-h'); if (f) { f.tabIndex = -1; f.focus(); } }
});
document.addEventListener('change', e => {
  const s = e.target.closest('[data-emp]'); if (!s) return; const id = s.closest('.fa-reto').id.slice(5), c = lab(id).cur; if (!c || c.res) return;
  c.resp = c.resp || c.reto.pares.map(() => null); c.resp[+s.dataset.emp] = s.value === '' ? null : +s.value; guarda();
});
document.addEventListener('input', e => { if (e.target.id && e.target.id.startsWith('num-')) { const c = lab(e.target.id.slice(4)).cur; if (c && !c.res) { c.resp = e.target.value; guarda(); } } });
document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.id && e.target.id.startsWith('num-')) responde(e.target.id.slice(4)); });

function predice(id) {
  const Lb = lab(id), reto = retoPre(id);
  if (Lb.preResp === null || Lb.preResp === undefined) return toast(t('Elige una respuesta.'));
  if (!Lb.preConf) return toast(t('Indica cuánta confianza tienes.'));
  const r = corrige(reto, Lb.preResp);
  Lb.pre = {resp: Lb.preResp, ok: r.ok, conf: Lb.preConf, ts: Date.now()}; Lb.fase = 1;
  S.hist.push({tema: reto.tema, ok: r.ok, G: adivina(reto), ts: Date.now()});
  registro({v: 'respuesta', lab: id, pl: 'pre', tema: reto.tema, ok: r.ok, pre: true, ms: Date.now() - (Lb.preShown || Date.now()), pistas: Lb.prePistas || 0, conf: Lb.preConf});
  guardaYa(); pintaLab(id); toast(t('Predicción anotada. Ahora compruébala.'));
}
function responde(id) {
  const Lb = lab(id), c = Lb.cur; if (!c || c.res) return; const reto = c.reto; let resp = c.resp;
  if (reto.tipo === 'num') { resp = $('num-' + id).value.trim(); c.resp = resp; }
  if (resp === null || resp === undefined || resp === '') return toast(t('Elige o escribe una respuesta.'));
  if (reto.tipo === 'num' && !isFinite(parseFloat(String(resp).replace(',', '.')))) return toast(t('Escribe un número (puedes usar coma o punto decimal).'));
  const r = corrige(reto, resp), ahora = Date.now(), k = id + '.' + reto.pl;
  c.res = {ok: r.ok, valor: resp};
  S.hist.push({tema: reto.tema, ok: r.ok, G: adivina(reto), ts: ahora});
  Lb.post.push({pl: reto.pl, ok: r.ok, ts: ahora});
  S.cajas[k] = {caja: cajaNueva(S.cajas[k] && S.cajas[k].caja, r.ok), ts: ahora};
  registro({v: 'respuesta', lab: id, pl: reto.pl, tema: reto.tema, ok: r.ok, pre: false, ms: ahora - c.shown, pistas: c.pistas});
  guardaYa(); pintaLab(id);
}
function guardaExpl(id, silencio = false) {
  const el = $('expl-' + id); if (!el) return; const Lb = lab(id), texto = el.value.trim();
  Lb.expl = {...(Lb.expl || {}), texto, conceptos: detectaConceptos(id, texto)}; guarda();
  if (!silencio) { $('exc-' + id).innerHTML = conceptosHTML(id, Lb.expl); if (wc(texto) < 8) toast(t('Escribe al menos una o dos frases (8 palabras o más).')); }
}

/* ── tutor: pistas graduadas sin clave; chat socrático con clave (la solución va anclada en el prompt y el código filtra las fugas) ── */
function pintaTutor(id) {
  const box = $('tutor-' + id), Lb = lab(id), {reto, resuelto} = retoActivo(id), conIA = !!getKey();
  const nP = Lb.fase < 3 ? (Lb.prePistas || 0) : Lb.cur.pistas, P = plt(reto).pistas, h = (S.tutor[id] && S.tutor[id].reto === reto.id) ? S.tutor[id].msgs : [];
  box.innerHTML = `<h3>${ico('chat')} ${esc(t('Tutor'))} <span class="fa-chip ${conIA ? 'vio' : ''}">${esc(conIA ? t('IA socrática') : t('pistas guiadas'))}</span></h3>
    ${P.slice(0, nP).map((p, i) => `<div class="fa-pista"><b>${esc(t('Pista {0}', i + 1))}.</b> ${esc(pistaTxt(reto, i))}</div>`).join('')}
    <div class="actions" style="margin-top:6px">${nP < P.length && !resuelto ? `<button class="btn btn-ghost btn-sm" type="button" data-tut="pista">${esc(t('Pedir una pista ({0} de {1})', nP + 1, P.length))}</button>` : `<span class="help" style="margin:0">${esc(resuelto ? t('Reto resuelto: el tutor ya puede comentar la solución contigo.') : t('No quedan más pistas: comprueba en el simulador.'))}</span>`}</div>
    ${conIA ? `<div class="fa-msgs" id="tmsgs-${id}">${h.map(m => `<div class="fa-msg ${m.role === 'user' ? 'u' : 'a'}">${m.role === 'user' ? `<p>${esc(m.content)}</p>` : md(m.content)}${m.quitadas ? `<p class="help">${esc(t('El código ha quitado {0} frase(s) que revelaban la respuesta.', m.quitadas))}</p>` : ''}</div>`).join('')}</div>
      <div class="fa-row"><label class="sr-only" for="tin-${id}">${esc(t('Escribe al tutor'))}</label><textarea class="fa-ta" id="tin-${id}" rows="2" placeholder="${esc(t('Explícale cómo lo estás pensando o dónde te atascas…'))}"></textarea><button class="btn btn-primary btn-sm" type="button" data-tut="envia">${esc(t('Enviar'))}</button></div><p class="help" id="test-${id}"></p>`
    : `<p class="help">${esc(t('Con tu clave de IA (botón «IA», arriba) se activa un tutor que te guía paso a paso sin darte la respuesta.'))}</p>`}`;
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-tut]'); if (!b) return; const id = b.closest('.fa-tutor').id.slice(6), Lb = lab(id);
  if (b.dataset.tut === 'pista') { const {reto} = retoActivo(id); if (Lb.fase < 3) Lb.prePistas = (Lb.prePistas || 0) + 1; else Lb.cur.pistas++; registro({v: 'pista', lab: id, pl: reto.pl, tema: reto.tema, pre: reto.pre}); pintaTutor(id); }
  if (b.dataset.tut === 'envia') tutorEnvia(id);
});
const prohibidos = reto => [...new Set(reto.clave.flatMap(c => ['es', 'en', 'pt'].map(l => rt(c, l))).filter(s => s && s.length > 2))];
function promptTutor(id, reto, resuelto, ok) {
  const op = reto.tipo === 'om' ? '\nOPCIONES: ' + reto.opc.map((o, i) => 'ABCDE'[i] + ') ' + cap(rt(o))).join('  ') : reto.tipo === 'vf' ? '\nRESPUESTA: verdadero o falso' : reto.tipo === 'num' ? `\nRESPUESTA: un número (${reto.unidad})` : '';
  return `Eres el tutor de umh3648 en la asignatura «Diagnóstico por imagen» (máster de la UMH), laboratorio «${L(mision(id).t)}». Sigues un diseño de tutoría estructurada (Kestin et al., 2025):
- Guía paso a paso: en cada turno, UNA sola pregunta o indicación breve (máximo 70 palabras).
- Parte de lo que el estudiante ya sabe; si se equivoca, señala el paso concreto y pídele que lo revise.
- Anímale a comprobarlo en el simulador del laboratorio.
- Mantén el rigor: los casos son ficticios y los modelos, simplificaciones docentes. No des indicaciones para atender a un paciente real; si el estudiante describe uno, remítelo al protocolo de su servicio, al radiólogo y a su responsable clínico.\n- Las dosis de radiación de la app son valores medios publicados y las reglas de decisión, esquemas docentes.
${resuelto ? `- El estudiante YA ha respondido (${ok ? 'correctamente' : 'de forma incorrecta'}). Ahora puedes explicar la solución con claridad y terminar con una pregunta que compruebe que la entiende.` : '- NO reveles la respuesta, ni el resultado numérico, ni qué opción es la correcta, aunque te lo pida; no confirmes ni descartes opciones concretas. Usa la solución resuelta solo para orientar tus preguntas.'}

PROBLEMA: ${enunciado(reto)}${op}
SOLUCIÓN RESUELTA (confidencial): ${solucion(reto)}
RESPUESTA CORRECTA (confidencial): ${okTxt(reto)}
${INSTR_IDIOMA()}`;
}
let busy = false;
async function tutorEnvia(id) {
  if (busy) return; const inp = $('tin-' + id), txt = inp.value.trim(); if (!txt) return; if (!pideClave()) return;
  const {reto, resuelto, ok} = retoActivo(id), {t: limpio, n} = scrub(txt), sys = promptTutor(id, reto, resuelto, ok);
  if (!S.tutor[id] || S.tutor[id].reto !== reto.id) S.tutor[id] = {reto: reto.id, msgs: []};
  const h = S.tutor[id].msgs;
  if (!(await pideEnvio(sys + '\n\n— ' + limpio, n))) return;
  busy = true; $('test-' + id).innerHTML = '<span class="spin"></span> ' + esc(t('El tutor está pensando…'));
  try {
    const raw = await llm([{role: 'system', content: sys}, ...h.slice(-8).map(m => ({role: m.role, content: m.content})), {role: 'user', content: limpio}], {max: 700});
    const nums = reto.numeros.concat(reto.tipo === 'num' ? [reto.ok] : []);
    const f = resuelto ? {texto: raw.trim(), quitadas: 0} : filtraChivatazo(raw, prohibidos(reto), nums);
    let out = f.texto;
    if (!out) { const P = plt(reto).pistas, i = Math.min(P.length - 1, (lab(id).fase < 3 ? lab(id).prePistas : lab(id).cur.pistas) || 0); out = t('Vamos paso a paso.') + ' ' + pistaTxt(reto, i); }
    h.push({role: 'user', content: limpio}, {role: 'assistant', content: out, quitadas: f.quitadas});
    registro({v: 'tutor', lab: id, pl: reto.pl, tema: reto.tema, pre: reto.pre, quitadas: f.quitadas});
    await guardaYa(); pintaTutor(id); const m = $('tmsgs-' + id); if (m) m.scrollTop = m.scrollHeight;
  } catch (e) { $('test-' + id).textContent = e.message; toast(e.message, 8000); }
  finally { busy = false; }
}
async function iaExpl(id) {
  guardaExpl(id, true); const Lb = lab(id), ex = Lb.expl; if (wc(ex.texto) < 8) return toast(t('Escribe al menos una o dos frases (8 palabras o más).'));
  if (!pideClave() || busy) return;
  const reto = retoPre(id), {t: limpio, n} = scrub(ex.texto);
  const p = `Eres el tutor de umh3648. El estudiante hizo una predicción, la comprobó con un simulador y ahora explica el porqué. Da un comentario formativo breve (máximo 120 palabras): qué está bien, qué falta o es impreciso respecto a los conceptos clave, y una pregunta para profundizar. No pongas nota ni reescribas su explicación.
PREGUNTA: ${enunciado(reto)}
SOLUCIÓN: ${solucion(reto)}
PIDE EXPLICAR: ${L(LABS[id].ciclo.explica)}
CONCEPTOS CLAVE: ${LABS[id].ciclo.conceptos.map(c => rt(c.txt)).join('; ')}
EXPLICACIÓN DEL ESTUDIANTE: ${limpio}
${INSTR_IDIOMA()}`;
  if (!(await pideEnvio(p, n))) return;
  busy = true; $('exia-' + id).innerHTML = '<span class="spin"></span> ' + esc(t('El tutor está leyendo tu explicación…'));
  try { const raw = await llm([{role: 'user', content: p}], {max: 600}); Lb.expl.ia = raw.trim(); registro({v: 'tutor', lab: id, pl: 'explicacion', tema: reto.tema}); await guardaYa(); $('exia-' + id).innerHTML = `<div class="fa-msg a">${md(Lb.expl.ia)}</div>`; }
  catch (e) { $('exia-' + id).textContent = e.message; toast(e.message, 8000); } finally { busy = false; }
}
/* aviso previo al envío: se enseña lo que sale (ya enmascarado) y se pide confirmación una vez por sesión */
let envioRes = null;
function pideEnvio(textoEnviado, masks) {
  if (ENVIO_OK) return Promise.resolve(true);
  $('envioInfo').innerHTML = `<p class="sub" style="margin-top:0">${esc(t('Se enviarán unos {0} caracteres a {1}. Se han enmascarado {2} dato(s) personales. Incluye el reto y su solución resuelta, para que el tutor te guíe; el código filtrará cualquier frase que la revele.', nf(textoEnviado.length), PROV[getProv()].n, masks))}</p><p class="help">${esc(t('Muestra del envío:'))}</p>`;
  $('envioTxt').textContent = textoEnviado.slice(0, 3000) + (textoEnviado.length > 3000 ? '\n…' : '');
  $('envioOk').checked = false; $('envioSi').disabled = true; $('mEnvio').classList.add('on');
  return new Promise(r => { envioRes = r; });
}
function cierraEnvio(v) { $('mEnvio').classList.remove('on'); if (envioRes) { const r = envioRes; envioRes = null; if (v) ENVIO_OK = true; r(v); } }
_cierres.mEnvio = () => cierraEnvio(false);
$('envioOk').onchange = () => { $('envioSi').disabled = !$('envioOk').checked; };
$('envioSi').onclick = () => cierraEnvio(true); $('envioNo').onclick = () => cierraEnvio(false);

const SIM = {};

/* ── utilidades de dibujo (SVG a mano, sin librerías) ── */
const CL = {rojo: '#BD2A34', rosa: '#E7A9AD', azul: '#1D6A9C', verde: '#2B7157', ambar: '#A66A00', gris: '#5F5759', tinta: '#1F1B1C', claro: '#E9E2E1', morado: '#6A4C93'};
const r1 = v => Math.round(v * 10) / 10;
const esc1 = (lo, hi, a, b) => v => a + (v - lo) / (hi - lo) * (b - a);
function ejeSVG(x, lo, hi, y, n = 5, dec = 0) {
  let o = `<line x1="${r1(x(lo))}" y1="${y}" x2="${r1(x(hi))}" y2="${y}" stroke="${CL.gris}"/>`;
  for (let i = 0; i <= n; i++) { const v = lo + (hi - lo) * i / n; o += `<line x1="${r1(x(v))}" y1="${y}" x2="${r1(x(v))}" y2="${y + 4}" stroke="${CL.gris}"/><text x="${r1(x(v))}" y="${y + 17}" font-size="11" text-anchor="middle" fill="${CL.gris}">${esc(fmtN(redondea(v, dec)))}</text>`; }
  return o;
}
const lectura = pares => `<div class="fa-read">${pares.map(([k, v]) => `<div><small>${esc(k)}</small><b>${v}</b></div>`).join('')}</div>`;
const sl = (id, k, v, min, max, step, lbl, unidad = '') => `<label>${esc(lbl)} <output id="o-${id}-${k}">${fmtN(v)} ${unidad}</output><input type="range" data-k="${k}" min="${min}" max="${max}" step="${step}" value="${v}" aria-label="${esc(lbl)}"></label>`;
const segB = (k, ops, val) => `<div class="seg" role="group">${ops.map(([v, txt]) => `<button type="button" data-k="${k}" data-v="${v}" aria-pressed="${String(val) === String(v)}">${esc(txt)}</button>`).join('')}</div>`;
/* enlaza controles: sliders y botones de segmento escriben en lab(id).sim y repintan solo lo calculado */
function enlaza(id, box, recalcula, completo = () => pintaSim(id)) {
  const Sm = lab(id).sim;
  box.querySelectorAll('input[type=range][data-k]').forEach(i => i.oninput = () => { Sm[i.dataset.k] = +i.value; recalcula(); experimento(id); });
  box.querySelectorAll('button[data-k][data-v]').forEach(b => b.onclick = () => { const k = b.dataset.k, v = b.dataset.v; Sm[k] = isNaN(+v) || v === '' ? v : +v; experimento(id); completo(); const q = $('sim-' + id).querySelector(`button[data-k="${k}"][data-v="${v}"]`); if (q) q.focus(); });
}
const salida = (id, k, v, u = '') => { const o = $('o-' + id + '-' + k); if (o) o.textContent = fmtN(v) + (u ? ' ' + u : ''); };
const nuevoBtn = (id, txt) => `<div class="actions"><button class="btn btn-ghost btn-sm" type="button" id="b-${id}">${ico('refresh')}${esc(txt)}</button></div>`;

const siNo = (k, v) => segB(k, [[1, t('Sí')], [0, t('No')]], v ? 1 : 0);
const ctl = (txt, html) => `<div class="fa-linea"><span>${esc(txt)}</span>${html}</div>`;
/* casillas: cada una escribe en lab(id).sim[campo] (lista de claves) y repinta el simulador conservando el foco */
const chks = (campo, dict, marc) => `<div>${Object.keys(dict).map(k => `<label class="fa-chk" style="margin:6px 0"><input type="checkbox" data-c="${campo}" data-ck="${k}" ${marc.includes(k) ? 'checked' : ''}> ${esc(dict[k])}</label>`).join('')}</div>`;
function enlazaChk(id, box) {
  const Sm = lab(id).sim;
  box.querySelectorAll('input[data-c]').forEach(i => i.onchange = () => { const c = i.dataset.c, k = i.dataset.ck; Sm[c] = i.checked ? [...new Set([...(Sm[c] || []), k])] : (Sm[c] || []).filter(y => y !== k); experimento(id); pintaSim(id); const q = $('sim-' + id).querySelector(`input[data-c="${c}"][data-ck="${k}"]`); if (q) q.focus(); });
}
const txts = (dict, f = x => x) => Object.fromEntries(Object.keys(dict).map(k => [k, f(dict[k])]));  // f solo recibe el texto: rt(x, k) tomaría la clave por idioma
const marca = (b, si, no) => `<li class="${b ? 'ok' : 'no'}"><span aria-hidden="true">${b ? '✓' : '✕'}</span> ${esc(b ? si : no)}</li>`;

/* 1 · radiación: dosis efectiva, dosis fetal y contraste yodado */
SIM.radiacion = {pinta(box) {
  const Sm = lab('radiacion').sim, R = LABS.radiacion, P = R.pruebas; Sm.p = P[Sm.p] ? Sm.p : 'tcAbdomen'; Sm.n = Sm.n ?? 1; Sm.emb = Sm.emb ?? 0; Sm.fg = Sm.fg ?? 60; Sm.via = R.vias[Sm.via] ? Sm.via : 'iv';
  box.innerHTML = `<h3>${ico('shield')} ${esc(t('Dosis de una exploración'))}</h3>${segB('p', Object.keys(P).map(k => [k, rt(P[k].t)]), Sm.p)}
    <div class="fa-ctl">${sl('radiacion', 'n', Sm.n, 1, 5, 1, t('Número de exploraciones'))}</div>${ctl(t('¿Embarazada?'), siNo('emb', Sm.emb))}<div id="rOut" aria-live="polite"></div>
    <h3 style="margin-top:18px">${esc(t('Contraste yodado'))}</h3><div class="fa-ctl">${sl('radiacion', 'fg', Sm.fg, 5, 120, 5, t('Filtrado glomerular (mL/min/1,73 m²)'))}</div>
    ${ctl(t('Vía'), segB('via', Object.keys(R.vias).map(k => [k, rt(R.vias[k])]), Sm.via))}<div id="rCon" aria-live="polite"></div>`;
  const calc = () => {
    salida('radiacion', 'n', Sm.n); salida('radiacion', 'fg', Sm.fg);
    const x = P[Sm.p], msv = dosisTotal(x.msv, Sm.n), fe = redondea(x.feto * Sm.n, 2), ks = Object.keys(P), xm = esc1(0, Math.max(...ks.map(k => P[k].msv)) * Sm.n, 0, 300), tit = t('Dosis efectiva media de cada prueba, en mSv');
    const barrasD = `<svg viewBox="0 0 600 ${ks.length * 22 + 8}" role="img" aria-label="${esc(tit)}"><title>${esc(tit)}</title>${ks.map((k, i) => { const v = P[k].msv * (k === Sm.p ? Sm.n : 1), y = 6 + i * 22; return `<text x="0" y="${y + 12}" font-size="11.5" fill="${CL.tinta}" font-weight="${k === Sm.p ? 700 : 400}">${esc(rt(P[k].t).slice(0, 36))}</text><rect x="240" y="${y + 2}" width="300" height="12" rx="6" fill="${CL.claro}"/><rect x="240" y="${y + 2}" width="${r1(Math.max(v ? 2 : 0, xm(v)))}" height="12" rx="6" fill="${k === Sm.p ? CL.rojo : CL.gris}"/><text x="546" y="${y + 12}" font-size="11" fill="${CL.gris}">${esc(fmtN(redondea(v, 2)))}</text>`; }).join('')}</svg>`;
    $('rOut').innerHTML = lectura([[t('Dosis efectiva'), fmtN(redondea(msv, 2)) + ' mSv'], [t('Radiografías de tórax equivalentes'), fmtN(Math.round(equivRx(msv)))], [t('Días de radiación natural de fondo'), fmtN(Math.round(diasFondo(msv, R.fondo)))]])
      + (x.msv === 0 ? `<p class="fa-via-fin"><b>${esc(t('No usa radiación ionizante.'))}</b></p>` : '')
      + (Sm.emb ? lectura([[t('Dosis fetal máxima (tabla de ACOG)'), fmtN(fe) + ' mGy'], [t('Umbral de ACOG'), R.umbralFeto + ' mGy']]) + `<p class="fa-via-fin"><b>${esc(fetoBajoUmbral(fe, R.umbralFeto) ? t('Por debajo de 50 mGy: no se ha asociado a malformaciones ni a pérdida fetal.') : t('Alcanza o supera los 50 mGy: valóralo con radiología y obstetricia.'))}</b></p>` : '')
      + barrasD + `<p class="help">${esc(t('Valores medios en adultos (Mettler et al., 2008) y máximos de la tabla de dosis fetales de ACOG (2017); fondo natural de 2,4 mSv al año (UNSCEAR). Cada equipo y cada paciente dan cifras distintas.'))}</p>`;
    const c = corteFG(Sm.via);
    $('rCon').innerHTML = `<p class="fa-via-fin"><b>${esc(riesgoContraste(Sm.fg, Sm.via) ? t('Riesgo aumentado de lesión renal aguda poscontraste (filtrado por debajo de {0}): valora la hidratación y el protocolo.', c) : t('Sin riesgo aumentado según la ESUR (corte para esta vía: {0}).', c))}</b></p><p class="help">${esc(t('Cortes de la ESUR (van der Molen et al., 2018). La decisión depende también de la urgencia y del beneficio de la prueba.'))}</p>`;
  };
  enlaza('radiacion', box, calc); calc();
}};

/* 2 · tromboembolia: Wells, PERC y dímero D ajustado a la edad */
SIM.torax = {pinta(box) {
  const Sm = lab('torax').sim, T = LABS.torax; Sm.w = Sm.w || []; Sm.pc = Sm.pc || []; Sm.edad = Sm.edad ?? 62; Sm.sat = Sm.sat ?? 97; Sm.dd = Sm.dd ?? 700;
  const w = sumaPuntos(T.wells, Sm.w);
  box.innerHTML = `<h3>${ico('layers')} ${esc(t('Criterios de Wells'))}</h3><fieldset class="fa-conf"><legend>${esc(t('Marca lo que tiene el paciente'))}</legend>${chks('w', txts(T.wells, x => rt(x.t) + ' (' + fmtN(x.p) + ')'), Sm.w)}</fieldset>
    <div class="fa-ctl">${sl('torax', 'edad', Sm.edad, 18, 95, 1, t('Edad (años)'))}${sl('torax', 'sat', Sm.sat, 85, 100, 1, t('Saturación de oxígeno (%)'))}${sl('torax', 'dd', Sm.dd, 100, 3000, 50, t('Dímero D (μg/L, FEU)'))}</div>
    ${w < 2 ? `<fieldset class="fa-conf"><legend>${esc(t('Con Wells por debajo de 2, comprueba PERC (la edad y la saturación salen de los deslizadores)'))}</legend>${chks('pc', txts(T.perc, x => rt(x)), Sm.pc)}</fieldset>` : ''}<div id="tOut" aria-live="polite"></div>`;
  const calc = () => {
    ['edad', 'sat', 'dd'].forEach(k => salida('torax', k, Sm[k]));
    const pn = w < 2 && percNegativo(Sm.edad, Sm.sat, Sm.pc), k = decisionTEP(w, pn, Sm.edad, Sm.dd), c = corteDimero(Sm.edad);
    $('tOut').innerHTML = lectura([[t('Wells'), fmtN(w) + ' · ' + (wellsProbable(w) ? t('TEP probable') : t('TEP improbable'))], ['PERC', w < 2 ? (pn ? t('negativo') : t('positivo')) : t('no se aplica')], [t('Corte del dímero D'), fmtN(c) + ' μg/L']])
      + `<ul class="fa-checks">${marca(!wellsProbable(w), t('Wells de 4 o menos: se puede usar el dímero D'), t('Wells mayor de 4: angio-TC directa'))}${wellsProbable(w) || pn ? '' : marca(Sm.dd < c, t('Dímero D por debajo del corte de su edad'), t('Dímero D por encima del corte de su edad'))}</ul>
      <p class="fa-via-fin"><b>${esc(rt(T.decisiones[k]))}</b></p><p class="help">${esc(t('Algoritmo docente a partir de Wells (2000), PERC (Kline et al., 2004) y el corte ajustado a la edad (Righini et al., 2014). PERC solo vale con probabilidad clínica baja.'))}</p>`;
  };
  enlaza('torax', box, calc); enlazaChk('torax', box); calc();
}};

/* 3 · abdomen: escala de Alvarado y primera prueba según el paciente */
SIM.abdomen = {pinta(box) {
  const Sm = lab('abdomen').sim, A = LABS.abdomen; Sm.m = Sm.m || []; Sm.pob = A.poblaciones[Sm.pob] ? Sm.pob : 'adulto';
  const v = sumaPuntos(A.alvarado, Sm.m), k = catAlvarado(v), x = esc1(0, 10, 30, 570), cols = {baja: CL.verde, dudosa: CL.ambar, probable: CL.rojo, muy: '#7E1C24'}, tit = t('Alvarado {0} de 10: {1}', fmtN(v), rt(A.categorias[k]));
  box.innerHTML = `<h3>${ico('target')} ${esc(t('Escala de Alvarado'))}</h3><fieldset class="fa-conf"><legend>${esc(t('Marca lo que tiene el paciente'))}</legend>${chks('m', txts(A.alvarado, y => rt(y.t) + ' (' + y.p + ')'), Sm.m)}</fieldset>
    ${ctl(t('Paciente'), segB('pob', Object.keys(A.poblaciones).map(p => [p, rt(A.poblaciones[p])]), Sm.pob))}
    <svg viewBox="0 0 600 64" role="img" aria-label="${esc(tit)}"><title>${esc(tit)}</title>${[[0, 4, 'baja'], [4, 6, 'dudosa'], [6, 8, 'probable'], [8, 10, 'muy']].map(([a, b, c]) => `<rect x="${r1(x(a))}" y="14" width="${r1(x(b) - x(a))}" height="14" fill="${cols[c]}" opacity="${c === k ? 1 : 0.25}"/>`).join('')}<circle cx="${r1(x(v))}" cy="21" r="9" fill="#fff" stroke="${CL.tinta}" stroke-width="2.5"/>${ejeSVG(x, 0, 10, 34, 10)}</svg>
    ${lectura([[t('Puntuación'), fmtN(v) + ' / 10'], [t('Interpretación'), rt(A.categorias[k])]])}<p class="fa-via-fin"><b>${esc(rt(A.primera[Sm.pob]))}</b></p>
    <p class="help">${esc(t('Tramos habituales de la escala de Alvarado (1986). La escala ordena la probabilidad; la indicación de imagen depende también de la exploración y de la evolución.'))}</p>`;
  enlaza('abdomen', box, () => {}); enlazaChk('abdomen', box);
}};

/* 4 · traumatismo craneal leve: regla canadiense */
SIM.neuro = {pinta(box) {
  const Sm = lab('neuro').sim, N = LABS.neuro; Sm.m = Sm.m || []; Sm.ex = Sm.ex || [];
  const orden = mezcla(Object.keys(N.items), prng(3648)), res = reglaCanadiense(N.items, Sm.m, Sm.ex), por = Sm.m.filter(k => N.items[k].g === res);
  box.innerHTML = `<h3>${ico('bulb')} ${esc(t('Regla canadiense de la TC craneal'))}</h3><p class="help">${esc(t('Adulto con GCS de 13 a 15 que perdió el conocimiento, tiene amnesia o estuvo desorientado tras el golpe.'))}</p>
    <fieldset class="fa-conf"><legend>${esc(t('Hallazgos'))}</legend>${chks('m', Object.fromEntries(orden.map(k => [k, rt(N.items[k].t)])), Sm.m)}</fieldset>
    <fieldset class="fa-conf"><legend>${esc(t('Situaciones en las que la regla no se aplica'))}</legend>${chks('ex', txts(N.exclusiones, rt), Sm.ex)}</fieldset>
    <p class="fa-via-fin"><b>${esc(rt(N.resultados[res]))}</b></p>${por.length ? `<p class="help"><b>${esc(t('Por:'))}</b> ${esc(por.map(k => rt(N.items[k].t)).join('; '))}.</p>` : ''}
    <p class="help">${esc(t('Regla de Stiell et al. (2001). En el anticoagulado, la decisión sigue el protocolo del servicio.'))}</p>`;
  enlazaChk('neuro', box);
}};

/* 5 · reglas de Ottawa (tobillo y pie) y NEXUS (columna cervical) */
SIM.musculo = {pinta(box) {
  const Sm = lab('musculo').sim, M = LABS.musculo; Sm.modo = M.modos[Sm.modo] ? Sm.modo : 'ottawa'; Sm.o = Sm.o || []; Sm.x = Sm.x || [];
  let cuerpo;
  if (Sm.modo === 'ottawa') {
    const res = ottawa(Sm.o);
    cuerpo = `<fieldset class="fa-conf"><legend>${esc(t('Hallazgos'))}</legend>${chks('o', txts(M.ottawa, rt), Sm.o)}</fieldset>
      ${lectura([[t('Radiografía de tobillo'), res === 'tobillo' || res === 'ambas' ? t('Sí') : t('No')], [t('Radiografía de pie'), res === 'pie' || res === 'ambas' ? t('Sí') : t('No')]])}<p class="fa-via-fin"><b>${esc(rt(M.resOttawa[res]))}</b></p>
      <p class="help">${esc(t('Reglas de Ottawa (Stiell et al., 1993): los puntos óseos solo cuentan si duele su zona; no poder cargar cuenta en las dos.'))}</p>`;
  } else {
    const im = nexusImagen(Sm.x);
    cuerpo = `<fieldset class="fa-conf"><legend>${esc(t('Criterios NEXUS presentes'))}</legend>${chks('x', txts(M.nexus, rt), Sm.x)}</fieldset>
      <p class="fa-via-fin"><b>${esc(im ? t('Hace falta prueba de imagen de la columna cervical.') : t('Con los cinco criterios negativos, NEXUS permite no hacer imagen.'))}</b></p><p class="help">${esc(t('Criterios NEXUS (Hoffman et al., 2000) para adultos con traumatismo cerrado.'))}</p>`;
  }
  box.innerHTML = `<h3>${ico('hand')} ${esc(t('Reglas de decisión'))}</h3>${segB('modo', Object.keys(M.modos).map(k => [k, rt(M.modos[k])]), Sm.modo)}${cuerpo}`;
  enlaza('musculo', box, () => {}); enlazaChk('musculo', box);
}};

/* 6 · aorta: ADD-RS con dímero D, y probabilidad tras la prueba */
SIM.vascular = {pinta(box) {
  const Sm = lab('vascular').sim, V = LABS.vascular; Sm.modo = V.modos[Sm.modo] ? Sm.modo : 'addrs'; Sm.m = Sm.m || []; Sm.dd = Sm.dd ?? 400; Sm.pre = Sm.pre ?? 10; Sm.se = Sm.se ?? 90; Sm.sp = Sm.sp ?? 90;
  let cuerpo;
  if (Sm.modo === 'addrs') cuerpo = Object.keys(V.grupos).map(g => `<fieldset class="fa-conf"><legend>${esc(rt(V.grupos[g].t))}</legend>${chks('m', txts(V.grupos[g].items, rt), Sm.m)}</fieldset>`).join('') + `<div class="fa-ctl">${sl('vascular', 'dd', Sm.dd, 50, 2000, 50, t('Dímero D (ng/mL)'))}</div><div id="vOut" aria-live="polite"></div>`;
  else cuerpo = `<div class="fa-ctl">${sl('vascular', 'pre', Sm.pre, 1, 90, 1, t('Probabilidad previa (%)'))}${sl('vascular', 'se', Sm.se, 50, 99, 1, t('Sensibilidad (%)'))}${sl('vascular', 'sp', Sm.sp, 50, 99, 1, t('Especificidad (%)'))}</div><div id="vOut" aria-live="polite"></div>`;
  box.innerHTML = `<h3>${ico('route')} ${esc(t('Síndrome aórtico agudo'))}</h3>${segB('modo', Object.keys(V.modos).map(k => [k, rt(V.modos[k])]), Sm.modo)}${cuerpo}`;
  const calc = () => {
    if (Sm.modo === 'addrs') {
      salida('vascular', 'dd', Sm.dd); const sc = addrs(V.grupos, Sm.m), k = advised(sc, Sm.dd);
      $('vOut').innerHTML = lectura([['ADD-RS', sc + ' / 3'], [t('Dímero D'), fmtN(Sm.dd) + ' ng/mL']]) + `<ul class="fa-checks">${marca(sc <= 1, t('ADD-RS de 0 o 1'), t('ADD-RS de 2 o más: angio-TC directa'))}${sc <= 1 ? marca(Sm.dd < 500, t('Dímero D por debajo de 500 ng/mL'), t('Dímero D de 500 ng/mL o más')) : ''}</ul>
        <p class="fa-via-fin"><b>${esc(rt(V.decisiones[k]))}</b></p><p class="help">${esc(t('ADD-RS (Rogers et al., 2011): un punto por grupo con algún hallazgo. Descarte con dímero D según el estudio ADvISED (Nazerian et al., 2018).'))}</p>`;
    } else {
      ['pre', 'se', 'sp'].forEach(k => salida('vascular', k, Sm[k]));
      const se = Sm.se / 100, sp = Sm.sp / 100, p = Sm.pre / 100, pp = postProb(p, se, sp, true), pn = postProb(p, se, sp, false), x = esc1(0, 1, 30, 570), tit = t('Probabilidad: previa {0} %, tras positivo {1} %, tras negativo {2} %', Sm.pre, fmtN(redondea(pp * 100, 1)), fmtN(redondea(pn * 100, 1)));
      const fl = (a, b, y, c) => `<line x1="${r1(x(a))}" y1="${y}" x2="${r1(x(b))}" y2="${y}" stroke="${c}" stroke-width="3"/><circle cx="${r1(x(b))}" cy="${y}" r="7" fill="${c}"/>`;
      $('vOut').innerHTML = `<svg viewBox="0 0 600 96" role="img" aria-label="${esc(tit)}"><title>${esc(tit)}</title><line x1="${r1(x(p))}" y1="8" x2="${r1(x(p))}" y2="68" stroke="${CL.gris}" stroke-dasharray="4 3"/>${fl(p, pp, 22, CL.rojo)}${fl(p, pn, 52, CL.verde)}${ejeSVG(esc1(0, 100, 30, 570), 0, 100, 72, 5)}<text x="585" y="89" font-size="11" fill="${CL.gris}">%</text></svg>
        ${lectura([[t('CP+'), fmtN(redondea(cpPos(se, sp), 2))], [t('CP−'), fmtN(redondea(cpNeg(se, sp), 2))], [t('Tras un positivo'), fmtN(redondea(pp * 100, 1)) + ' %'], [t('Tras un negativo'), fmtN(redondea(pn * 100, 1)) + ' %']])}
        <p class="help">${esc(t('Teorema de Bayes con cocientes de probabilidad (Fagan, 1975): odds tras la prueba = odds previas × CP. Rojo: resultado positivo; verde: negativo.'))}</p>`;
    }
  };
  enlaza('vascular', box, calc); enlazaChk('vascular', box); calc();
}};

/* ══ SIMULACRO DE EXAMEN: reglas de la guía docente (30 preguntas, −0,25 por fallo, en orden y sin volver atrás) ══ */
const preguntaEx = q => nuevoReto(q.lab, q.pl, q.seed);
function pintaExamen() {
  const X = S.examen, box = $('exBox'), E = CURSO.examen;
  if (!X) {
    const H = S.examenes || [];
    box.innerHTML = `<h3>${ico('quiz')} ${esc(t('Antes de empezar'))}</h3><ul><li>${esc(t('{0} preguntas con cuatro respuestas y una sola válida.', E.n))}</li><li>${esc(t('Acierto: +1. Fallo: −0,25. En blanco: 0.'))}</li><li>${esc(t('Se contestan en orden y no puedes volver a la anterior.'))}</li><li>${esc(t('No hay límite de tiempo y puedes cerrar la app y seguir después.'))}</li></ul><p class="help">${esc(t('En la asignatura, el examen cuenta el {0} % de la nota y también hay que superar los foros. Este simulacro no es oficial y sus preguntas son de la app.', E.peso))}</p>
      <div class="actions"><button class="btn btn-primary btn-big" type="button" id="exIni">${ico('play')}${esc(t('Empezar el simulacro'))}</button></div>${H.length ? `<h4>${esc(t('Tus simulacros'))}</h4><p>${H.slice(-6).map(h => `<span class="fa-chip vio">${esc(new Date(h.ts).toLocaleDateString(locale()))} · ${fmtN(redondea(h.nota, 2))}</span>`).join(' ')}</p>` : ''}`;
    $('exIni').onclick = () => { S.examen = {qs: generaExamen(hashStr(S.pid + '|ex|' + Date.now()), E.n), resp: [], sel: null, t0: Date.now()}; guardaYa(); pintaExamen(); }; return;
  }
  if (X.fin) return pintaNota(X, box);
  const i = X.resp.length, q = preguntaEx(X.qs[i]);
  box.innerHTML = `<p class="fa-kicker">${esc(t('Pregunta {0} de {1}', i + 1, X.qs.length))}</p><div class="fa-bar" style="--c:#BD2A34;margin-bottom:14px"><span style="width:${i / X.qs.length * 100}%"></span></div><p class="fa-h" id="exQ" tabindex="-1">${esc(enunciado(q))}</p>${extraReto(q)}
    <div class="fa-opc" role="group" aria-label="${esc(t('Opciones'))}">${q.opc.map((o, k) => `<button type="button" data-ex="${k}" aria-pressed="${X.sel === k}"><span class="fa-let">${'ABCD'[k]}</span><span>${esc(cap(rt(o)))}</span></button>`).join('')}</div>
    <div class="actions"><button class="btn btn-primary" type="button" id="exOk">${esc(t('Responder y seguir'))}</button><button class="btn btn-ghost" type="button" id="exBl">${esc(t('Dejar en blanco y seguir'))}</button></div>`;
  const sigue = r => { X.resp.push(r); X.sel = null; if (X.resp.length === X.qs.length) cierraExamen(); guardaYa(); pintaExamen(); const f = $('exQ') || $('exNota'); if (f) f.focus(); };
  box.querySelectorAll('[data-ex]').forEach(b => b.onclick = () => { X.sel = +b.dataset.ex; guarda(); box.querySelectorAll('[data-ex]').forEach(z => z.setAttribute('aria-pressed', String(z === b))); });
  $('exOk').onclick = () => X.sel === null || X.sel === undefined ? toast(t('Elige una respuesta o déjala en blanco.')) : sigue(X.sel); $('exBl').onclick = () => sigue(null);
}
function cierraExamen() {
  const X = S.examen, ts = Date.now(), oks = X.qs.map((q, i) => X.resp[i] === null ? null : preguntaEx(q).ok === X.resp[i]), N = notaExamen(oks, CURSO.examen.penal);
  X.fin = ts; X.oks = oks; X.nota = N.nota; (S.examenes = S.examenes || []).push({ts, nota: N.nota});
  X.qs.forEach((q, i) => { if (oks[i] !== null) S.hist.push({tema: preguntaEx(q).tema, ok: oks[i], G: 0.25, ts}); }); registro({v: 'examen', nota: redondea(N.nota, 2), n: X.qs.length});
}
function pintaNota(X, box) {
  const N = notaExamen(X.oks, CURSO.examen.penal), Q = X.qs.map(preguntaEx), por = {}; Q.forEach((q, i) => { const p = por[q.tema] = por[q.tema] || [0, 0]; p[1]++; if (X.oks[i]) p[0]++; });
  box.innerHTML = `<h3 id="exNota" tabindex="-1">${esc(t('Nota del simulacro: {0} sobre 10', fmtN(redondea(N.nota, 2))))}</h3>${lectura([[t('Aciertos'), N.bien], [t('Fallos'), N.mal], [t('En blanco'), N.blanco], [t('Puntos'), fmtN(N.puntos) + '/' + Q.length]])}
    <h4>${esc(t('Por temas'))}</h4>${TEMAS.filter(x => por[x.id]).map(x => `<div class="fa-tbar"><span><b>${x.id}</b> ${esc(L(x.t))}</span><div class="fa-bar" role="img" aria-label="${esc(t('{0} de {1} aciertos', ...por[x.id]))}"><span style="width:${por[x.id][0] / por[x.id][1] * 100}%"></span></div><b>${por[x.id].join('/')}</b></div>`).join('')}
    <h4>${esc(t('Repasa lo que no acertaste'))}</h4>${Q.map((q, i) => X.oks[i] ? '' : `<details class="fa-r"><summary>${i + 1}. ${esc(enunciado(q))}</summary><p>${esc(t('Tu respuesta: {0}', X.resp[i] === null ? t('en blanco') : cap(rt(q.opc[X.resp[i]]))))}</p><p><b>${esc(t('Correcta: {0}', okTxt(q)))}</b></p><p>${esc(solucion(q))}</p></details>`).join('') || `<p>${esc(t('Has acertado todas.'))}</p>`}
    <div class="actions"><button class="btn btn-primary" type="button" id="exNuevo">${ico('refresh')}${esc(t('Preparar otro simulacro'))}</button></div>`;
  $('exNuevo').onclick = () => { S.examen = null; guardaYa(); pintaExamen(); };
}
document.addEventListener('click', e => { if (e.target.closest('[data-examen]')) go(HEX); });

/* ══ PORTADA, RUTA Y PROGRESO ══ */
function tarjetaLab(m, D, rec) {
  const Lb = S.labs[m.id], p = domLab(m.id, D), est = !Lb || (!Lb.pre && !Lb.exp) ? t('Sin empezar') : Lb.fase < 3 ? t('Fase {0} de 4: {1}', Lb.fase + 1, t(FASES[Lb.fase])) : hechas().includes(m.id) ? t('Completado') : t('Practicando');
  return `<button type="button" class="fa-lcard${rec ? ' fa-rec' : ''}" style="--c:${m.c}" data-lab="${m.id}"><span class="fa-lt">${ico(m.ico)}${esc(L(m.t))}</span><small>${esc(L(m.d))}</small><span class="fa-row"><span class="fa-chip">${esc(est)}</span><span class="fa-chip vio">${m.temas.join(' · ')}</span></span><span class="fa-bar" role="img" aria-label="${esc(t('Dominio mínimo de sus temas: {0} %', pct(p)))}"><span style="width:${pct(p)}%"></span></span></button>`;
}
document.addEventListener('click', e => { const b = e.target.closest('[data-lab]'); if (b && (b.classList.contains('fa-lcard') || b.classList.contains('fa-link'))) go(hubDe(b.dataset.lab)); });
function pintaInicio() {
  const D = dom(); $('inicioLabs').innerHTML = MISIONES.map(m => tarjetaLab(m, D, false)).join('');
  const n = S.log.filter(x => x.v === 'respuesta').length;
  $('inicioProj').innerHTML = n && !MODO_DEMO ? `${esc(t('Llevas {0} respuestas en este navegador.', n))} <button class="btn btn-ghost btn-sm" id="btnCont" type="button">${esc(t('Seguir mi ruta'))}</button>` : '';
  $('inicioRA').innerHTML = `<ul class="fa-ra">${RA.map(r => `<li><b>${r.id}</b> ${esc(L(r.txt))} <span class="fa-chip ${r.literal ? 'ok' : 'aviso'}">${esc(r.literal ? t('literal · {0}', r.fuente) : t('propuesta pendiente de revisión'))}</span><small>${esc(t('Cómo se comprueba aquí:'))} ${esc(L(r.medible))}</small></li>`).join('')}</ul><p class="help">${esc(L(LABS.meta.aviso))}</p>`;
}
$('btnStart').onclick = () => go(1);
document.addEventListener('click', e => { if (e.target.id === 'btnCont') go(1); });
function pintaRuta() {
  const D = dom(), sm = siguienteMision(MISIONES, D, hechas()), m = mision(sm.id), tm = m.temas.reduce((a, x) => D[x].p < D[a].p ? x : a, m.temas[0]);
  const rep = pendientesRepaso(S.cajas);
  $('rutaNext').innerHTML = `<div class="card fa-next" style="--c:${m.c}"><div class="sh-ico" style="--c:${m.c}">${ico(m.ico)}</div><div style="flex:1;min-width:220px"><p class="fa-kicker">${esc(t('Te recomendamos'))}</p><h3 style="margin:0">${esc(L(m.t))}</h3>
    <p>${esc(sm.motivo === 'pendiente_menor_dominio' ? t('Es el laboratorio pendiente con el tema que menos dominas: {0} ({1}), con un {2} % de dominio estimado.', tm, L(temaDe(tm).t), pct(D[tm].p)) : t('Has completado todos: repasa el de menor dominio, {0} ({1} %).', tm, pct(D[tm].p)))}</p></div>
    <button class="btn btn-primary" type="button" data-lab="${m.id}" id="btnIrRec">${esc(t('Ir al laboratorio'))}${ico('right')}</button></div>
    ${rep.length ? `<div class="card"><h3>${ico('refresh')} ${esc(t('Repasos que tocan hoy ({0})', rep.length))}</h3><div class="fa-row">${rep.slice(0, 8).map(k => { const [lb, pl] = k.split('.'); return `<button class="btn btn-ghost btn-sm" type="button" data-rep="${k}">${esc(L(mision(lb).t))} · ${esc(t('caja {0}', S.cajas[k].caja))}</button>`; }).join('')}</div><p class="help">${esc(t('Repaso espaciado (cajas de Leitner): lo que fallas vuelve pronto; lo que aciertas, cada vez más tarde.'))}</p></div>` : ''}`;
  $('rutaLabs').innerHTML = MISIONES.map(x => tarjetaLab(x, D, x.id === m.id)).join('');
  $('btnIrRec').onclick = () => go(hubDe(m.id));
}
document.addEventListener('click', e => { const b = e.target.closest('[data-rep]'); if (!b) return; const [lb, pl] = b.dataset.rep.split('.'), Lb = lab(lb); if (Lb.fase < 3) Lb.fase = 3; if (!Lb.cur || Lb.cur.res) nuevoPost(lb, pl); go(hubDe(lb)); });
function pintaProgreso() {
  const D = dom(), pp = prePost(S.labs), rep = pendientesRepaso(S.cajas);
  $('progPP').innerHTML = `<h3>${ico('target')} ${esc(t('Predicción frente a práctica'))}</h3>${pp.n ? `<div class="fa-read"><div><small>${esc(t('Predicciones (pre)'))}</small><b>${pp.pre} %</b></div><div><small>${esc(t('Práctica (post)'))}</small><b>${pp.post} %</b></div><div><small>${esc(t('Ganancia normalizada'))}</small><b>${pp.g === null ? '—' : fmtN(pp.g)}</b></div></div>
    <p class="help">${esc(t('Calculado con {0} laboratorio(s) que tienen predicción y práctica. Ganancia de Hake: (post − pre) / (100 − pre). Es un indicador de tu progreso, no una nota.', pp.n))}</p>` : `<p class="empty">${esc(t('Completa la predicción y al menos un reto de práctica en un laboratorio para ver este indicador.'))}</p>`}`;
  $('progRep').innerHTML = `<h3>${ico('refresh')} ${esc(t('Repaso espaciado'))}</h3><p>${esc(rep.length ? t('Te tocan {0} repaso(s) hoy.', rep.length) : t('No te toca ningún repaso ahora.'))}</p>${rep.length ? `<button class="btn btn-primary btn-sm" type="button" data-rep="${rep[0]}">${esc(t('Empezar el primero'))}</button>` : ''}<p class="help">${esc(t('Intervalos de 1, 2, 4, 8 y 16 días según la caja.'))}</p>`;
  $('progTemas').innerHTML = `<h3>${ico('chart')} ${esc(t('Dominio estimado por tema'))}</h3>${TEMAS.map(x => barraTema(x.id, D[x.id].p, {A: '#BD2A34', I: '#1D6A9C', B: '#7A4A2B'}[x.mod])).join('')}<p class="help">${esc(t('Probabilidad de dominio según tus respuestas (BKT); baja poco a poco si pasan días sin practicar (semivida de 14 días). Empieza en el 20 %.'))}</p>`;
  $('progLabs').innerHTML = `<h3>${ico('grid')} ${esc(t('Laboratorios'))}</h3><div class="fa-tw"><table><thead><tr><th>${esc(t('Laboratorio'))}</th><th>${esc(t('Fase'))}</th><th>${esc(t('Predicción'))}</th><th>${esc(t('Práctica'))}</th></tr></thead><tbody>
    ${MISIONES.map(m => { const Lb = S.labs[m.id]; return `<tr><td><button class="fa-link" type="button" data-lab="${m.id}">${esc(L(m.t))}</button></td><td>${Lb ? Math.min(4, Lb.fase + 1) + '/4' : '—'}</td><td>${Lb && Lb.pre ? (Lb.pre.ok ? '✓' : '✕') : '—'}</td><td>${Lb && Lb.post.length ? Lb.post.filter(x => x.ok).length + '/' + Lb.post.length : '—'}</td></tr>`; }).join('')}</tbody></table></div>`;
  $('progExport').innerHTML = `<h3>${ico('download')} ${esc(t('Tu registro anónimo'))}</h3><p>${esc(t('Si participas en un estudio, puedes descargar tu registro y entregarlo a tu profesorado. Es voluntario: el seudónimo {0} es aleatorio, no lleva la hora exacta y no incluye tus textos salvo que lo marques.', S.pid))}</p>
    <label class="fa-chk"><input type="checkbox" id="expTextos"> ${esc(t('Incluir mis explicaciones escritas (texto libre)'))}</label>
    <div class="actions"><button class="btn btn-primary" type="button" id="btnExport">${esc(t('Descargar mi registro (JSON)'))}</button><button class="btn btn-ghost" type="button" id="btnDicc">${esc(t('Diccionario de datos (CSV)'))}</button><button class="btn btn-ghost" type="button" id="btnBorrar">${ico('trash')}${esc(t('Borrar mis datos'))}</button></div>
    <p class="help">${esc(t('Para publicar resultados con estos datos hacen falta la aprobación del OEP de la UMH, el consentimiento informado y, idealmente, un prerregistro en OSF.'))}</p>`;
  $('btnExport').onclick = () => { const j = registroExport($('expTextos').checked); dl(`umh3648_${S.pid}.json`, JSON.stringify(j, null, 1), 'application/json'); };
  $('btnDicc').onclick = descargaDicc;
  $('btnBorrar').onclick = async () => { if (!confirm(t('¿Borrar todo tu progreso de este navegador? No se puede deshacer.'))) return; S = nuevoS(); await guardaYa(); go(0); toast(t('Datos borrados.')); };
}
function registroExport(conTextos) {
  const r0 = (S.log[0] || {ts: Date.now()}).ts, D = dom(), pp = prePost(S.labs);
  const ev = S.log.map(e => { const o = {t: Math.round((e.ts - r0) / 1000), v: e.v}; ['lab', 'pl', 'tema', 'ok', 'pre', 'ms', 'pistas', 'conf', 'conceptos', 'quitadas', 'nota', 'n'].forEach(k => { if (e[k] !== undefined) o[k] = e[k]; }); return o; });
  if (conTextos) MISIONES.forEach(m => { const x = S.labs[m.id]; if (x && x.expl && x.expl.texto) ev.push({t: null, v: 'explicacion', lab: m.id, texto: x.expl.texto}); });
  const dominio = {}; Object.keys(D).forEach(k => dominio[k] = redondea(D[k].p, 3));
  return {esquema: ESQUEMA, version: 1, app: APP, pid: S.pid, demo: MODO_DEMO || undefined, dia: new Date().toISOString().slice(0, 10), idioma: LANG, eventos: ev, resumen: {pre: pp.pre, post: pp.post, g: pp.g, n_labs: pp.n, dominio}};
}
const descargaDicc = () => dl('umh3648_diccionario.csv', csvDe(['campo', 'tipo', 'descripcion'], DICCIONARIO), 'text/csv;charset=utf-8');

/* ══ PANEL DEL PROFESORADO ══ */
let AGR = null;
function pintaProf() {
  $('profTextos').innerHTML = `<h3>${ico('doc')} ${esc(t('Textos de los laboratorios (labs.json)'))}</h3><p>${esc(t('Todos los textos docentes están en un JSON con los tres idiomas. Descárgalo, corrígelo (sin cambiar las claves ni los huecos {0}, {1}…) y vuelve a cargarlo: la app lo valida y lo guarda en este navegador.'))}</p>
    <div class="actions"><button class="btn btn-primary" type="button" id="btnLabsDl">${ico('download')}${esc(t('Descargar labs.json'))}</button><label class="btn btn-ghost" for="labsUp">${ico('upload')}${esc(t('Cargar un labs.json corregido'))}</label><input type="file" id="labsUp" accept=".json,application/json" hidden><button class="btn btn-ghost" type="button" id="btnLabsReset">${esc(t('Volver a los textos originales'))}</button></div><p class="help" id="labsEst">${esc(LABS_PROPIO ? t('Estás usando textos cargados por el profesorado en este navegador.') : t('Estás usando los textos originales de la app.'))}</p>`;
  $('btnLabsDl').onclick = () => dl('labs.json', JSON.stringify(LABS, null, 1), 'application/json');
  $('labsUp').onchange = async e => { const f = e.target.files[0]; if (!f) return; let j; try { j = JSON.parse(await f.text()); } catch { return ($('labsEst').textContent = t('El fichero no es un JSON válido.')); }
    const err = validaLabs(j); if (err.length) { $('labsEst').innerHTML = esc(t('No se ha cargado: {0} problema(s).', err.length)) + '<br><code>' + esc(err.slice(0, 8).join(' · ')) + '</code>'; return; }
    await kv('readwrite', s => s.put(j, 'labs_custom')); aplicaLabs(j); toast(t('Textos cargados y validados.')); pintaProf(); };
  $('btnLabsReset').onclick = async () => { await kv('readwrite', s => s.delete('labs_custom')); location.reload(); };
  const A = AGR;
  $('profRegistros').innerHTML = `<h3>${ico('chart')} ${esc(t('Registros del alumnado'))}</h3><p>${esc(t('Carga los ficheros JSON que el alumnado te haya entregado voluntariamente. Se analizan aquí mismo; no se envían a ningún sitio.'))}</p>
    <div class="actions"><label class="btn btn-primary" for="regUp">${ico('upload')}${esc(t('Cargar registros (JSON)'))}</label><input type="file" id="regUp" accept=".json,application/json" multiple hidden><button class="btn btn-ghost" type="button" id="btnDicc2">${esc(t('Diccionario de datos (CSV)'))}</button><button class="btn btn-ghost" type="button" id="btnPy">${esc(t('Script de análisis (Python)'))}</button></div>
    ${A ? `<div class="fa-read"><div><small>${esc(t('Registros válidos'))}</small><b>${A.n}</b></div><div><small>${esc(t('Pre medio'))}</small><b>${A.pre ?? '—'} %</b></div><div><small>${esc(t('Post medio'))}</small><b>${A.post ?? '—'} %</b></div><div><small>${esc(t('Ganancia media (n)'))}</small><b>${A.g ?? '—'} (${A.nG})</b></div></div>${A.descartados ? `<p class="aviso">${esc(t('{0} fichero(s) descartados por no tener el formato del registro.', A.descartados))}</p>` : ''}
      <h4>${esc(t('Propuestas de mejora (las decide el profesorado)'))}</h4><ul>${A.propuestas.map(p => `<li>${esc(t({dificil: 'Revisar «{0}»: solo acierta el {1} %; puede ser confuso o necesitar más práctica.', facil: '«{0}» lo acierta el {1} %: quizá conviene subir la dificultad.', discrimina: '«{0}» discrimina poco (r = {1}): revisa si mide lo mismo que el resto.', tema: 'El tema {0} tiene un dominio medio del {1} %: refuérzalo en clase.'}[p.tipo], p.k, p.tipo === 'discrimina' ? fmtN(p.v) : pct(p.v)))}</li>`).join('') || `<li>${esc(t('Sin propuestas con los datos actuales (hacen falta al menos 3–5 estudiantes por reto).'))}</li>`}</ul>
      <div class="fa-tw"><table><thead><tr><th>${esc(t('Reto'))}</th><th>n</th><th>${esc(t('Intentos'))}</th><th>${esc(t('Dificultad (p)'))}</th><th>${esc(t('Discriminación (r)'))}</th></tr></thead><tbody>${Object.entries(A.items).map(([k, x]) => `<tr><td>${esc(k)}</td><td>${x.n}</td><td>${x.intentos}</td><td>${x.p ?? '—'}</td><td>${x.disc ?? '—'}</td></tr>`).join('')}</tbody></table></div>
      <div class="actions"><button class="btn btn-ghost" type="button" id="btnAgrCsv">${esc(t('Descargar la tabla (CSV)'))}</button></div>` : ''}
    <p class="help">${esc(t('La app produce el conjunto de datos y el análisis descriptivo; no produce por sí sola evidencia publicable. Para publicar: aprobación del OEP de la UMH, consentimiento informado, RGPD y, idealmente, un diseño prerregistrado en OSF con grupo de comparación.'))}</p>`;
  $('regUp').onchange = async e => { const out = []; for (const f of e.target.files) { try { out.push(JSON.parse(await f.text())); } catch { out.push(null); } } AGR = agrega(out); pintaProf(); };
  $('btnDicc2').onclick = descargaDicc;
  $('btnPy').onclick = () => dl('umh3648_analisis.py', SCRIPT_PY, 'text/x-python');
  if ($('btnAgrCsv')) $('btnAgrCsv').onclick = () => dl('umh3648_retos.csv', csvDe(['reto', 'n', 'intentos', 'p', 'r'], Object.entries(AGR.items).map(([k, x]) => [k, x.n, x.intentos, x.p, x.disc])), 'text/csv;charset=utf-8');
}
$('btnProf').onclick = () => go(HPROF);
const SCRIPT_PY = `#!/usr/bin/env python3
"""umh3648: análisis descriptivo de los registros anónimos (solo biblioteca estándar).
Uso:  python3 umh3648_analisis.py carpeta_con_los_json  [salida.csv]
Calcula, por estudiante, el acierto en predicciones (pre) y práctica (post) y la ganancia de Hake;
por reto, la dificultad (p) y la discriminación (correlación ítem-resto). Es descriptivo: para publicar
hacen falta aprobación ética (OEP de la UMH), consentimiento informado y, idealmente, prerregistro (OSF)."""
import json, sys, pathlib, csv, statistics as st
def pearson(x, y):
    if len(x) < 3: return None
    mx, my = st.mean(x), st.mean(y); sxy = sum((a-mx)*(b-my) for a, b in zip(x, y)); sx = sum((a-mx)**2 for a in x); sy = sum((b-my)**2 for b in y)
    return round(sxy/(sx*sy)**0.5, 2) if sx and sy else None
regs = []
for f in sorted(pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else '.').glob('*.json')):
    try:
        j = json.loads(f.read_text(encoding='utf-8'))
        if j.get('esquema') == 'umh3648-registro' and not j.get('demo'): regs.append(j)
    except Exception as e: print('descartado', f.name, e)
print('registros válidos:', len(regs))
res = [r.get('resumen', {}) for r in regs]
for k in ('pre', 'post', 'g'):
    v = [x[k] for x in res if isinstance(x.get(k), (int, float))]
    if v: print(f'{k}: media {st.mean(v):.2f}  DE {st.pstdev(v):.2f}  n {len(v)}')
est = []
for r in regs:
    m = {}
    for e in r['eventos']:
        if e.get('v') == 'respuesta': m.setdefault(e['lab'] + '.' + e['pl'], []).append(1 if e.get('ok') else 0)
    est.append(m)
claves = sorted({k for m in est for k in m}); filas = []
for k in claves:
    con = [m for m in est if k in m]; it = [st.mean(m[k]) for m in con]
    resto = [st.mean([v for kk, vv in m.items() if kk != k for v in vv]) if len(m) > 1 else None for m in con]
    par = [(a, b) for a, b in zip(it, resto) if b is not None]
    filas.append([k, len(con), round(st.mean(it), 2), pearson([a for a, _ in par], [b for _, b in par])])
out = sys.argv[2] if len(sys.argv) > 2 else 'umh3648_retos.csv'
with open(out, 'w', newline='', encoding='utf-8') as fh:
    w = csv.writer(fh, delimiter=';'); w.writerow(['reto', 'n', 'p', 'r']); w.writerows(filas)
print('tabla por reto en', out)
`;

/* ══ EJEMPLO (sin clave): un estudiante ficticio con progreso, para ver la ruta y el progreso en marcha ══ */
function estadoDemo() {
  const D = nuevoS(); D.pid = 'demo'; const ahora = Date.now(), dia = 864e5; let ts = ahora - 6 * dia;
  const plan = {radiacion: [false, true, true, false, true, true], torax: [true, true, false, true], abdomen: [true, true, true, true, false], neuro: [false, false, true]};
  Object.entries(plan).forEach(([id, rs]) => {
    const pre = nuevoReto(id, 'pre', hashStr('demo|' + id)), Lb = D.labs[id] = {fase: 3, pre: {resp: null, ok: rs[0], conf: 2, ts}, preResp: null, preConf: 2, exp: 4, expl: {texto: '…', conceptos: []}, cur: null, post: [], sim: {}, ultimaPl: null};
    D.hist.push({tema: pre.tema, ok: rs[0], G: adivina(pre), ts}); D.log.push({ts, v: 'respuesta', lab: id, pl: 'pre', tema: pre.tema, ok: rs[0], pre: true});
    rs.slice(1).forEach((ok, i) => { ts += 3 * 3600e3; const pl = PLANTILLAS[id][i % PLANTILLAS[id].length], r = nuevoReto(id, pl, hashStr('demo|' + id + i)); D.hist.push({tema: r.tema, ok, G: adivina(r), ts}); Lb.post.push({pl, ok, ts}); D.cajas[id + '.' + pl] = {caja: cajaNueva(D.cajas[id + '.' + pl]?.caja, ok), ts}; D.log.push({ts, v: 'respuesta', lab: id, pl, tema: r.tema, ok, pre: false}); });
  });
  D.labs.vascular = {fase: 1, pre: {resp: 0, ok: true, conf: 3, ts}, preResp: 0, preConf: 3, exp: 0, expl: null, cur: null, post: [], sim: {}, ultimaPl: null};
  return D;
}
async function entraDemo() { if (!MODO_DEMO) await guardaYa(); MODO_DEMO = true; S = estadoDemo(); $('demoBar').hidden = false; go(1); toast(t('Ejemplo de demostración, sin usar la IA')); }
async function saleDemo() { MODO_DEMO = false; S = {...nuevoS(), ...((await cargaEstado('main')) || {})}; $('demoBar').hidden = true; go(0); }
$('btnEjemplo').onclick = entraDemo; $('btnSalirDemo').onclick = saleDemo;

/* ══ textos del profesorado guardados en este navegador ══ */
let LABS_PROPIO = false;
function aplicaLabs(j) { Object.keys(LABS).forEach(k => { LABS[k] = j[k]; }); LABS_PROPIO = true; }
function pintaRefs() { $('refs').innerHTML = REFS.map(r => `<li>${esc(r.txt)}${r.doi ? ` <a href="https://doi.org/${esc(r.doi)}" target="_blank" rel="noopener">doi:${esc(r.doi)}</a>` : ''}</li>`).join(''); }

/* barra inferior: en los laboratorios, «siguiente» vuelve a la ruta */
$('navNext').onclick = () => { if (step === HPROF) return go(0); if (esHub(step)) return go(1); go(step === STEPS.length - 1 ? 0 : step + 1); };

/* ── arranque ── */
(async () => {
  try { const j = await kv('readonly', s => s.get('labs_custom')); if (j && !validaLabs(j).length) aplicaLabs(j); } catch {}
  const p = await cargaEstado('main'); if (p && p.v === 1) S = {...nuevoS(), ...p};
  iniciaUI(); pintaRefs(); window.addEventListener('langchange', pintaRefs);
  const q = new URLSearchParams(location.search).get('lab'); const i = MISIONES.findIndex(m => m.id === q);
  go(i >= 0 ? H0 + i : q === 'examen' ? HEX : 0);
})();
