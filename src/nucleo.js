/* ══ Núcleo de umh3648: lógica pura, sin DOM. Se prueba en Node (tests/nucleo_test.cjs).
   Todo lo que la app afirma con números sale de aquí, no de la IA. Los casos son ficticios y los modelos, simplificaciones docentes. ══ */

/* PRNG reproducible (mulberry32): misma semilla → mismos datos, mismos ensayos, mismos retos */
function prng(seed) {
  let a = seed >>> 0;
  return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let x = Math.imul(a ^ a >>> 15, 1 | a); x = x + Math.imul(x ^ x >>> 7, 61 | x) ^ x; return ((x ^ x >>> 14) >>> 0) / 4294967296; };
}
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const redondea = (x, d = 2) => { const f = 10 ** d; return Math.round(x * f) / f; };

/* ── 2. Descriptiva (cuantiles como el tipo 7 de R) ── */
const suma = a => a.reduce((x, y) => x + y, 0);
const media = a => a.length ? suma(a) / a.length : NaN;
function cuantil(a, p) { const b = a.slice().sort((x, y) => x - y), h = (b.length - 1) * p, i = Math.floor(h); return b[i] + (h - i) * ((i + 1 < b.length ? b[i + 1] : b[i]) - b[i]); }

/* ══ DOMINIO DE LA ASIGNATURA ══ */

/* ── 3. Radiación (Mettler et al., 2008; UNSCEAR, 2008), embarazo (ACOG, 2017) y contraste yodado (ESUR, van der Molen et al., 2018) ── */
const dosisTotal = (msv, n) => msv * n;
const diasFondo = (msv, fondo = 2.4) => msv / fondo * 365;
const equivRx = (msv, rx = 0.1) => msv / rx;
const fetoBajoUmbral = (mGy, umbral = 50) => mGy < umbral;
const corteFG = via => via === 'ia' ? 45 : 30;                 // riesgo aumentado de LRA poscontraste por debajo del corte
const riesgoContraste = (fg, via) => fg < corteFG(via);

/* ── 4. Tromboembolia pulmonar: Wells (2000), PERC (Kline et al., 2004) y dímero D ajustado a la edad (Righini et al., 2014) ── */
const sumaPuntos = (tabla, marcados) => redondea(marcados.reduce((s, k) => s + (tabla[k] ? tabla[k].p : 0), 0), 1);
const wellsProbable = w => w > 4;
const corteDimero = edad => edad > 50 ? edad * 10 : 500;      // μg/L FEU
function percNegativo(edad, sat, marcados) { return edad < 50 && sat >= 95 && !marcados.length; }
/* algoritmo docente: Wells > 4 → angio-TC; Wells < 2 con PERC negativo → nada; si no, dímero D con el corte de la edad */
function decisionTEP(w, percNeg, edad, dd) {
  if (wellsProbable(w)) return 'angio';
  if (w < 2 && percNeg) return 'nada';
  if (dd === null || dd === undefined) return 'dimero';
  return dd < corteDimero(edad) ? 'descartado' : 'angio';
}

/* ── 5. Apendicitis: escala de Alvarado (1986) ── */
const catAlvarado = s => s <= 4 ? 'baja' : s <= 6 ? 'dudosa' : s <= 8 ? 'probable' : 'muy';

/* ── 6. Traumatismo craneal leve: regla canadiense de la TC craneal (Stiell et al., 2001) ── */
function reglaCanadiense(items, marcados, exclusiones = []) {
  if (exclusiones.length) return 'noAplica';
  if (marcados.some(k => items[k] && items[k].g === 'alto')) return 'alto';
  if (marcados.some(k => items[k] && items[k].g === 'medio')) return 'medio';
  return 'no';
}

/* ── 7. Reglas de Ottawa para tobillo y pie (Stiell et al., 1993) y NEXUS (Hoffman et al., 2000) ── */
function ottawa(m) {                                         // m = conjunto de hallazgos marcados
  const h = k => m.includes(k);
  const tob = h('maleolar') && (h('lat') || h('med') || h('carga')), pie = h('mediopie') && (h('base5') || h('navicular') || h('carga'));
  return tob && pie ? 'ambas' : tob ? 'tobillo' : pie ? 'pie' : 'nada';
}
const nexusImagen = marcados => marcados.length > 0;

