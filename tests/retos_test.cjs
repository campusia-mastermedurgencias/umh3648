/* Pruebas de los retos, del simulacro y del panel:  node tests/retos_test.cjs */
const fs = require('fs'), vm = require('vm'), path = require('path');
const src = ['curriculum.js', 'labs.js', 'nucleo.js', 'retos.js'].map(f => fs.readFileSync(path.join(__dirname, '../src', f), 'utf8')).join('\n;\n');
const ctx = vm.createContext({module: {exports: {}}, Math, Number, String, JSON, Object, Array, Set, Date, isFinite, Infinity, NaN, parseFloat, Error, console});
vm.runInContext(src + '\n;globalThis.X = {LABS, MISIONES, TEMAS, RA, CURSO, REFS, PLANTILLAS, TEMA_PL, nuevoReto, corrige, generaExamen, PL_EXAMEN, notaExamen, casoTEP, sumaPuntos, decisionTEP, corteDimero, catAlvarado, reglaCanadiense, ottawa, nexusImagen, addrs, advised, postProb, riesgoContraste, prng, validaLabs, agrega, prePost, ESQUEMA};', ctx);
const X = ctx.X; let fallos = 0; const ok = (c, m) => { if (!c) fallos++; console.log(c ? '✓' : '✕', m); };
const rt = (x, l) => x === null || x === undefined ? '' : typeof x === 'number' ? String(x) : typeof x === 'string' ? x : Array.isArray(x) ? x.map(y => rt(y, l)).join(' · ') : x.j ? x.j.map(y => rt(y, l)).join('; ') : x.t ? fill(x.t[l], x.a, l) : x[l] !== undefined ? x[l] : JSON.stringify(x);
const fill = (s, a, l) => String(s).replace(/\{(\d+)\}/g, (m, i) => a && a[+i] !== undefined ? rt(a[+i], l) : m);
const labs = Object.keys(X.PLANTILLAS), temas = new Set(X.TEMAS.map(t => t.id)), P = [], N = 300; let total = 0;
ok(labs.length === 6 && labs.every(l => X.MISIONES.some(m => m.id === l)), 'seis laboratorios, uno por misión');
for (const lab of labs) {
  ok(JSON.stringify(Object.keys(X.LABS[lab].retos).sort()) === JSON.stringify(['pre', ...X.PLANTILLAS[lab]].sort()), lab + ': cada plantilla tiene textos y viceversa');
  for (const pl of ['pre', ...X.PLANTILLAS[lab]]) for (let s = 1; s <= N; s++) {
    total++; const r = X.nuevoReto(lab, pl, s * 7919), T = X.LABS[lab].retos[pl], q = m => P.push(`${lab}.${pl}#${s} ${m}`);
    if (JSON.stringify(r) !== JSON.stringify(X.nuevoReto(lab, pl, s * 7919))) q('no determinista');
    if (!temas.has(r.tema) || !X.MISIONES.find(m => m.id === lab).temas.includes(r.tema)) q('tema ' + r.tema);
    for (const l of ['es', 'en', 'pt']) for (const tx of [fill(T.enun[l], r.a, l), fill(T.sol[l], r.solA, l), ...T.pistas.map(p => fill(p[l], r.pistaA, l)), ...(r.opc || []).map(o => rt(o, l))]) if (!tx || /\{\d\}|undefined|NaN|\[object/.test(tx)) q(l + ' hueco: ' + tx);
    if (r.tipo === 'om') { if (new Set(r.opc.map(o => rt(o, 'es'))).size !== r.opc.length) q('opciones repetidas'); if (r.opc.length < 3) q('pocas opciones'); if (!X.corrige(r, r.ok).ok) q('correcta no pasa'); r.opc.forEach((_o, i) => { if (i !== r.ok && X.corrige(r, i).ok) q('mala pasa'); }); }
    else if (r.tipo === 'vf') { if (!X.corrige(r, r.ok).ok || X.corrige(r, !r.ok).ok) q('vf'); }
    else if (!isFinite(r.ok) || !X.corrige(r, String(r.ok).replace('.', ',')).ok || X.corrige(r, r.ok * 1.2 + 3).ok) q('num ' + r.ok);
  }
}
ok(!P.length, `${total} retos generados: deterministas, sin huecos en 3 idiomas, la correcta pasa y las demás no`); P.slice(0, 12).forEach(x => console.log('   ', x));
/* la posición de la correcta no delata la respuesta */
const pos = [0, 0, 0, 0]; for (let s = 1; s < 800; s++) pos[X.nuevoReto('abdomen', 'prueba', s * 31).ok]++; ok(Math.min(...pos) > 140, 'la correcta se reparte entre las cuatro posiciones: ' + pos);
/* reglas de dominio frente a los retos generados */
const W = X.LABS.torax.wells, tipos = {};
let malT = 0; for (let s = 1; s < 3000; s++) { const c = X.casoTEP(X.prng(s)); tipos[c.k] = (tipos[c.k] || 0) + 1; if (c.w !== X.sumaPuntos(W, c.m)) malT++; if (c.k === 'nada' && !(c.w < 2 && c.edad < 50)) malT++; if (c.k === 'descartado' && !(c.w <= 4 && c.dd < X.corteDimero(c.edad))) malT++; }
ok(!malT && ['nada', 'descartado', 'angio'].every(k => tipos[k] > 300), '3000 casos de TEP coherentes con Wells, PERC y el dímero ajustado: ' + JSON.stringify(tipos));
ok(X.decisionTEP(4.5, false, 40, 100) === 'angio' && X.decisionTEP(3, false, 80, 650) === 'descartado' && X.decisionTEP(3, false, 45, 650) === 'angio' && X.decisionTEP(1, true, 30, null) === 'nada' && X.corteDimero(50) === 500 && X.corteDimero(51) === 510, 'algoritmo de TEP en casos límite');
let malA = 0; for (let s = 1; s < 2000; s++) { const v = X.nuevoReto('abdomen', 'cat', s).data; if (X.catAlvarado(v.v) !== v.k) malA++; } ok(!malA && X.catAlvarado(4) === 'baja' && X.catAlvarado(5) === 'dudosa' && X.catAlvarado(9) === 'muy', 'Alvarado: tramos y retos coinciden');
const it = X.LABS.neuro.items; let malN = 0, resN = {}; for (let s = 1; s < 2000; s++) { const d = X.nuevoReto('neuro', 'riesgo', s).data; resN[d.res] = (resN[d.res] || 0) + 1; if (X.reglaCanadiense(it, d.m, d.ex) !== d.res) malN++; }
ok(!malN && Object.keys(resN).length === 4 && X.reglaCanadiense(it, ['amnesia', 'edad']) === 'alto' && X.reglaCanadiense(it, ['edad'], ['anticoag']) === 'noAplica', 'regla canadiense: los cuatro resultados y la prioridad de las exclusiones');
let malO = 0, resO = {}; for (let s = 1; s < 2000; s++) { const d = X.nuevoReto('musculo', 'ottawa', s).data; resO[d.res] = (resO[d.res] || 0) + 1; if (X.ottawa(d.m) !== d.res) malO++; if (d.m.some(k => ['lat', 'med'].includes(k)) && !d.m.includes('maleolar')) malO++; }
ok(!malO && Object.values(resO).every(n => n > 300) && X.ottawa(['maleolar']) === 'nada' && X.ottawa(['maleolar', 'carga']) === 'tobillo' && X.ottawa(['mediopie', 'maleolar', 'carga']) === 'ambas', 'Ottawa: puntos óseos solo con su zona y resultados equilibrados ' + JSON.stringify(resO));
const G = X.LABS.vascular.grupos; ok(X.addrs(G, ['marfan', 'familia']) === 1 && X.addrs(G, ['marfan', 'brusco', 'shock']) === 3 && X.advised(1, 499) === 'descartado' && X.advised(2, 100) === 'angio' && X.advised(0, 500) === 'angio', 'ADD-RS cuenta grupos y ADvISED solo descarta con 0-1 y dímero < 500');
ok(Math.abs(X.postProb(0.1, 0.9, 0.9, true) - 0.5) < 1e-9 && X.postProb(0.1, 0.9, 0.9, false) < 0.02, 'Bayes: 10 % previo, S = E = 90 % → 50 % tras un positivo');
ok(X.riesgoContraste(29, 'iv') && !X.riesgoContraste(30, 'iv') && X.riesgoContraste(40, 'ia') && !X.riesgoContraste(45, 'ia'), 'contraste: cortes de la ESUR por vía');
/* examen */
let malEx = 0; for (let s = 1; s <= 40; s++) { const e = X.generaExamen(s * 101, 30), q = e.map(x => X.nuevoReto(x.lab, x.pl, x.seed)), k = new Set(q.map(x => x.lab + x.pl + JSON.stringify(x.a) + (x.a.length ? '' : rt(x.opc[x.ok], 'es')))); if (e.length !== 30 || k.size !== 30 || q.some(x => x.opc.length !== 4) || new Set(q.map(x => x.lab)).size !== 6) malEx++; }
ok(!malEx, '40 simulacros: 30 preguntas distintas, de 4 opciones y de los 6 laboratorios'); 
ok(X.notaExamen(Array(30).fill(true)).nota === 10 && X.notaExamen([...Array(15).fill(true), ...Array(15).fill(false)]).nota === 3.75 && X.notaExamen(Array(30).fill(false)).nota === 0, 'nota con −0,25 por fallo');
/* panel */
ok(X.validaLabs(JSON.parse(JSON.stringify(X.LABS))).length === 0, 'labs.json original válido'); const roto = JSON.parse(JSON.stringify(X.LABS)); roto.vascular.retos.postOM.enun.en = 'x'; ok(X.validaLabs(roto).length > 0, 'labs.json sin huecos se rechaza');
const reg = {esquema: X.ESQUEMA, pid: 'a', eventos: [{v: 'respuesta', lab: 'radiacion', pl: 'pre', ok: true}], resumen: {pre: 50, post: 80, g: 0.6, dominio: {G1: 0.5}}}; const A = X.agrega([reg, reg, {x: 1}]); ok(A.n === 2 && A.descartados === 1 && A.post === 80, 'agregación de registros');
ok(X.RA.length === 4 && X.TEMAS.every(t => t.ra.every(x => X.RA.some(r => r.id === x))), 'temas enlazados a los RA de la guía');
console.log(fallos ? fallos + ' FALLOS' : 'Todo correcto'); process.exit(fallos ? 1 : 0);
