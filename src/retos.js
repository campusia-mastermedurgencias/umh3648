/* ══ Retos de los 6 laboratorios de umh3648: se GENERAN y se CORRIGEN por código (lógica pura, sin DOM; se prueba en Node: tests/retos_test.cjs).
   Un reto guarda DATOS, no frases: el enunciado es una referencia a LABS[lab].retos[plantilla] y sus huecos ({0}, {1}…) son números,
   textos {es,en,pt} o plantillas anidadas {t, a}. La interfaz lo traduce al pintar, en el idioma del momento.
   Misma semilla → mismo reto (el profesorado puede reproducir cualquier variante). ══ */

/* semilla a partir de un texto (FNV-1a de 32 bits) */
function hashStr(s) { let h = 0x811c9dc5; for (const c of String(s)) { h ^= c.codePointAt(0); h = Math.imul(h, 0x01000193) >>> 0; } return h >>> 0; }
const elige = (r, a) => a[Math.floor(r() * a.length)];
function mezcla(a, r) { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; }
/* opción múltiple: la correcta y los distractores, mezclados; devuelve {opc, ok} */
function om(r, buena, malas) { const o = mezcla([buena, ...malas], r); return {opc: o, ok: o.indexOf(buena)}; }
const entre = (r, a, b, paso = 1) => a + Math.floor(r() * (Math.floor((b - a) / paso) + 1)) * paso;

/* formato de números dentro de los retos: cadenas ya con la coma o el punto de cada idioma, para que la interfaz no redondee */
const fx = (x, d = 1) => { const s = Number(x).toFixed(d); return {es: s.replace('.', ','), en: s, pt: s.replace('.', ',')}; };
const nfr = (x, d = 1) => Math.abs(x - Math.round(x)) < 1e-9 ? Math.round(x) : fx(x, d);
const num2 = x => { const s = String(+Number(x).toPrecision(6)); return {es: s.replace('.', ','), en: s, pt: s.replace('.', ',')}; };

/* plantillas de post-test de cada laboratorio (la «pre» es el reto de predicción, siempre el primero) */
const PLANTILLAS = {radiacion: ['msv', 'dias', 'mayor', 'contraste', 'afirma'], torax: ['wells', 'corte', 'decision', 'afirma'], abdomen: ['alvarado', 'cat', 'prueba', 'afirma'],
  neuro: ['riesgo', 'criterio', 'afirma'], musculo: ['ottawa', 'nexus', 'afirma'], vascular: ['addrs', 'advised', 'postest', 'postOM', 'afirma']};
/* tema del programa que trabaja cada plantilla */
const _T = (lab, tema) => Object.fromEntries(['pre', ...PLANTILLAS[lab]].map(p => [p, tema]));
const TEMA_PL = {radiacion: _T('radiacion', 'G1'), torax: _T('torax', 'T1'), abdomen: _T('abdomen', 'A1'), neuro: _T('neuro', 'N1'), musculo: _T('musculo', 'M1'), vascular: _T('vascular', 'V1')};

const tpl = (t, ...a) => ({t, a});                        // plantilla anidada: se rellena al pintar
const VF = v => v ? LABS.meta.vf.v : LABS.meta.vf.f;
const lista = (txts, vacio) => txts.length ? {j: txts} : vacio;  // lista de textos {es,en,pt} unida con «; » al pintar
/* reto de clasificación a partir de un banco [{k, txt, …}] y un diccionario de categorías; n = número de opciones */
function deBanco(r, banco, cats, n = 4, por = null) {
  const x = elige(r, banco), otras = mezcla(Object.keys(cats).filter(k => k !== x.k), r).slice(0, n - 1);
  return {tipo: 'om', ...om(r, cats[x.k], otras.map(k => cats[k])), a: [x.txt], solA: [x.txt, cats[x.k], por ? x[por] : ''], clave: [cats[x.k]], data: {i: banco.indexOf(x), k: x.k}};
}
const deAfirma = (r, lista) => { const x = elige(r, lista); return {tipo: 'vf', ok: x.v, a: [x.txt], solA: [x.txt, VF(x.v), x.por], clave: [], data: {i: lista.indexOf(x)}}; };
const dePre = (r, ops) => ({tipo: 'om', ...om(r, ops[0], ops.slice(1)), solA: [ops[0]], clave: [ops[0]]});
const deCats = (r, cats, k) => ({tipo: 'om', ...om(r, cats[k], Object.keys(cats).filter(x => x !== k).map(x => cats[x]).slice(0, 3)), solA: [cats[k]], clave: [cats[k]]});
/* subconjunto al azar de las claves de un diccionario, cada una con probabilidad p */
const algunos = (r, keys, p) => keys.filter(() => r() < p);
const pct1 = x => redondea(x * 100, 1);

