/* Pruebas del núcleo contra valores conocidos:  node tests/nucleo_test.cjs */
const N = require('../src/nucleo.js'); let f = 0; const ok = (c, m) => { if (!c) f++; console.log(c ? '✓' : '✕', m); };
const cerca = (a, b, t = 1e-6) => Math.abs(a - b) <= t;
/* radiación: TC de abdomen 8 mSv = 80 radiografías de tórax (0,1 mSv) y unos 1217 días de fondo (2,4 mSv/año) */
ok(cerca(N.equivRx(8), 80) && Math.round(N.diasFondo(8)) === 1217 && cerca(N.dosisTotal(2, 3), 6), 'TC de abdomen: 80 radiografías de tórax y 1217 días de fondo; 3 TC de cráneo = 6 mSv');
ok(N.fetoBajoUmbral(35) && !N.fetoBajoUmbral(50), 'umbral fetal: 35 mGy por debajo, 50 mGy no');
ok(N.riesgoContraste(25, 'iv') && !N.riesgoContraste(35, 'iv') && N.riesgoContraste(35, 'ia') && N.corteFG('ia') === 45, 'contraste: corte 30 intravenoso y 45 intraarterial con paso renal directo');
/* tromboembolia */
const W = {tvp: {p: 3}, fc: {p: 1.5}, cancer: {p: 1}};
ok(N.sumaPuntos(W, ['tvp', 'fc']) === 4.5 && N.wellsProbable(4.5) && !N.wellsProbable(4), 'Wells: 3 + 1,5 = 4,5 → probable; 4 → improbable');
ok(N.corteDimero(80) === 800 && N.corteDimero(45) === 500, 'dímero D: 800 μg/L a los 80 años; 500 por debajo de 50');
ok(N.percNegativo(40, 97, []) && !N.percNegativo(50, 97, []) && !N.percNegativo(40, 94, []) && !N.percNegativo(40, 97, ['hormonas']), 'PERC: negativo solo con < 50 años, saturación ≥ 95 % y ningún criterio');
ok(N.decisionTEP(3, false, 80, 650) === 'descartado' && N.decisionTEP(3, false, 60, 650) === 'angio' && N.decisionTEP(6, false, 30, 200) === 'angio' && N.decisionTEP(1, true, 30, null) === 'nada' && N.decisionTEP(3, false, 30, null) === 'dimero', 'algoritmo docente de la TEP');
/* Alvarado */
ok(['baja', 'baja', 'dudosa', 'dudosa', 'probable', 'probable', 'muy', 'muy'].every((k, i) => N.catAlvarado(i + 3) === k), 'Alvarado: 1-4, 5-6, 7-8 y 9-10');
/* regla canadiense */
const I = {edad: {g: 'alto'}, vomitos: {g: 'alto'}, amnesia: {g: 'medio'}, mecanismo: {g: 'medio'}};
ok(N.reglaCanadiense(I, ['edad']) === 'alto' && N.reglaCanadiense(I, ['mecanismo']) === 'medio' && N.reglaCanadiense(I, []) === 'no' && N.reglaCanadiense(I, [], ['anticoag']) === 'noAplica', 'regla canadiense: alto, medio, no y no aplica');
/* Ottawa y NEXUS */
ok(N.ottawa(['maleolar', 'lat']) === 'tobillo' && N.ottawa(['mediopie', 'base5']) === 'pie' && N.ottawa(['maleolar', 'mediopie', 'carga']) === 'ambas' && N.ottawa(['maleolar']) === 'nada' && N.ottawa(['lat']) === 'nada', 'Ottawa: hace falta la zona y un punto óseo o no cargar');
ok(N.nexusImagen(['intox']) && !N.nexusImagen([]), 'NEXUS: un criterio basta');
/* aorta y Bayes */
const G = {a: {items: {x: 1, y: 1}}, b: {items: {z: 1}}, c: {items: {w: 1}}};
ok(N.addrs(G, ['x', 'y']) === 1 && N.addrs(G, ['x', 'z', 'w']) === 3 && N.addrs(G, []) === 0, 'ADD-RS: un punto por grupo');
ok(N.advised(1, 400) === 'descartado' && N.advised(1, 500) === 'angio' && N.advised(2, 100) === 'angio', 'ADvISED: 0-1 y dímero < 500 ng/mL');
ok(cerca(N.cpPos(0.9, 0.9), 9) && cerca(N.cpNeg(0.9, 0.9), 1 / 9) && cerca(N.postProb(0.1, 0.9, 0.9, true), 0.5) && cerca(N.postProb(0.5, 0.8, 0.8, true), 0.8), 'Bayes: CP+ 9, CP− 1/9, 10 % → 50 % y 50 % → 80 %');
ok(N.postProb(0, 0.9, 0.9, true) === 0 && N.postProb(0.2, 0.9, 1, true) === 1, 'Bayes en los extremos');
/* comunes */
ok(Math.abs(N.notaExamen([true, true, false, null]).nota - 10 * 1.75 / 4) < 1e-9, 'nota del simulacro: +1, −0,25 y 0');
const ev = N.bkt(0.2, true, 0.25); ok(ev > 0.2 && N.bkt(0.2, false, 0.25) < ev && N.conOlvido(0.9, 14) < 0.9, 'dominio: sube al acertar y baja con el tiempo');
const fi = N.filtraChivatazo('Piensa en la fórmula. La respuesta es 1217 días. ¿Qué harías tú?', [], [1217]); ok(fi.quitadas === 1 && !/1217/.test(fi.texto), 'el filtro quita la frase que revela la respuesta');
console.log(f ? f + ' FALLOS' : 'Todo correcto'); process.exit(f ? 1 : 0);