/* ── 8. Síndrome aórtico agudo: ADD-RS (Rogers et al., 2011), ADvISED (Nazerian et al., 2018) y teorema de Bayes (Fagan, 1975) ── */
const addrs = (grupos, marcados) => Object.keys(grupos).filter(g => Object.keys(grupos[g].items).some(k => marcados.includes(k))).length;
const advised = (score, dd) => score <= 1 && dd < 500 ? 'descartado' : 'angio';
const cpPos = (se, sp) => sp >= 1 ? Infinity : se / (1 - sp);
const cpNeg = (se, sp) => (1 - se) / sp;
function postProb(pre, se, sp, positivo) {                    // probabilidades en tanto por uno
  if (pre <= 0) return 0; if (pre >= 1) return 1;
  const lr = positivo ? cpPos(se, sp) : cpNeg(se, sp); if (!isFinite(lr)) return 1;
  const o = pre / (1 - pre) * lr; return o / (1 + o);
}

/* ── 10. Examen con las reglas de la guía: +1 acierto, −penal fallo, 0 en blanco; nota sobre 10 (mínimo 0) ── */
function notaExamen(oks, penal = 0.25) {                  // oks: true, false o null (en blanco)
  const bien = oks.filter(x => x === true).length, mal = oks.filter(x => x === false).length, puntos = bien - penal * mal;
  return {bien, mal, blanco: oks.length - bien - mal, puntos, nota: oks.length ? Math.max(0, puntos / oks.length * 10) : 0};
}

/* ── 11. Puntuación de los retos ──
   V/F: +1 acierto, −1 error, 0 sin responder. Opción múltiple con n opciones: +1, −1/(n−1), 0 (como los exámenes de opción múltiple con penalización).
   Emparejar: +1 / 0. «num» (respuesta numérica con tolerancia): +1 / 0. «pos»: +1 / 0. */
const nOpc = item => Array.isArray(item.opc) ? item.opc.length : item.opc && item.opc.es ? item.opc.es.length : 0;
function numOk(item, resp) {
  const v = typeof resp === 'number' ? resp : parseFloat(String(resp).replace(',', '.'));
  if (!isFinite(v)) return false;
  const tol = item.tolAbs !== undefined ? item.tolAbs : Math.abs(item.ok) * (item.tolRel !== undefined ? item.tolRel : 0.05);
  return Math.abs(v - item.ok) <= tol + 1e-9;
}
function puntuaItem(item, resp) {
  if (resp === null || resp === undefined || resp === '') return 0;
  if (item.tipo === 'vf') return resp === item.ok ? 1 : -1;
  if (item.tipo === 'om') return resp === item.ok ? 1 : -1 / (nOpc(item) - 1);
  if (item.tipo === 'emp') { const tot = item.pares.length, bien = item.pares.filter((p, i) => resp[i] === i).length; return bien === tot ? 1 : 0; }
  if (item.tipo === 'comp' || item.tipo === 'pos') return resp === item.ok ? 1 : 0;
  if (item.tipo === 'num') return numOk(item, resp) ? 1 : 0;
  return 0;
}
const esCorrecta = (item, resp) => puntuaItem(item, resp) === 1;

/* ── 12. Modelo de dominio por tema: BKT simplificado con olvido ──
   p = probabilidad de dominio. Acierto/fallo actualizan con deslizamiento (S) y adivinanza (G) del tipo de ítem; luego aprendizaje (T).
   Olvido: con el paso de los días p decae hacia el valor inicial (semivida de 14 días). */