/* caso de tromboembolia coherente con el tipo pedido (nada, descartado, angio por Wells o angio por dímero); en «nada» solo puede haber cáncer,
   porque el resto de criterios de Wells (taquicardia, TVP, antecedentes, cirugía, hemoptisis) harían positivo el PERC */
function casoTEP(r) {
  const W = LABS.torax.wells, K = Object.keys(W), tipo = elige(r, ['nada', 'descartado', 'angioW', 'angioD']);
  let m, edad, dd = null;
  for (let i = 0; i < 200; i++) {
    m = tipo === 'nada' ? algunos(r, ['cancer'], 0.5) : algunos(r, K, tipo === 'angioW' ? 0.45 : 0.18); const w = sumaPuntos(W, m);
    if (tipo === 'nada' && (w >= 2)) continue; if (tipo === 'angioW' && !wellsProbable(w)) continue; if ((tipo === 'descartado' || tipo === 'angioD') && (w > 4 || w < 2)) continue;
    break;
  }
  if (tipo === 'nada') edad = entre(r, 20, 48);
  else { edad = entre(r, 30, 90); const c = corteDimero(edad); dd = tipo === 'descartado' ? entre(r, Math.round(c * 0.4 / 10), Math.round(c * 0.95 / 10)) * 10 : entre(r, Math.round(c * 1.05 / 10), Math.round(c * 2.5 / 10)) * 10; }
  const w = sumaPuntos(W, m), k = decisionTEP(w, tipo === 'nada', edad, dd), crit = lista(m.map(x => W[x].t), LABS.torax.sinWells);
  return {k, w, edad, dd, m, txt: tipo === 'nada' ? tpl(LABS.torax.casoPerc, edad, crit) : tpl(LABS.torax.casoDd, edad, crit, dd)};
}

/* generadores: cada uno recibe el PRNG de su semilla y devuelve el reto como datos. Las reglas salen de src/nucleo.js.
   «clave» y «numeros» son lo que el tutor no puede decir. */
