"""Prueba de la interfaz de umh3648 con Chromium e IA simulada:  AXE=/ruta/axe.min.js python3 tests/smoke_test.py [carpeta_capturas]"""
import asyncio, json, os, pathlib, sys
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from forja_test import Harness
ROOT = pathlib.Path(__file__).resolve().parent.parent; CAP = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else None
AXE = pathlib.Path(os.environ.get('AXE', '/tmp/ax/node_modules/axe-core/axe.min.js')); LABS = ['radiacion', 'torax', 'abdomen', 'neuro', 'musculo', 'vascular']; ok = True
def check(n, c, x=''):
    global ok; ok &= bool(c); print('✓' if c else '✕', n, x if not c else '')
FUGA = ''
EXPL = {'radiacion': 'La dosis efectiva en mSv se compara con la radiación natural de fondo; para el feto el umbral es 50 mGy y la ecografía no usa radiación ionizante.', 'torax': 'Primero la probabilidad de Wells; el dímero D solo descarta si es negativo y el corte se ajusta a la edad × 10.', 'abdomen': 'La escala de Alvarado ordena la probabilidad; en el niño y la embarazada se empieza por la ecografía y en el adulto con dudas, la TC.', 'neuro': 'El riesgo alto predice intervención neuroquirúrgica y el riesgo medio, lesión en la TC; en el anticoagulado no se aplica.', 'musculo': 'Hace falta dolor en la zona maleolar y además dolor óseo a la palpación o no poder cargar peso; en NEXUS basta un criterio.', 'vascular': 'La ADD-RS cuenta grupos; con riesgo bajo el dímero D descarta; la probabilidad previa cambia el resultado por el teorema de Bayes.'}
async def reply(prov, system, user, info): return ('t', 'Piensa en qué protege cada elemento del diseño. ' + FUGA + ' ¿Qué harías primero?')
async def axe(p, donde):
    await p.wait_for_timeout(600)                                         # fin de la transición de entrada
    if not AXE.exists(): return print('  (sin axe-core: accesibilidad no comprobada)')
    if not await p.evaluate("typeof axe!=='undefined'"): await p.evaluate(AXE.read_text())
    v = await p.evaluate("axe.run(document,{runOnly:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']}).then(r=>r.violations.map(v=>v.id+': '+v.nodes.slice(0,3).map(n=>n.target.join(' ')+' '+(n.any[0]?.message||'')).join(' | ')))")
    check('accesibilidad AA: ' + donde, not v, '\n     ' + '\n     '.join(v))