const BKT = {p0: 0.2, T: 0.15, S: 0.1, semivida: 14};
const adivina = item => item.tipo === 'vf' ? 0.5 : item.tipo === 'om' ? 1 / nOpc(item) : item.tipo === 'pos' ? 1 / 8 : item.tipo === 'num' ? 0.02 : 0.1;
function bkt(p, ok, G) {
  const S = BKT.S, post = ok ? p * (1 - S) / (p * (1 - S) + (1 - p) * G) : p * S / (p * S + (1 - p) * (1 - G));
  return clamp(post + (1 - post) * BKT.T, 0.01, 0.99);
}
function conOlvido(p, dias) { if (!(dias > 0)) return p; const f = 0.5 ** (dias / BKT.semivida); return BKT.p0 + (p - BKT.p0) * f; }
/* dominio actual de cada tema a partir del historial de respuestas [{tema, ok, G, ts}] (ordenado por ts) */
function dominios(hist, temas, ahora = Date.now()) {
  const d = {}; temas.forEach(t => d[t] = {p: BKT.p0, n: 0, ultimo: 0});
  for (const h of hist) { const x = d[h.tema]; if (!x) continue; if (x.ultimo) x.p = conOlvido(x.p, (h.ts - x.ultimo) / 864e5); x.p = bkt(x.p, h.ok, h.G); x.n++; x.ultimo = h.ts; }
  for (const k in d) if (d[k].ultimo) d[k].p = conOlvido(d[k].p, (ahora - d[k].ultimo) / 864e5);
  return d;
}
/* siguiente misión: la del tema con menos dominio entre las no completadas; si todas están hechas, la de dominio más bajo (repaso espaciado).
   Devuelve el motivo para enseñárselo al estudiante. */
function siguienteMision(misiones, dom, hechas) {
  const pend = misiones.filter(m => !hechas.includes(m.id)), base = pend.length ? pend : misiones;
  const conP = base.map(m => ({m, p: Math.min(...m.temas.map(t => dom[t] ? dom[t].p : BKT.p0))})).sort((a, b) => a.p - b.p || misiones.indexOf(a.m) - misiones.indexOf(b.m));
  if (!conP.length) return null;
  return {id: conP[0].m.id, p: conP[0].p, motivo: pend.length ? 'pendiente_menor_dominio' : 'repaso_menor_dominio'};
}
/* reparto Leitner para el entrenador: caja 1..5, intervalos en días */
const LEITNER = [0, 1, 2, 4, 8, 16];
function cajaNueva(caja, ok) { return ok ? Math.min(5, (caja || 1) + 1) : 1; }
function tocaRepasar(c, ahora = Date.now()) { return !c || (ahora - c.ts) / 864e5 >= LEITNER[c.caja]; }

/* ── 13. Tutor: filtro de chivatazos. Se eliminan las frases que contengan la respuesta (término o cifra) ── */
const _n = s => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
function filtraChivatazo(texto, prohibidos = [], numeros = []) {
  const frases = String(texto || '').split(/(?<=[.!?¿¡\n])\s+/);
  let quitadas = 0;
  const ok = frases.filter(f => {
    const nf = _n(f);
    const malT = prohibidos.some(p => p && _n(p).length > 2 && nf.includes(_n(p)));
    const malN = numeros.some(x => { const v = Number(x); if (!isFinite(v) || v === 0) return false; return (f.match(/\d+(?:[.,]\d+)?/g) || []).some(m => Math.abs(parseFloat(m.replace(',', '.')) - v) / Math.abs(v) < 0.02); });
    const malO = /\b(opci[oó]n|option|op[cç][aã]o)\s*[a-e1-5]\b|\b(la|the|a)\s+respuesta\s+(correcta\s+)?es\b|\bthe\s+(correct\s+)?answer\s+is\b|\ba\s+resposta\s+(correta\s+)?[eé]\b/i.test(f);
    if (malT || malN || malO) { quitadas++; return false; } return true;
  });
  return {texto: ok.join(' ').trim(), quitadas};
}

/* ── 14. Ganancia de aprendizaje normalizada (Hake): g = (post − pre) / (máx − pre) ── */
function gananciaNorm(pre, post, max) { if (max - pre <= 0) return null; return redondea((post - pre) / (max - pre), 2); }

if (typeof module !== 'undefined') module.exports = {prng, clamp, redondea, suma, media, cuantil, dosisTotal, diasFondo, equivRx, fetoBajoUmbral, corteFG, riesgoContraste, sumaPuntos, wellsProbable, corteDimero, percNegativo, decisionTEP, catAlvarado, reglaCanadiense, ottawa, nexusImagen, addrs, advised, cpPos, cpNeg, postProb, notaExamen, nOpc, numOk, puntuaItem, esCorrecta, BKT, adivina, bkt, conOlvido, dominios, siguienteMision, LEITNER, cajaNueva, tocaRepasar, filtraChivatazo, gananciaNorm};