const GEN = {
  radiacion: {
    pre: r => dePre(r, LABS.radiacion.preOps),
    msv: r => { const P = LABS.radiacion.pruebas, ks = Object.keys(P).filter(k => P[k].msv > 0), k = elige(r, ks), n = entre(r, 2, 4), v = redondea(dosisTotal(P[k].msv, n), 2);
      return {tipo: 'num', ok: v, tolAbs: redondea(Math.max(0.01, v * 0.02), 3), unidad: 'mSv', a: [n, P[k].t], solA: [n, num2(P[k].msv), num2(v)], numeros: [v], data: {k, n}}; },
    dias: r => { const P = LABS.radiacion.pruebas, ks = Object.keys(P).filter(k => P[k].msv >= 0.7), k = elige(r, ks), v = Math.round(diasFondo(P[k].msv, LABS.radiacion.fondo));
      return {tipo: 'num', ok: v, tolAbs: Math.max(1, Math.round(v * 0.02)), unidad: '', a: [P[k].t, num2(P[k].msv)], solA: [num2(P[k].msv), v], numeros: [v], data: {k}}; },
    mayor: r => { const P = LABS.radiacion.pruebas, porDosis = {}; Object.keys(P).forEach(k => { const d = P[k].msv; if (!(d in porDosis)) porDosis[d] = k; });
      const ks = mezcla(Object.values(porDosis), r).slice(0, 4), top = ks.reduce((a, b) => P[b].msv > P[a].msv ? b : a);
      return {tipo: 'om', ...om(r, P[top].t, ks.filter(k => k !== top).map(k => P[k].t)), solA: [P[top].t, num2(P[top].msv)], clave: [P[top].t], data: {ks, top}}; },
    contraste: r => { const via = elige(r, ['iv', 'ia']), c = corteFG(via), fg = entre(r, 3, 18) * 5, ok = riesgoContraste(fg, via);
      return {tipo: 'vf', ok, a: [fg, LABS.radiacion.vias[via]], solA: [VF(ok), c], clave: [], numeros: [], data: {fg, via}}; },
    afirma: r => deAfirma(r, LABS.radiacion.afirma)
  },
  torax: {
    pre: r => dePre(r, LABS.torax.preOps),
    wells: r => { const W = LABS.torax.wells; let m = []; while (!m.length) m = algunos(r, Object.keys(W), 0.35); const v = sumaPuntos(W, m);
      return {tipo: 'num', ok: v, tolAbs: 0, unidad: '', a: [lista(m.map(k => W[k].t))], solA: [num2(v)], numeros: [v], data: {m}}; },
    corte: r => { const e = entre(r, 51, 95), v = corteDimero(e); return {tipo: 'num', ok: v, tolAbs: 0, unidad: 'μg/L', a: [e], solA: [e, v], numeros: [v], data: {e}}; },
    decision: r => { const c = casoTEP(r), D = LABS.torax.decisiones;
      return {tipo: 'om', ...om(r, D[c.k], Object.keys(D).filter(x => x !== c.k).map(x => D[x])), a: [c.txt], solA: [D[c.k]], clave: [D[c.k]], numeros: c.dd ? [corteDimero(c.edad)] : [], data: {k: c.k, w: c.w, edad: c.edad, dd: c.dd}}; },
    afirma: r => deAfirma(r, LABS.torax.afirma)
  },
  abdomen: {
    pre: r => dePre(r, LABS.abdomen.preOps),
    alvarado: r => { const A = LABS.abdomen.alvarado; let m = []; while (m.length < 2) m = algunos(r, Object.keys(A), 0.5); const v = sumaPuntos(A, m);
      return {tipo: 'num', ok: v, tolAbs: 0, unidad: '', a: [lista(m.map(k => A[k].t))], solA: [v], numeros: [v], data: {m}}; },
    cat: r => { const v = entre(r, 1, 10), k = catAlvarado(v); return {...deCats(r, LABS.abdomen.categorias, k), a: [v], data: {v, k}}; },
    prueba: r => deBanco(r, LABS.abdomen.pruebaCasos, LABS.abdomen.pruebas),
    afirma: r => deAfirma(r, LABS.abdomen.afirma)
  },
  neuro: {
    pre: r => dePre(r, LABS.neuro.preOps),
    riesgo: r => { const N = LABS.neuro, k = elige(r, ['alto', 'medio', 'no', 'noAplica']), ks = Object.keys(N.items), alto = ks.filter(x => N.items[x].g === 'alto'), medio = ks.filter(x => N.items[x].g === 'medio');
      let m = [], ex = [];
      if (k === 'alto') { m = [elige(r, alto), ...algunos(r, ks, 0.2)]; }
      else if (k === 'medio') { m = [elige(r, medio), ...algunos(r, medio, 0.4)]; }
      else if (k === 'noAplica') { ex = [elige(r, Object.keys(N.exclusiones))]; m = algunos(r, ks, 0.2); }
      m = [...new Set(m)]; const res = reglaCanadiense(N.items, m, ex), txts = [...ex.map(x => N.exclusiones[x]), ...m.map(x => N.items[x].t)];
      return {tipo: 'om', ...om(r, N.resultados[res], Object.keys(N.resultados).filter(x => x !== res).map(x => N.resultados[x])), a: [tpl(N.caso, lista(txts, N.sinHallazgos))], solA: [N.resultados[res]], clave: [N.resultados[res]], data: {m, ex, res}}; },
    criterio: r => { const N = LABS.neuro, k = elige(r, Object.keys(N.items)), ok = N.items[k].g === 'alto';
      return {tipo: 'vf', ok, a: [N.items[k].t], solA: [VF(ok)], clave: [], data: {k}}; },
    afirma: r => deAfirma(r, LABS.neuro.afirma)
  },
  musculo: {
    pre: r => dePre(r, LABS.musculo.preOps),
    ottawa: r => { const O = LABS.musculo.ottawa, k = elige(r, ['nada', 'tobillo', 'pie', 'ambas']); let m;
      for (let i = 0; i < 300; i++) {
        m = []; const zm = k === 'tobillo' || k === 'ambas' || (k === 'nada' && r() < 0.7), zp = k === 'pie' || k === 'ambas' || (k === 'nada' && !zm) || (k !== 'nada' && r() < 0.3);
        if (zm) { m.push('maleolar'); m.push(...algunos(r, ['lat', 'med'], 0.45)); } if (zp) { m.push('mediopie'); m.push(...algunos(r, ['base5', 'navicular'], 0.45)); }
        if (r() < 0.2) m.push('carga'); if (ottawa(m) === k) break;
      }
      const res = ottawa(m), R = LABS.musculo.resOttawa;
      return {tipo: 'om', ...om(r, R[res], Object.keys(R).filter(x => x !== res).map(x => R[x])), a: [tpl(LABS.musculo.casoOttawa, lista(m.map(x => O[x]), LABS.musculo.sinHallazgos))], solA: [R[res]], clave: [R[res]], data: {m, res}}; },
    nexus: r => { const X = LABS.musculo.nexus, m = r() < 0.4 ? [] : algunos(r, Object.keys(X), 0.3), ok = nexusImagen(m);
      return {tipo: 'vf', ok, a: [tpl(LABS.musculo.casoNexus, lista(m.map(x => X[x]), LABS.musculo.sinHallazgos))], solA: [VF(ok)], clave: [], data: {m}}; },
    afirma: r => deAfirma(r, LABS.musculo.afirma)
  },
  vascular: {
    pre: r => dePre(r, LABS.vascular.preOps),
    addrs: r => { const G = LABS.vascular.grupos, todos = Object.keys(G).flatMap(g => Object.keys(G[g].items)), txt = k => { const g = Object.keys(G).find(x => k in G[x].items); return G[g].items[k]; };
      const m = algunos(r, todos, 0.25), v = addrs(G, m);
      return {tipo: 'num', ok: v, tolAbs: 0, unidad: '', a: [tpl(LABS.vascular.casoAdd, lista(m.map(txt), LABS.vascular.sinHallazgos))], solA: [v], numeros: [v], data: {m}}; },
    advised: r => { const sc = entre(r, 0, 3), dd = entre(r, 10, 120) * 10, ok = advised(sc, dd) === 'descartado';
      return {tipo: 'vf', ok, a: [tpl(LABS.vascular.advTxt, sc, dd)], solA: [VF(ok)], clave: [], data: {sc, dd}}; },
    postest: r => { const pre = entre(r, 2, 40), se = entre(r, 70, 99), sp = entre(r, 60, 99), pos = r() < 0.6, lr = pos ? cpPos(se / 100, sp / 100) : cpNeg(se / 100, sp / 100), v = pct1(postProb(pre / 100, se / 100, sp / 100, pos)), R = LABS.vascular.resultado;
      return {tipo: 'num', ok: v, tolAbs: 0.5, unidad: '%', a: [tpl(LABS.vascular.bayesTxt, pre, se, sp, pos ? R.pos : R.neg)], solA: [num2(redondea(lr, 2)), num2(v)], numeros: [v], data: {pre, se, sp, pos}}; },
    postOM: r => { let pre, se, sp, ops;
      for (let i = 0; i < 100; i++) { pre = entre(r, 3, 35); se = entre(r, 75, 98); sp = entre(r, 65, 97); const ok = Math.round(pct1(postProb(pre / 100, se / 100, sp / 100, true))), neg = redondea(pct1(postProb(pre / 100, se / 100, sp / 100, false)), 1);
        ops = [ok, se, pre, neg]; if (new Set(ops.map(x => Math.round(x))).size === 4) break; }
      const U = {es: '{0} %', en: '{0} %', pt: '{0} %'}, f = x => tpl(U, num2(x)), R = LABS.vascular.resultado;
      return {tipo: 'om', ...om(r, f(ops[0]), ops.slice(1).map(f)), a: [tpl(LABS.vascular.bayesTxt, pre, se, sp, R.pos)], solA: [ops[0]], clave: [], numeros: [ops[0]], data: {pre, se, sp}}; },
    afirma: r => deAfirma(r, LABS.vascular.afirma)
  }
};