async def main():
    global FUGA
    async with Harness(ROOT/'index.html', reply) as h:
        p = h.page; cap = lambda n: h.shot(str(CAP/(n + '.png'))) if CAP else asyncio.sleep(0)
        if CAP: CAP.mkdir(parents=True, exist_ok=True)
        check('CSP bloquea otros orígenes', await h.csp_bloquea()); check('español por defecto', await p.evaluate('LANG') == 'es'); check('no faltan traducciones', await h.faltan_traducciones() == [], str(await h.faltan_traducciones()))
        check('cinco autores, cuatro con ORCID enlazado', await p.locator('.fa-autor').count() == 5 and await p.locator('.fa-autor a.fa-orcid').count() == 4); await cap('inicio'); await axe(p, 'inicio')
        await h.ctx.set_offline(True)                                   # todo lo que sigue, sin red
        for i, l in enumerate(LABS):
            await p.evaluate(f"go(hubDe('{l}'))"); check(f'{l}: simulador bloqueado hasta predecir', await p.locator(f'#sim-{l} .fa-velo').count() == 1)
            await p.locator(f'#reto-{l} [data-r]').first.click(); await p.click(f'#reto-{l} [data-conf="2"]'); await p.click(f'#reto-{l} [data-act=predice]')
            S = f'#sim-{l} '
            setv = lambda k, v: p.evaluate(f"(()=>{{const i=document.querySelector('{S}[data-k={k}]');i.value={v};i.dispatchEvent(new Event('input'))}})()")
            if l == 'radiacion':
                tx = await p.inner_text('#rOut'); check('radiación: TC de abdomen = 8 mSv, 80 radiografías y 1217 días', '8 mSv' in tx and '80' in tx and '1217' in tx, tx[:200])
                await p.click(S + '[data-k=emb][data-v="1"]'); tx = await p.inner_text('#rOut'); check('radiación: dosis fetal de 35 mGy, por debajo del umbral', '35 mGy' in tx and 'Por debajo de 50' in tx, tx[:300])
                await p.click(S + '[data-k=p][data-v=tcPelvis]'); check('radiación: la TC de pelvis alcanza los 50 mGy', 'Alcanza o supera' in await p.inner_text('#rOut'))
                check('contraste: FG 60 intravenoso sin riesgo aumentado', 'Sin riesgo aumentado' in await p.inner_text('#rCon')); await setv('fg', 25); check('contraste: FG 25 con riesgo aumentado', 'Riesgo aumentado' in await p.inner_text('#rCon'))
            elif l == 'torax':
                check('TEP: 62 años y dímero 700 (corte 620) → angio-TC', 'Angio-TC pulmonar' in await p.inner_text(S + '.fa-via-fin'))
                await setv('edad', 75); check('TEP: a los 75 años (corte 750) se descarta', 'descartada' in await p.inner_text(S + '.fa-via-fin'))
                await p.check(S + '[data-c=w][data-ck=tvp]'); await p.check(S + '[data-c=w][data-ck=alternativa]'); tx = await p.inner_text('#tOut'); check('TEP: Wells 6 → angio-TC directa', 'Wells mayor de 4' in tx and 'Angio-TC' in tx, tx)
            elif l == 'abdomen':
                for k in ('dolorFid', 'leucocitosis', 'migracion'): await p.check(S + f'[data-c=m][data-ck={k}]')
                tx = await p.inner_text(S); check('Alvarado: 2 + 2 + 1 = 5, apendicitis posible', '5 / 10' in tx and 'posible' in tx)
                await p.click(S + '[data-k=pob][data-v=embarazada]'); check('abdomen: en la embarazada, ecografía y luego RM sin gadolinio', 'RM sin gadolinio' in await p.inner_text(S + '.fa-via-fin'))
            elif l == 'neuro':
                await p.check(S + '[data-c=m][data-ck=edad]'); check('regla canadiense: 65 años o más → riesgo alto', 'riesgo alto' in await p.inner_text(S + '.fa-via-fin'))
                await p.uncheck(S + '[data-c=m][data-ck=edad]'); await p.check(S + '[data-c=m][data-ck=mecanismo]'); check('regla canadiense: mecanismo peligroso → riesgo medio', 'riesgo medio' in await p.inner_text(S + '.fa-via-fin'))
                await p.check(S + '[data-c=ex][data-ck=anticoag]'); check('regla canadiense: no se aplica al anticoagulado', 'no se aplica' in await p.inner_text(S + '.fa-via-fin'))
            elif l == 'musculo':
                await p.check(S + '[data-c=o][data-ck=maleolar]'); check('Ottawa: dolor en la zona sin punto óseo → ninguna radiografía', 'Ninguna radiografía' in await p.inner_text(S + '.fa-via-fin'))
                await p.check(S + '[data-c=o][data-ck=carga]'); check('Ottawa: sin poder cargar → radiografía de tobillo', 'Radiografía de tobillo' in await p.inner_text(S + '.fa-via-fin'))
                await p.click(S + '[data-k=modo][data-v=nexus]'); check('NEXUS: sin criterios no hace falta imagen', 'permite no hacer imagen' in await p.inner_text(S + '.fa-via-fin'))
                await p.check(S + '[data-c=x][data-ck=intox]'); check('NEXUS: un criterio basta', 'Hace falta' in await p.inner_text(S + '.fa-via-fin'))
            elif l == 'vascular':
                check('ADD-RS 0 y dímero 400 → se descarta sin imagen', 'Se puede descartar' in await p.inner_text(S + '.fa-via-fin'))
                await p.check(S + '[data-c=m][data-ck=marfan]'); await p.check(S + '[data-c=m][data-ck=brusco]'); tx = await p.inner_text('#vOut'); check('ADD-RS 2 → angio-TC de aorta', '2 / 3' in tx and 'Angio-TC de aorta' in tx, tx)
                await p.click(S + '[data-k=modo][data-v=bayes]'); check('Bayes: 10 % y S = E = 90 % → 50 % tras un positivo', '50 %' in await p.inner_text('#vOut'))
            await cap(f'lab{i+1}_{l}'); await axe(p, l + ' (simulador)')
            await p.click(f'#reto-{l} [data-act=comprobado]'); await p.fill(f'#expl-{l}', EXPL.get(l, 'Porque hay riesgo inmediato y cada minuto de tiempo cuenta, el sistema y los recursos deben ajustarse.')); await p.click(f'#reto-{l} [data-act=guardaExpl]')
            check(f'{l}: detecta conceptos', await p.locator(f'#exc-{l} .fa-chip.ok').count() >= 1); await p.click(f'#reto-{l} [data-act=aPractica]')
            for k in range(6):                                          # acierta seis retos
                tipo, sol = await p.evaluate(f"[lab('{l}').cur.reto.tipo, lab('{l}').cur.reto.ok]")
                if tipo == 'num': await p.fill(f'#num-{l}', str(sol).replace('.', ','))
                else: await p.click(f'#reto-{l} [data-r="{str(sol).lower()}"]')
                await p.click(f'#reto-{l} [data-act=responde]')
                if not await p.locator(f'#reto-{l} .fa-fb.ok').count(): check(f'{l}: reto {k} aceptado', False)
                if k < 5: await p.click(f'#reto-{l} [data-act=siguiente]')
            await axe(p, l + ' (práctica)')
        check('36 retos acertados y laboratorios completados', await p.evaluate('hechas().length') == 6)
        # examen
        await p.evaluate('go(HEX)'); await p.click('#exIni'); await cap('examen'); await axe(p, 'examen')
        for i in range(30):
            okk = await p.evaluate("preguntaEx(S.examen.qs[S.examen.resp.length]).ok")
            if i < 15: await p.click(f'[data-ex="{okk}"]'); await p.click('#exOk')
            elif i < 23: await p.click(f'[data-ex="{(okk+1)%4}"]'); await p.click('#exOk')
            else: await p.click('#exBl')
            if i == 10: await p.wait_for_timeout(500); await p.reload(); await p.wait_for_timeout(500); await p.evaluate('go(HEX)'); check('el examen continúa tras recargar', await p.evaluate('S.examen.resp.length') == 11)
        check('nota: 15 bien, 8 mal, 7 en blanco = 4,33', '4,33' in await p.inner_text('#exNota'), await p.inner_text('#exNota')); await cap('nota'); await axe(p, 'nota')
        for n, i in (('ruta', 1), ('progreso', 2), ('profesorado', 'HPROF')): await p.evaluate(f'go({i})'); await cap(n); await axe(p, n)
        await h.ctx.set_offline(False)
        # tutor: la IA intenta revelar la respuesta
        await p.evaluate("localStorage.setItem('ia_openai_key','sk-test');localStorage.setItem(APP+'_prov','openai');const L0=lab('abdomen');L0.cur={reto:nuevoReto('abdomen','prueba',77),motivo:'nueva',shown:Date.now(),pistas:0,resp:null,res:null};go(hubDe('abdomen'))")
        FUGA = 'La respuesta es ' + await p.evaluate("okTxt(lab('abdomen').cur.reto)") + '.'
        await p.fill('#tin-abdomen', 'No sé, mi correo es ana@umh.es'); await p.click('#tutor-abdomen [data-tut=envia]'); await p.wait_for_selector('#mEnvio.on'); await p.check('#envioOk'); await p.click('#envioSi'); await h.esp("S.tutor.abdomen&&S.tutor.abdomen.msgs.length===2")
        tx = await p.inner_text('#tmsgs-abdomen'); check('el código quita la frase que revela la respuesta', 'La respuesta es' not in tx and 'cada elemento del diseño' in tx, tx); check('el correo sale enmascarado', 'ana@umh.es' not in h.seen[-1]['user']); check('el tutor tiene prohibido orientar casos reales', 'paciente real' in h.seen[-1]['system'])
        # idiomas: todas las pantallas
        for l in ('en', 'pt', 'es'):
            await h.idioma(l); mal = []
            for i in range(await p.evaluate('HPROF') + 1):
                await p.evaluate(f'go({i})'); tx = await p.evaluate("document.querySelector('.screen.on').innerText")
                if 'undefined' in tx or '[object' in tx or 'NaN' in tx or '∞' in tx: mal.append(i)
                if l == 'en' and any(w in tx for w in (' paciente', 'Laboratorio', 'Siguiente', ' fármaco', 'Dosis ', 'Elige')): mal.append((i, [w for w in (' paciente', 'Laboratorio', 'Siguiente', ' fármaco', 'Dosis ', 'Elige') if w in tx]))
            check(f'todas las pantallas en {l}', not mal, str(mal)); check(f'sin huecos de traducción ({l})', await h.faltan_traducciones() == [])
        cas = {}                                                        # casillas de los simuladores en cada idioma (regresión: rt(x, clave) las dejaba en español)
        for lg in ('es', 'en'):
            await h.idioma(lg); cas[lg] = []
            for l in LABS: await p.evaluate(f"go(hubDe('{l}'))"); cas[lg] += await p.evaluate(f"[...document.querySelectorAll('#sim-{l} .fa-chk')].map(e=>e.innerText.trim())")
        igual = [a for a, b in zip(cas['es'], cas['en']) if a == b and a != 'Anorexia (1)'];   # «Anorexia» se escribe igual en inglés
        check(f"casillas de los simuladores traducidas ({len(cas['en'])})", len(cas['es']) == len(cas['en']) and not igual, str(igual))
        await h.idioma('en'); await p.evaluate("go(hubDe('vascular'))"); await cap('en_vascular'); await h.idioma('es')
        # móvil
        await p.set_viewport_size({'width': 375, 'height': 800}); mal = []
        for i in range(await p.evaluate('HPROF') + 1):
            await p.evaluate(f'go({i})'); w = await p.evaluate('document.documentElement.scrollWidth')
            if w > 376: mal.append((i, w))
            if i in (0, 3, 4, 7): await cap(f'movil_{i}')
        check('sin desborde en móvil (375 px)', not mal, str(mal))
        await p.evaluate("S.labs={};guarda();go(0)"); await p.click('#btnEjemplo'); await p.wait_for_timeout(500); check('ejemplo de demostración', await p.evaluate('MODO_DEMO'))
        check('sin errores de página', not h.errors, str(h.errors[:5]))
        cdp = await h.ctx.new_cdp_session(p); await cdp.send('Emulation.setCPUThrottlingRate', {'rate': 4}); await p.reload(); t = await p.evaluate("performance.getEntriesByType('navigation')[0].domContentLoadedEventEnd"); check(f'gama baja (CPU ×4): lista en {t/1000:.1f} s', t < 3000)
    print('TODO CORRECTO' if ok else 'HAY FALLOS'); sys.exit(0 if ok else 1)
asyncio.run(main())