/* ── Simulacro con el formato de la guía: n preguntas de 4 opciones, todas distintas y repartidas entre los temas ── */
const PL_EXAMEN = () => Object.keys(PLANTILLAS).flatMap(l => PLANTILLAS[l].map(p => [l, p])).filter(([l, p]) => { const g = nuevoReto(l, p, 1); return g.tipo === 'om' && g.opc.length === 4; });
function generaExamen(seed, n = 40) {
  const r = prng(seed), pls = PL_EXAMEN(), labs = [...new Set(pls.map(x => x[0]))], vistos = new Set(), out = []; let i = 0, fallos = 0;
  while (out.length < n && fallos < 4000) {
    const l = labs[i % labs.length], mias = pls.filter(x => x[0] === l), [, p] = elige(r, mias), q = nuevoReto(l, p, Math.floor(r() * 4294967295)), k = l + p + JSON.stringify(q.a) + (q.a.length ? '' : JSON.stringify(q.opc[q.ok]));
    if (vistos.has(k)) { fallos++; if (fallos % 25 === 0) i++; continue; } vistos.add(k); out.push({lab: l, pl: p, seed: q.seed}); i++;
  }
  return mezcla(out, r);
}

/* reto completo a partir de laboratorio, plantilla y semilla */
function nuevoReto(lab, pl, seed) {
  const s = seed >>> 0, g = GEN[lab][pl](prng(s), s);
  return {id: `${lab}.${pl}#${s}`, lab, pl, seed: s, pre: pl === 'pre', tema: g.tema || TEMA_PL[lab][pl], tipo: g.tipo, a: g.a || [], opc: g.opc, ok: g.ok,
    tolAbs: g.tolAbs, tolRel: g.tolRel, unidad: g.unidad || '', pares: g.pares, orden: g.orden, pistaA: g.pistaA || g.a || [], solA: g.solA || g.a || [],
    clave: g.clave || [], numeros: g.numeros || [], data: g.data || {}};
}
/* corrección: el código decide; devuelve si es correcta y la puntuación con la penalización del programa (para el simulacro) */
function corrige(reto, resp) { const p = puntuaItem(reto, resp); return {ok: p === 1, p}; }

/* siguiente plantilla dentro de un laboratorio: primero las que tocan repaso (Leitner), luego la caja más baja y la más antigua;
   nunca la misma dos veces seguidas (práctica intercalada). Devuelve también el motivo, para enseñarlo. */
function eligePlantilla(lab, cajas, ultima, ahora = Date.now()) {
  const pls = PLANTILLAS[lab], est = pls.map((pl, i) => { const c = cajas[lab + '.' + pl]; return {pl, i, nueva: !c, toca: tocaRepasar(c, ahora), caja: c ? c.caja : 0, ts: c ? c.ts : 0}; });
  const cand = est.filter(e => e.pl !== ultima || pls.length === 1);
  cand.sort((a, b) => (b.toca - a.toca) || (a.caja - b.caja) || (a.ts - b.ts) || (a.i - b.i));
  const e = cand[0]; return {pl: e.pl, motivo: e.nueva ? 'nueva' : e.toca ? 'toca_repaso' : 'menor_caja'};
}
/* repasos pendientes en todos los laboratorios (plantillas ya vistas a las que les toca según su caja) */
const pendientesRepaso = (cajas, ahora = Date.now()) => Object.keys(cajas).filter(k => tocaRepasar(cajas[k], ahora)).sort((a, b) => cajas[a].caja - cajas[b].caja || cajas[a].ts - cajas[b].ts);

/* pre/post por laboratorio: pre = reto de predicción; post = primeros 3 retos de práctica. Solo cuentan los laboratorios con los dos. */
function prePost(labs) {
  const pares = Object.keys(labs || {}).map(k => labs[k]).filter(l => l && l.pre && l.post && l.post.length).map(l => ({pre: l.pre.ok ? 1 : 0, post: media(l.post.slice(0, 3).map(x => x.ok ? 1 : 0))}));
  if (!pares.length) return {n: 0, pre: null, post: null, g: null};
  const pre = media(pares.map(x => x.pre)), post = media(pares.map(x => x.post));
  return {n: pares.length, pre: redondea(pre * 100, 0), post: redondea(post * 100, 0), g: gananciaNorm(pre * 100, post * 100, 100)};
}

/* ── registro exportado y panel del profesorado ── */
const ESQUEMA = 'umh3648-registro';
const DICCIONARIO = [
  ['esquema', 'texto', 'Siempre «umh3648-registro»'], ['version', 'entero', 'Versión del formato'], ['app', 'texto', 'Identificador de la app (umh3648)'],
  ['pid', 'texto', 'Seudónimo aleatorio creado en el navegador; no identifica a la persona'], ['dia', 'fecha', 'Día de la exportación (AAAA-MM-DD), sin hora'], ['idioma', 'texto', 'Idioma de la interfaz (es, en, pt)'],
  ['eventos[].t', 'entero', 'Segundos desde el primer evento registrado'], ['eventos[].v', 'texto', 'Tipo: respuesta, pista, solucion, tutor, explicacion, experimento, examen'],
  ['eventos[].lab', 'texto', 'Laboratorio (radiacion, torax, abdomen, neuro, musculo, vascular)'], ['eventos[].pl', 'texto', 'Plantilla del reto (pre = predicción)'],
  ['eventos[].tema', 'texto', 'Tema del programa (G1, T1, A1, N1, M1, V1)'], ['eventos[].ok', 'lógico', 'Respuesta correcta (solo en «respuesta»)'], ['eventos[].pre', 'lógico', 'Es el reto de predicción (pre-test)'],
  ['eventos[].ms', 'entero', 'Milisegundos desde que se mostró el reto hasta la respuesta'], ['eventos[].pistas', 'entero', 'Pistas vistas antes de responder'],
  ['eventos[].conf', 'entero', 'Confianza declarada en la predicción (1 = poca, 3 = mucha)'], ['eventos[].conceptos', 'entero', 'Conceptos clave detectados en la explicación (no se exporta el texto salvo que la persona lo marque)'],
  ['eventos[].texto', 'texto', 'Solo si la persona lo autoriza: texto de su explicación'], ['eventos[].nota', 'número', 'Nota del simulacro sobre 10 (solo en «examen»)'], ['eventos[].n', 'entero', 'Preguntas del simulacro'], ['resumen.pre', 'número', '% de acierto en las predicciones (laboratorios con pre y post)'],
  ['resumen.post', 'número', '% de acierto en los 3 primeros retos de práctica de esos laboratorios'], ['resumen.g', 'número', 'Ganancia normalizada de Hake: (post − pre) / (100 − pre)'],
  ['resumen.dominio', 'objeto', 'Probabilidad de dominio (BKT con olvido) por tema al exportar']
];
function validaRegistro(j) { return !!(j && j.esquema === ESQUEMA && Array.isArray(j.eventos) && typeof j.pid === 'string'); }
const pearson = (x, y) => { const n = x.length; if (n < 3) return null; const mx = media(x), my = media(y); let sxy = 0, sx = 0, sy = 0; for (let i = 0; i < n; i++) { sxy += (x[i] - mx) * (y[i] - my); sx += (x[i] - mx) ** 2; sy += (y[i] - my) ** 2; } return sx && sy ? redondea(sxy / Math.sqrt(sx * sy), 2) : null; };
/* agrega los registros de varios estudiantes: dificultad (p) y discriminación (correlación ítem-resto) por plantilla, dominio por tema y propuestas */
function agrega(regs) {
  const ok = regs.filter(validaRegistro), por = {}, est = [];
  ok.forEach(j => { const resp = j.eventos.filter(e => e.v === 'respuesta'), m = {}; resp.forEach(e => { const k = e.lab + '.' + e.pl; (m[k] = m[k] || []).push(e.ok ? 1 : 0); }); est.push({m, todos: resp.map(e => e.ok ? 1 : 0)}); });
  const claves = [...new Set(est.flatMap(e => Object.keys(e.m)))].sort();
  claves.forEach(k => {
    const con = est.filter(e => e.m[k]), it = con.map(e => media(e.m[k])), resto = con.map(e => { const o = Object.keys(e.m).filter(x => x !== k).flatMap(x => e.m[x]); return o.length ? media(o) : null; });
    const v = it.map((x, i) => [x, resto[i]]).filter(x => x[1] !== null);
    por[k] = {n: con.length, intentos: con.reduce((s, e) => s + e.m[k].length, 0), p: con.length ? redondea(media(it), 2) : null, disc: pearson(v.map(x => x[0]), v.map(x => x[1]))};
  });
  const res = ok.map(j => j.resumen || {}), num = a => a.filter(x => typeof x === 'number');
  const dom = {}; ok.forEach(j => Object.entries((j.resumen || {}).dominio || {}).forEach(([t, p]) => (dom[t] = dom[t] || []).push(p)));
  const domM = {}; Object.keys(dom).sort().forEach(t => domM[t] = redondea(media(dom[t]), 2));
  const propuestas = [];
  Object.entries(por).forEach(([k, x]) => {
    if (x.n >= 3 && x.p !== null && x.p < 0.3) propuestas.push({tipo: 'dificil', k, v: x.p});
    if (x.n >= 5 && x.p !== null && x.p > 0.95) propuestas.push({tipo: 'facil', k, v: x.p});
    if (x.n >= 5 && x.disc !== null && x.disc < 0.1) propuestas.push({tipo: 'discrimina', k, v: x.disc});
  });
  Object.entries(domM).forEach(([t, p]) => { if (dom[t].length >= 3 && p < 0.4) propuestas.push({tipo: 'tema', k: t, v: p}); });
  const pre = num(res.map(x => x.pre)), post = num(res.map(x => x.post)), g = num(res.map(x => x.g));
  return {n: ok.length, descartados: regs.length - ok.length, pre: pre.length ? redondea(media(pre), 1) : null, post: post.length ? redondea(media(post), 1) : null,
    g: g.length ? redondea(media(g), 2) : null, nG: g.length, items: por, dominio: domM, propuestas};
}

/* ¿un labs.json cargado por el profesorado tiene la misma forma que el original? (mismas claves y textos en los tres idiomas) */
function validaLabs(nuevo, base = LABS) {
  const errores = [];
  const recorre = (a, b, ruta) => {
    if (errores.length > 20) return;
    if (b && typeof b === 'object' && !Array.isArray(b) && 'es' in b && typeof b.es === 'string') {
      ['es', 'en', 'pt'].forEach(l => { if (!a || typeof a[l] !== 'string' || !a[l].trim()) errores.push(ruta + '.' + l); });
      const hu = s => [...new Set(String(s).match(/\{\d+\}/g) || [])].sort().join();
      if (a && ['es', 'en', 'pt'].some(l => typeof a[l] === 'string' && a[l].trim() && hu(a[l]) !== hu(b.es))) errores.push(ruta + ' {n}'); return;
    }
    if (Array.isArray(b)) { if (!Array.isArray(a) || a.length !== b.length) { errores.push(ruta + '[]'); return; } b.forEach((x, i) => recorre(a[i], x, ruta + '[' + i + ']')); return; }
    if (b && typeof b === 'object') { if (!a || typeof a !== 'object') { errores.push(ruta); return; } Object.keys(b).forEach(k => recorre(a[k], b[k], ruta ? ruta + '.' + k : k)); return; }
    if (typeof a !== typeof b) errores.push(ruta);
  };
  recorre(nuevo, base, ''); return errores;
}

if (typeof module !== 'undefined') module.exports = {hashStr, mezcla, om, casoTEP, generaExamen, PL_EXAMEN, PLANTILLAS, TEMA_PL, GEN, nuevoReto, corrige, eligePlantilla, pendientesRepaso, prePost, ESQUEMA, DICCIONARIO, validaRegistro, agrega, validaLabs, pearson};
