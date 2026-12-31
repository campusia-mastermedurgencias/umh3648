/* ══ Textos de los laboratorios: el «JSON del profesorado».
   Todo el texto docente de los 6 laboratorios vive aquí, en español, inglés y portugués. El profesorado puede descargarlo desde el panel
   («labs.json»), corregirlo y volver a cargarlo sin tocar el código: la app lo valida y lo guarda en este navegador.
   Huecos {0}, {1}…: los rellena el código con los datos de cada reto.
   Todo lo que no es literal de la guía UMH es una PROPUESTA pendiente de revisión por el profesorado (meta.aviso). Los casos son FICTICIOS.
   Las dosis son valores medios publicados (Mettler et al., 2008; ACOG, 2017): cada equipo y cada paciente dan cifras distintas. ══ */
const _ = (es, en, pt) => ({es, en, pt});
const LABS = {
  meta: {
    version: 1,
    aviso: _('Contenido docente propuesto por el equipo de desarrollo, pendiente de revisión por el profesorado. Los casos son ficticios y las dosis, valores medios publicados.', 'Teaching content proposed by the development team, pending review by the teaching staff. Cases are fictional and doses are published average values.', 'Conteúdo didático proposto pela equipa de desenvolvimento, pendente de revisão pelos docentes. Os casos são fictícios e as doses, valores médios publicados.'),
    modelo: _('Para aprender, no para decidir sobre pacientes: no sustituye a los protocolos de tu servicio, al radiólogo ni al juicio clínico.', 'For learning, not for deciding about patients: it does not replace your service’s protocols, the radiologist or clinical judgement.', 'Para aprender, não para decidir sobre doentes: não substitui os protocolos do seu serviço, o radiologista nem o juízo clínico.'),
    vf: {v: _('Verdadero', 'True', 'Verdadeiro'), f: _('Falso', 'False', 'Falso')}
  },

  /* ── 1 · Radiación, embarazo y contraste ── */
  radiacion: {
    ciclo: {
      experimenta: _('Cambia de prueba y de número de exploraciones, activa el embarazo y prueba distintas funciones renales. Fíjate en qué pruebas no radian y en cuáles se acercan al umbral fetal.', 'Change the test and the number of scans, switch pregnancy on and try different kidney functions. Notice which tests use no radiation and which come close to the fetal threshold.', 'Mude de exame e de número de exames, ative a gravidez e experimente diferentes funções renais. Repare em que exames não usam radiação e quais se aproximam do limiar fetal.'),
      explica: _('Explica por qué una TC de abdomen equivale a decenas de radiografías de tórax, qué dosis fetal se considera segura y cuándo el contraste yodado pide precaución por el riñón.', 'Explain why an abdominal CT is equivalent to dozens of chest X-rays, which fetal dose is considered safe and when iodinated contrast calls for caution because of the kidney.', 'Explique porque uma TC abdominal equivale a dezenas de radiografias do tórax, que dose fetal se considera segura e quando o contraste iodado pede precaução por causa do rim.'),
      conceptos: [
        {id: 'msv', txt: _('dosis efectiva en mSv', 'effective dose in mSv', 'dose efetiva em mSv'), sin: _(['msv', 'milisievert', 'dosis efectiva'], ['msv', 'millisievert', 'effective dose'], ['msv', 'milisievert', 'dose efetiva'])},
        {id: 'fondo', txt: _('comparar con la radiación natural', 'comparing with natural radiation', 'comparar com a radiação natural'), sin: _(['fondo', 'natural', 'ambiental', 'dias', 'año'], ['background', 'natural', 'days', 'year'], ['fundo', 'natural', 'dias', 'ano'])},
        {id: 'feto', txt: _('umbral fetal de 50 mGy', 'fetal threshold of 50 mGy', 'limiar fetal de 50 mGy'), sin: _(['50', 'mgy', 'feto', 'fetal'], ['50', 'mgy', 'fetus', 'fetal'], ['50', 'mgy', 'feto', 'fetal'])},
        {id: 'sinrad', txt: _('ecografía y RM sin radiación ionizante', 'ultrasound and MRI without ionising radiation', 'ecografia e RM sem radiação ionizante'), sin: _(['ecograf', 'resonancia', 'rm', 'ionizante'], ['ultrasound', 'mri', 'magnetic', 'ionising', 'ionizing'], ['ecograf', 'ressonância', 'rm', 'ionizante'])},
        {id: 'renal', txt: _('filtrado glomerular y contraste', 'glomerular filtration and contrast', 'filtração glomerular e contraste'), sin: _(['filtrado', 'fg', 'renal', 'riñon', 'rinon', 'contraste'], ['egfr', 'filtration', 'renal', 'kidney', 'contrast'], ['filtração', 'tfg', 'renal', 'rim', 'contraste'])}
      ]
    },
    /* dosis efectiva media en adultos (mSv; Mettler et al., 2008) y dosis fetal máxima de la tabla de ACOG (2017) (mGy) */
    pruebas: {
      rxTorax: {msv: 0.1, feto: 0.01, t: _('Radiografía de tórax (PA y lateral)', 'Chest X-ray (PA and lateral)', 'Radiografia do tórax (PA e perfil)')},
      rxAbdomen: {msv: 0.7, feto: 3, t: _('Radiografía de abdomen', 'Abdominal X-ray', 'Radiografia do abdómen')},
      tcCraneo: {msv: 2, feto: 0.01, t: _('TC de cráneo', 'Head CT', 'TC do crânio')},
      tcTorax: {msv: 7, feto: 0.66, t: _('TC de tórax', 'Chest CT', 'TC do tórax')},
      angioTc: {msv: 15, feto: 0.66, t: _('Angio-TC pulmonar', 'CT pulmonary angiography', 'Angio-TC pulmonar')},
      tcAbdomen: {msv: 8, feto: 35, t: _('TC de abdomen', 'Abdominal CT', 'TC do abdómen')},
      tcPelvis: {msv: 6, feto: 50, t: _('TC de pelvis', 'Pelvic CT', 'TC da pélvis')},
      eco: {msv: 0, feto: 0, t: _('Ecografía', 'Ultrasound', 'Ecografia')},
      rm: {msv: 0, feto: 0, t: _('Resonancia magnética', 'Magnetic resonance imaging', 'Ressonância magnética')}
    },
    fondo: 2.4, umbralFeto: 50,
    vias: {iv: _('intravenosa', 'intravenous', 'intravenosa'), ia: _('intraarterial con paso renal directo', 'intra-arterial with first-pass renal exposure', 'intra-arterial com passagem renal direta')},
    afirma: [
      {v: true, txt: _('La ecografía y la resonancia magnética no usan radiación ionizante.', 'Ultrasound and MRI do not use ionising radiation.', 'A ecografia e a ressonância magnética não usam radiação ionizante.'), por: _('Usan ultrasonidos y campos magnéticos.', 'They use ultrasound and magnetic fields.', 'Usam ultrassons e campos magnéticos.')},
      {v: true, txt: _('Según ACOG, una dosis fetal por debajo de 50 mGy no se ha asociado a malformaciones ni a pérdida fetal.', 'According to ACOG, a fetal dose below 50 mGy has not been associated with malformations or fetal loss.', 'Segundo o ACOG, uma dose fetal abaixo de 50 mGy não se associou a malformações nem a perda fetal.'), por: _('Es el umbral que recoge la opinión de comité n.º 723 (2017).', 'It is the threshold stated in Committee Opinion No. 723 (2017).', 'É o limiar indicado na opinião de comité n.º 723 (2017).')},
      {v: false, txt: _('En una embarazada, una TC necesaria debe evitarse siempre por la radiación.', 'In a pregnant patient, a necessary CT must always be avoided because of the radiation.', 'Numa grávida, uma TC necessária deve evitar-se sempre por causa da radiação.'), por: _('Si la prueba es necesaria, no se niega: la mayoría quedan muy por debajo de 50 mGy fetales.', 'If the test is necessary it is not withheld: most stay far below 50 mGy to the fetus.', 'Se o exame for necessário, não se nega: a maioria fica muito abaixo de 50 mGy fetais.')},
      {v: true, txt: _('Una TC de tórax para buscar una tromboembolia da más dosis efectiva que una radiografía de tórax.', 'A chest CT to look for pulmonary embolism gives a higher effective dose than a chest X-ray.', 'Uma TC do tórax para procurar uma tromboembolia dá mais dose efetiva do que uma radiografia do tórax.'), por: _('Unos 15 mSv frente a unos 0,1 mSv (Mettler et al., 2008).', 'About 15 mSv versus about 0.1 mSv (Mettler et al., 2008).', 'Cerca de 15 mSv face a cerca de 0,1 mSv (Mettler et al., 2008).')},
      {v: false, txt: _('Con un filtrado glomerular de 60 mL/min/1,73 m², el contraste yodado intravenoso está contraindicado.', 'With an eGFR of 60 mL/min/1.73 m², intravenous iodinated contrast is contraindicated.', 'Com uma taxa de filtração glomerular de 60 mL/min/1,73 m², o contraste iodado intravenoso está contraindicado.'), por: _('La ESUR sitúa el riesgo aumentado por vía intravenosa por debajo de 30.', 'ESUR places the increased risk for the intravenous route below 30.', 'A ESUR situa o risco aumentado por via intravenosa abaixo de 30.')}
    ],
    preOps: [_('Unas 80', 'About 80', 'Cerca de 80'), _('Unas 2', 'About 2', 'Cerca de 2'), _('Unas 8.000', 'About 8,000', 'Cerca de 8000')],
    retos: {
      pre: {enun: _('Una TC de abdomen da unos 8 mSv y una radiografía de tórax (PA y lateral), unos 0,1 mSv. ¿A cuántas radiografías de tórax equivale la TC?', 'An abdominal CT gives about 8 mSv and a chest X-ray (PA and lateral) about 0.1 mSv. How many chest X-rays is the CT equivalent to?', 'Uma TC abdominal dá cerca de 8 mSv e uma radiografia do tórax (PA e perfil) cerca de 0,1 mSv. A quantas radiografias do tórax equivale a TC?'),
        pistas: [_('Divide la dosis de la TC entre la de la radiografía.', 'Divide the CT dose by the X-ray dose.', 'Divida a dose da TC pela da radiografia.')],
        sol: _('{0}: 8 ÷ 0,1 = 80.', '{0}: 8 ÷ 0.1 = 80.', '{0}: 8 ÷ 0,1 = 80.')},
      msv: {enun: _('Un paciente se hace {0} × {1}. ¿Cuántos mSv de dosis efectiva recibe en total, con los valores medios de la app?', 'A patient has {0} × {1}. How many mSv of effective dose do they receive in total, using the app’s average values?', 'Um doente faz {0} × {1}. Quantos mSv de dose efetiva recebe no total, com os valores médios da app?'),
        pistas: [_('Busca la dosis media de esa prueba en el simulador y multiplícala por el número de exploraciones.', 'Look up the average dose of that test in the simulator and multiply it by the number of scans.', 'Procure a dose média desse exame no simulador e multiplique-a pelo número de exames.')],
        sol: _('{0} × {1} mSv = {2} mSv.', '{0} × {1} mSv = {2} mSv.', '{0} × {1} mSv = {2} mSv.')},
      dias: {enun: _('{0}: unos {1} mSv. ¿A cuántos días de radiación natural de fondo equivale, si el fondo es de 2,4 mSv al año?', '{0}: about {1} mSv. How many days of natural background radiation is that equivalent to, if background is 2.4 mSv a year?', '{0}: cerca de {1} mSv. A quantos dias de radiação natural de fundo equivale, se o fundo for de 2,4 mSv por ano?'),
        pistas: [_('Días = mSv ÷ 2,4 × 365.', 'Days = mSv ÷ 2.4 × 365.', 'Dias = mSv ÷ 2,4 × 365.')],
        sol: _('{0} ÷ 2,4 × 365 = {1} días.', '{0} ÷ 2.4 × 365 = {1} days.', '{0} ÷ 2,4 × 365 = {1} dias.')},
      mayor: {enun: _('¿Cuál de estas pruebas da más dosis efectiva al paciente?', 'Which of these tests gives the patient the highest effective dose?', 'Qual destes exames dá mais dose efetiva ao doente?'),
        pistas: [_('Ecografía y RM no radian; entre las TC, la angio-TC pulmonar es la que más.', 'Ultrasound and MRI do not irradiate; among CT scans, CT pulmonary angiography gives the most.', 'Ecografia e RM não irradiam; entre as TC, a angio-TC pulmonar é a que mais dá.')],
        sol: _('{0}: unos {1} mSv.', '{0}: about {1} mSv.', '{0}: cerca de {1} mSv.')},
      contraste: {enun: _('Paciente con filtrado glomerular de {0} mL/min/1,73 m² que necesita contraste yodado por vía {1}. Según la ESUR, ¿tiene un riesgo aumentado de lesión renal aguda poscontraste?', 'A patient with an eGFR of {0} mL/min/1.73 m² needs iodinated contrast by the {1} route. According to ESUR, are they at increased risk of post-contrast acute kidney injury?', 'Doente com taxa de filtração glomerular de {0} mL/min/1,73 m² que precisa de contraste iodado por via {1}. Segundo a ESUR, tem risco aumentado de lesão renal aguda pós-contraste?'),
        pistas: [_('Por vía intravenosa, el corte es 30; con paso renal directo intraarterial, 45.', 'For the intravenous route the cut-off is 30; with intra-arterial first-pass renal exposure, 45.', 'Por via intravenosa, o corte é 30; com passagem renal direta intra-arterial, 45.')],
        sol: _('{0}: corte de {1} para esa vía.', '{0}: cut-off of {1} for that route.', '{0}: corte de {1} para essa via.')},
      afirma: {enun: _('¿Verdadero o falso? {0}', 'True or false? {0}', 'Verdadeiro ou falso? {0}'), pistas: [_('Piensa en mSv, en mGy fetales y en el filtrado glomerular.', 'Think about mSv, fetal mGy and eGFR.', 'Pense em mSv, em mGy fetais e na taxa de filtração glomerular.')], sol: _('{1}. {2}', '{1}. {2}', '{1}. {2}')}
    }
  },

  /* ── 2 · Tromboembolia pulmonar: Wells, PERC y dímero D ajustado a la edad ── */
  torax: {
    ciclo: {
      experimenta: _('Marca criterios de Wells hasta pasar de 4 puntos, baja la puntuación por debajo de 2 y prueba PERC, y mueve la edad con el mismo dímero D.', 'Tick Wells criteria until you pass 4 points, lower the score below 2 and try PERC, and change the age with the same D-dimer.', 'Marque critérios de Wells até passar de 4 pontos, baixe a pontuação abaixo de 2 e experimente o PERC, e mude a idade com o mesmo dímero D.'),
      explica: _('Explica por qué con Wells mayor de 4 se va directo a la angio-TC, por qué el dímero D solo sirve para descartar cuando la probabilidad es baja y por qué el corte sube con la edad.', 'Explain why with Wells above 4 you go straight to CT angiography, why the D-dimer only helps to rule out when probability is low and why the cut-off rises with age.', 'Explique porque com Wells superior a 4 se vai diretamente para a angio-TC, porque o dímero D só serve para excluir quando a probabilidade é baixa e porque o corte sobe com a idade.'),
      conceptos: [
        {id: 'prob', txt: _('probabilidad clínica primero', 'clinical probability first', 'probabilidade clínica primeiro'), sin: _(['wells', 'probabilidad', 'pretest', 'previa'], ['wells', 'probability', 'pretest', 'pre-test'], ['wells', 'probabilidade', 'pré-teste', 'previa'])},
        {id: 'descartar', txt: _('el dímero D descarta, no confirma', 'D-dimer rules out, it does not confirm', 'o dímero D exclui, não confirma'), sin: _(['descart', 'negativo', 'sensib', 'no confirma'], ['rule out', 'negative', 'sensitiv', 'not confirm'], ['exclu', 'negativo', 'sensib', 'não confirma'])},
        {id: 'edad', txt: _('corte ajustado a la edad', 'age-adjusted cut-off', 'corte ajustado à idade'), sin: _(['edad', 'x 10', '× 10', 'ajustad', 'años'], ['age', 'x 10', '× 10', 'adjusted', 'years'], ['idade', 'x 10', '× 10', 'ajustad', 'anos'])},
        {id: 'perc', txt: _('PERC evita pruebas en probabilidad baja', 'PERC avoids testing at low probability', 'o PERC evita exames na probabilidade baixa'), sin: _(['perc', 'ninguna prueba', 'sin pruebas'], ['perc', 'no test', 'no testing'], ['perc', 'nenhum exame', 'sem exames'])}
      ]
    },
    wells: {
      tvp: {p: 3, t: _('Signos clínicos de trombosis venosa profunda', 'Clinical signs of deep vein thrombosis', 'Sinais clínicos de trombose venosa profunda')},
      alternativa: {p: 3, t: _('Un diagnóstico alternativo es menos probable que la TEP', 'An alternative diagnosis is less likely than PE', 'Um diagnóstico alternativo é menos provável do que a TEP')},
      fc: {p: 1.5, t: _('Frecuencia cardiaca mayor de 100 lpm', 'Heart rate above 100 bpm', 'Frequência cardíaca superior a 100 bpm')},
      inmov: {p: 1.5, t: _('Inmovilización de 3 días o más, o cirugía en las 4 semanas previas', 'Immobilisation for 3 days or more, or surgery in the previous 4 weeks', 'Imobilização de 3 dias ou mais, ou cirurgia nas 4 semanas anteriores')},
      previa: {p: 1.5, t: _('TEP o trombosis venosa profunda previas', 'Previous PE or deep vein thrombosis', 'TEP ou trombose venosa profunda prévias')},
      hemoptisis: {p: 1, t: _('Hemoptisis', 'Haemoptysis', 'Hemoptise')},
      cancer: {p: 1, t: _('Cáncer activo (en tratamiento o en los últimos 6 meses, o paliativo)', 'Active cancer (on treatment, within the last 6 months, or palliative)', 'Cancro ativo (em tratamento, nos últimos 6 meses ou paliativo)')}
    },
    /* PERC: la edad (≥ 50) y la saturación (< 95 %) salen de los deslizadores; el resto, de estas casillas */
    perc: {
      fc: _('Frecuencia cardiaca de 100 lpm o más', 'Heart rate of 100 bpm or more', 'Frequência cardíaca de 100 bpm ou mais'),
      edema: _('Edema unilateral de una pierna', 'Unilateral leg swelling', 'Edema unilateral de uma perna'),
      hemoptisis: _('Hemoptisis', 'Haemoptysis', 'Hemoptise'),
      cirugia: _('Cirugía o traumatismo en las 4 semanas previas', 'Surgery or trauma in the previous 4 weeks', 'Cirurgia ou traumatismo nas 4 semanas anteriores'),
      previa: _('TEP o trombosis venosa profunda previas', 'Previous PE or deep vein thrombosis', 'TEP ou trombose venosa profunda prévias'),
      hormonas: _('Tratamiento hormonal (anticonceptivos o terapia hormonal)', 'Hormone use (contraceptives or hormone therapy)', 'Tratamento hormonal (contracetivos ou terapia hormonal)')
    },
    decisiones: {
      nada: _('Ninguna prueba: probabilidad baja y PERC negativo', 'No testing: low probability and negative PERC', 'Nenhum exame: probabilidade baixa e PERC negativo'),
      descartado: _('TEP descartada sin imagen: dímero D por debajo del corte para su edad', 'PE ruled out without imaging: D-dimer below the cut-off for age', 'TEP excluída sem imagem: dímero D abaixo do corte para a idade'),
      angio: _('Angio-TC pulmonar', 'CT pulmonary angiography', 'Angio-TC pulmonar'),
      rx: _('Radiografía de tórax: si es normal, se descarta la TEP', 'Chest X-ray: if normal, PE is ruled out', 'Radiografia do tórax: se for normal, exclui-se a TEP')
    },
    sinWells: _('ningún criterio de Wells', 'no Wells criteria', 'nenhum critério de Wells'),
    casoDd: _('{0} años. Criterios de Wells: {1}. Dímero D: {2} μg/L (FEU).', '{0} years old. Wells criteria: {1}. D-dimer: {2} μg/L (FEU).', '{0} anos. Critérios de Wells: {1}. Dímero D: {2} μg/L (FEU).'),
    casoPerc: _('{0} años. Criterios de Wells: {1}. Saturación del 98 % y todos los criterios PERC negativos; aún no hay analítica.', '{0} years old. Wells criteria: {1}. Saturation 98 % and all PERC criteria negative; no blood tests yet.', '{0} anos. Critérios de Wells: {1}. Saturação de 98 % e todos os critérios PERC negativos; ainda não há análises.'),
    afirma: [
      {v: true, txt: _('Con una puntuación de Wells mayor de 4 (TEP probable), se pide directamente la angio-TC sin esperar al dímero D.', 'With a Wells score above 4 (PE likely), CT angiography is requested directly without waiting for the D-dimer.', 'Com uma pontuação de Wells superior a 4 (TEP provável), pede-se diretamente a angio-TC sem esperar pelo dímero D.'), por: _('Un dímero negativo no basta para descartar con probabilidad alta.', 'A negative D-dimer is not enough to rule out at high probability.', 'Um dímero negativo não basta para excluir com probabilidade alta.')},
      {v: true, txt: _('A partir de los 50 años, el corte del dímero D puede ser la edad × 10 μg/L.', 'From age 50, the D-dimer cut-off can be age × 10 μg/L.', 'A partir dos 50 anos, o corte do dímero D pode ser a idade × 10 μg/L.'), por: _('Es el corte ajustado a la edad del estudio ADJUST-PE (Righini et al., 2014).', 'It is the age-adjusted cut-off of the ADJUST-PE study (Righini et al., 2014).', 'É o corte ajustado à idade do estudo ADJUST-PE (Righini et al., 2014).')},
      {v: false, txt: _('Un dímero D elevado confirma la tromboembolia pulmonar.', 'A raised D-dimer confirms pulmonary embolism.', 'Um dímero D elevado confirma a tromboembolia pulmonar.'), por: _('Es muy sensible pero poco específico: sube en muchas situaciones.', 'It is very sensitive but not specific: it rises in many conditions.', 'É muito sensível mas pouco específico: sobe em muitas situações.')},
      {v: false, txt: _('PERC se puede aplicar a cualquier paciente, tenga la probabilidad que tenga.', 'PERC can be applied to any patient, whatever their probability.', 'O PERC pode aplicar-se a qualquer doente, seja qual for a probabilidade.'), por: _('Solo vale cuando la probabilidad clínica ya es baja.', 'It only applies when clinical probability is already low.', 'Só vale quando a probabilidade clínica já é baixa.')},
      {v: false, txt: _('Una radiografía de tórax normal descarta la tromboembolia pulmonar.', 'A normal chest X-ray rules out pulmonary embolism.', 'Uma radiografia do tórax normal exclui a tromboembolia pulmonar.'), por: _('Es frecuente que sea normal en la TEP; sirve para buscar otras causas.', 'It is often normal in PE; it helps to look for other causes.', 'É frequente ser normal na TEP; serve para procurar outras causas.')}
    ],
    preOps: [_('No: con el corte ajustado a su edad (800 μg/L), el dímero es negativo', 'No: with the cut-off adjusted to her age (800 μg/L), the D-dimer is negative', 'Não: com o corte ajustado à idade (800 μg/L), o dímero é negativo'), _('Sí: el dímero supera los 500 μg/L', 'Yes: the D-dimer is above 500 μg/L', 'Sim: o dímero ultrapassa os 500 μg/L'), _('Sí: a partir de los 75 años siempre hay que hacerla', 'Yes: from age 75 it must always be done', 'Sim: a partir dos 75 anos tem sempre de ser feita')],
    retos: {
      pre: {enun: _('Mujer de 80 años con disnea. Wells 3 puntos (TEP improbable) y dímero D de 650 μg/L. ¿Hace falta una angio-TC?', 'Woman aged 80 with breathlessness. Wells 3 points (PE unlikely) and D-dimer 650 μg/L. Is CT angiography needed?', 'Mulher de 80 anos com dispneia. Wells 3 pontos (TEP improvável) e dímero D de 650 μg/L. É precisa uma angio-TC?'),
        pistas: [_('Mira si el corte del dímero D cambia con la edad.', 'Check whether the D-dimer cut-off changes with age.', 'Veja se o corte do dímero D muda com a idade.')],
        sol: _('{0}.', '{0}.', '{0}.')},
      wells: {enun: _('¿Cuántos puntos de Wells suman estos criterios? {0}', 'How many Wells points do these criteria add up to? {0}', 'Quantos pontos de Wells somam estes critérios? {0}'),
        pistas: [_('TVP y «otro diagnóstico menos probable» valen 3; taquicardia, inmovilización y antecedentes, 1,5; hemoptisis y cáncer, 1.', 'DVT signs and “alternative diagnosis less likely” score 3; tachycardia, immobilisation and history, 1.5; haemoptysis and cancer, 1.', 'TVP e «outro diagnóstico menos provável» valem 3; taquicardia, imobilização e antecedentes, 1,5; hemoptise e cancro, 1.')],
        sol: _('Wells = {0}.', 'Wells = {0}.', 'Wells = {0}.')},
      corte: {enun: _('Paciente de {0} años con TEP improbable. ¿Cuál es su corte de dímero D ajustado a la edad, en μg/L?', 'A patient aged {0} with PE unlikely. What is their age-adjusted D-dimer cut-off, in μg/L?', 'Doente de {0} anos com TEP improvável. Qual é o corte do dímero D ajustado à idade, em μg/L?'),
        pistas: [_('Por encima de 50 años: edad × 10.', 'Above age 50: age × 10.', 'Acima dos 50 anos: idade × 10.')],
        sol: _('{0} × 10 = {1} μg/L.', '{0} × 10 = {1} μg/L.', '{0} × 10 = {1} μg/L.')},
      decision: {enun: _('{0} ¿Qué haces?', '{0} What do you do?', '{0} O que faz?'),
        pistas: [_('Suma Wells: más de 4, angio-TC; menos de 2 con PERC negativo, nada; si no, dímero D con el corte de su edad.', 'Add up Wells: above 4, CT angiography; below 2 with negative PERC, nothing; otherwise, D-dimer with the age cut-off.', 'Some Wells: mais de 4, angio-TC; menos de 2 com PERC negativo, nada; caso contrário, dímero D com o corte da idade.')],
        sol: _('{0}.', '{0}.', '{0}.')},
      afirma: {enun: _('¿Verdadero o falso? {0}', 'True or false? {0}', 'Verdadeiro ou falso? {0}'), pistas: [_('Primero la probabilidad clínica; después, el dímero D o la imagen.', 'First clinical probability; then D-dimer or imaging.', 'Primeiro a probabilidade clínica; depois, o dímero D ou a imagem.')], sol: _('{1}. {2}', '{1}. {2}', '{1}. {2}')}
    }
  },

  /* ── 3 · Dolor abdominal: escala de Alvarado y primera prueba ── */
  abdomen: {
    ciclo: {
      experimenta: _('Marca signos hasta cruzar cada tramo de la escala y cambia de adulto a niño o embarazada. Mira qué prueba se propone primero y por qué.', 'Tick findings until you cross each band of the score and switch between adult, child or pregnant patient. See which test is proposed first and why.', 'Marque sinais até atravessar cada faixa da escala e mude entre adulto, criança ou grávida. Veja que exame se propõe primeiro e porquê.'),
      explica: _('Explica qué mide la escala de Alvarado, por qué en niños y embarazadas se empieza por la ecografía y cuándo se pasa a la TC o a la RM.', 'Explain what the Alvarado score measures, why children and pregnant patients start with ultrasound and when you move on to CT or MRI.', 'Explique o que mede a escala de Alvarado, porque em crianças e grávidas se começa pela ecografia e quando se passa para a TC ou a RM.'),
      conceptos: [
        {id: 'escala', txt: _('la escala ordena la probabilidad', 'the score ranks the probability', 'a escala ordena a probabilidade'), sin: _(['alvarado', 'probabilidad', 'puntos', 'escala'], ['alvarado', 'probability', 'points', 'score'], ['alvarado', 'probabilidade', 'pontos', 'escala'])},
        {id: 'eco', txt: _('ecografía primero sin radiación', 'ultrasound first, no radiation', 'ecografia primeiro, sem radiação'), sin: _(['ecograf', 'radiaci', 'niño', 'embaraz'], ['ultrasound', 'radiation', 'child', 'pregnan'], ['ecograf', 'radiaç', 'criança', 'grávid'])},
        {id: 'tc', txt: _('TC en el adulto con dudas', 'CT in the adult with doubts', 'TC no adulto com dúvidas'), sin: _(['tc', 'tac', 'tomograf', 'adulto'], ['ct', 'tomograph', 'adult'], ['tc', 'tac', 'tomograf', 'adulto'])},
        {id: 'rm', txt: _('RM si la ecografía no aclara en el embarazo', 'MRI if ultrasound is inconclusive in pregnancy', 'RM se a ecografia não esclarecer na gravidez'), sin: _(['rm', 'resonancia', 'no concluy', 'no aclara'], ['mri', 'magnetic', 'inconclusive', 'non-diagnostic'], ['rm', 'ressonância', 'inconclusiv', 'não esclarece'])}
      ]
    },
    alvarado: {
      migracion: {p: 1, t: _('Dolor que migra a la fosa ilíaca derecha', 'Pain migrating to the right iliac fossa', 'Dor que migra para a fossa ilíaca direita')},
      anorexia: {p: 1, t: _('Anorexia', 'Anorexia', 'Anorexia')},
      nauseas: {p: 1, t: _('Náuseas o vómitos', 'Nausea or vomiting', 'Náuseas ou vómitos')},
      dolorFid: {p: 2, t: _('Dolor a la palpación en la fosa ilíaca derecha', 'Tenderness in the right iliac fossa', 'Dor à palpação na fossa ilíaca direita')},
      rebote: {p: 1, t: _('Signo de rebote', 'Rebound tenderness', 'Sinal de ressalto')},
      fiebre: {p: 1, t: _('Temperatura de 37,3 °C o más', 'Temperature of 37.3 °C or more', 'Temperatura de 37,3 °C ou mais')},
      leucocitosis: {p: 2, t: _('Leucocitosis (más de 10.000/μL)', 'Leucocytosis (above 10,000/μL)', 'Leucocitose (mais de 10 000/μL)')},
      desviacion: {p: 1, t: _('Desviación izquierda (neutrófilos por encima del 75 %)', 'Left shift (neutrophils above 75 %)', 'Desvio à esquerda (neutrófilos acima de 75 %)')}
    },
    categorias: {
      baja: _('Apendicitis poco probable (1 a 4 puntos)', 'Appendicitis unlikely (1 to 4 points)', 'Apendicite pouco provável (1 a 4 pontos)'),
      dudosa: _('Apendicitis posible (5 a 6 puntos)', 'Appendicitis possible (5 to 6 points)', 'Apendicite possível (5 a 6 pontos)'),
      probable: _('Apendicitis probable (7 a 8 puntos)', 'Appendicitis probable (7 to 8 points)', 'Apendicite provável (7 a 8 pontos)'),
      muy: _('Apendicitis muy probable (9 a 10 puntos)', 'Appendicitis very probable (9 to 10 points)', 'Apendicite muito provável (9 a 10 pontos)')
    },
    poblaciones: {adulto: _('Adulto', 'Adult', 'Adulto'), nino: _('Niño', 'Child', 'Criança'), embarazada: _('Embarazada', 'Pregnant', 'Grávida')},
    primera: {
      adulto: _('Si hace falta imagen: TC con contraste (la ecografía es una alternativa sin radiación).', 'If imaging is needed: contrast-enhanced CT (ultrasound is a radiation-free alternative).', 'Se for precisa imagem: TC com contraste (a ecografia é uma alternativa sem radiação).'),
      nino: _('Ecografía primero; TC o RM solo si no aclara.', 'Ultrasound first; CT or MRI only if inconclusive.', 'Ecografia primeiro; TC ou RM só se não esclarecer.'),
      embarazada: _('Ecografía primero; si no aclara, RM sin gadolinio.', 'Ultrasound first; if inconclusive, MRI without gadolinium.', 'Ecografia primeiro; se não esclarecer, RM sem gadolínio.')
    },
    pruebas: {
      eco: _('Ecografía', 'Ultrasound', 'Ecografia'),
      tcContraste: _('TC con contraste intravenoso', 'CT with intravenous contrast', 'TC com contraste intravenoso'),
      tcSin: _('TC sin contraste de baja dosis', 'Low-dose non-contrast CT', 'TC sem contraste de baixa dose'),
      rm: _('Resonancia magnética sin gadolinio', 'MRI without gadolinium', 'Ressonância magnética sem gadolínio')
    },
    pruebaCasos: [
      {k: 'eco', txt: _('Mujer de 45 años con dolor en el hipocondrio derecho, fiebre y signo de Murphy. Sospechas colecistitis aguda.', 'Woman aged 45 with right upper quadrant pain, fever and Murphy’s sign. You suspect acute cholecystitis.', 'Mulher de 45 anos com dor no hipocôndrio direito, febre e sinal de Murphy. Suspeita de colecistite aguda.')},
      {k: 'eco', txt: _('Niño de 9 años con dolor en la fosa ilíaca derecha y Alvarado de 6.', 'Boy aged 9 with right iliac fossa pain and an Alvarado score of 6.', 'Rapaz de 9 anos com dor na fossa ilíaca direita e Alvarado de 6.')},
      {k: 'rm', txt: _('Embarazada de 24 semanas con sospecha de apendicitis y una ecografía que no ha visto el apéndice.', 'Pregnant woman at 24 weeks with suspected appendicitis and an ultrasound that did not see the appendix.', 'Grávida de 24 semanas com suspeita de apendicite e uma ecografia que não viu o apêndice.')},
      {k: 'tcSin', txt: _('Hombre de 40 años con dolor lumbar cólico irradiado a la ingle y hematuria. Sospechas un cólico renal y quieres confirmar la litiasis.', 'Man aged 40 with colicky flank pain radiating to the groin and haematuria. You suspect renal colic and want to confirm the stone.', 'Homem de 40 anos com dor lombar em cólica irradiada para a virilha e hematúria. Suspeita de cólica renal e quer confirmar a litíase.')},
      {k: 'tcContraste', txt: _('Mujer de 78 años con fibrilación auricular y dolor abdominal intenso desproporcionado a la exploración. Sospechas isquemia mesentérica.', 'Woman aged 78 with atrial fibrillation and severe abdominal pain out of proportion to the examination. You suspect mesenteric ischaemia.', 'Mulher de 78 anos com fibrilhação auricular e dor abdominal intensa desproporcionada ao exame. Suspeita de isquemia mesentérica.')},
      {k: 'tcContraste', txt: _('Hombre de 62 años con dolor en la fosa ilíaca izquierda, fiebre y leucocitosis. Sospechas diverticulitis aguda.', 'Man aged 62 with left iliac fossa pain, fever and leucocytosis. You suspect acute diverticulitis.', 'Homem de 62 anos com dor na fossa ilíaca esquerda, febre e leucocitose. Suspeita de diverticulite aguda.')}
    ],
    afirma: [
      {v: true, txt: _('En un niño con sospecha de apendicitis, la primera prueba de imagen suele ser la ecografía.', 'In a child with suspected appendicitis, the first imaging test is usually ultrasound.', 'Numa criança com suspeita de apendicite, o primeiro exame de imagem costuma ser a ecografia.'), por: _('No radia y, si es concluyente, evita la TC.', 'It uses no radiation and, if conclusive, avoids CT.', 'Não irradia e, se for conclusiva, evita a TC.')},
      {v: true, txt: _('La escala de Alvarado va de 0 a 10 puntos.', 'The Alvarado score ranges from 0 to 10 points.', 'A escala de Alvarado vai de 0 a 10 pontos.'), por: _('Ocho elementos; dolor en la fosa ilíaca derecha y leucocitosis valen 2.', 'Eight items; right iliac fossa tenderness and leucocytosis score 2.', 'Oito elementos; dor na fossa ilíaca direita e leucocitose valem 2.')},
      {v: false, txt: _('En la embarazada, si la ecografía no aclara, se prefiere la TC a la RM.', 'In pregnancy, if ultrasound is inconclusive, CT is preferred to MRI.', 'Na grávida, se a ecografia não esclarecer, prefere-se a TC à RM.'), por: _('Se prefiere la RM, que no radia; el gadolinio se evita.', 'MRI is preferred because it does not irradiate; gadolinium is avoided.', 'Prefere-se a RM, que não irradia; evita-se o gadolínio.')},
      {v: false, txt: _('Una puntuación de Alvarado de 3 descarta la apendicitis.', 'An Alvarado score of 3 rules out appendicitis.', 'Uma pontuação de Alvarado de 3 exclui a apendicite.'), por: _('La hace poco probable, pero no la descarta: manda la evolución clínica.', 'It makes it unlikely but does not rule it out: the clinical course decides.', 'Torna-a pouco provável, mas não a exclui: manda a evolução clínica.')},
      {v: true, txt: _('Para confirmar una litiasis renal en el adulto se usa la TC sin contraste.', 'Non-contrast CT is used to confirm a kidney stone in adults.', 'Para confirmar uma litíase renal no adulto usa-se a TC sem contraste.'), por: _('El contraste puede ocultar los cálculos; se hace con baja dosis.', 'Contrast can hide stones; it is done at low dose.', 'O contraste pode ocultar os cálculos; faz-se com baixa dose.')}
    ],
    preOps: [_('Ecografía', 'Ultrasound', 'Ecografia'), _('TC abdominal con contraste', 'Contrast-enhanced abdominal CT', 'TC abdominal com contraste'), _('Radiografía simple de abdomen', 'Plain abdominal X-ray', 'Radiografia simples do abdómen')],
    retos: {
      pre: {enun: _('Embarazada de 20 semanas con dolor en la fosa ilíaca derecha y sospecha de apendicitis. ¿Cuál es la primera prueba de imagen?', 'Pregnant woman at 20 weeks with right iliac fossa pain and suspected appendicitis. What is the first imaging test?', 'Grávida de 20 semanas com dor na fossa ilíaca direita e suspeita de apendicite. Qual é o primeiro exame de imagem?'),
        pistas: [_('Busca la prueba que no radia y está disponible en urgencias.', 'Look for the test that does not irradiate and is available in the emergency department.', 'Procure o exame que não irradia e está disponível na urgência.')],
        sol: _('{0}.', '{0}.', '{0}.')},
      alvarado: {enun: _('¿Cuántos puntos de Alvarado suma este paciente? {0}', 'How many Alvarado points does this patient score? {0}', 'Quantos pontos de Alvarado soma este doente? {0}'),
        pistas: [_('Todo vale 1 salvo el dolor en la fosa ilíaca derecha y la leucocitosis, que valen 2.', 'Everything scores 1 except right iliac fossa tenderness and leucocytosis, which score 2.', 'Tudo vale 1 exceto a dor na fossa ilíaca direita e a leucocitose, que valem 2.')],
        sol: _('Alvarado = {0}.', 'Alvarado = {0}.', 'Alvarado = {0}.')},
      cat: {enun: _('Un paciente tiene {0} puntos en la escala de Alvarado. ¿Cómo se interpreta?', 'A patient scores {0} on the Alvarado scale. How is it interpreted?', 'Um doente tem {0} pontos na escala de Alvarado. Como se interpreta?'),
        pistas: [_('Tramos: 1 a 4, 5 a 6, 7 a 8 y 9 a 10.', 'Bands: 1 to 4, 5 to 6, 7 to 8 and 9 to 10.', 'Faixas: 1 a 4, 5 a 6, 7 a 8 e 9 a 10.')],
        sol: _('{0}.', '{0}.', '{0}.')},
      prueba: {enun: _('{0} ¿Qué prueba de imagen pides primero?', '{0} Which imaging test do you request first?', '{0} Que exame de imagem pede primeiro?'),
        pistas: [_('Piensa en radiación, en si el contraste ayuda o estorba y en quién es el paciente.', 'Think about radiation, whether contrast helps or hinders and who the patient is.', 'Pense na radiação, em se o contraste ajuda ou atrapalha e em quem é o doente.')],
        sol: _('{1}.', '{1}.', '{1}.')},
      afirma: {enun: _('¿Verdadero o falso? {0}', 'True or false? {0}', 'Verdadeiro ou falso? {0}'), pistas: [_('Repasa la escala y quién empieza por la ecografía.', 'Go over the score and who starts with ultrasound.', 'Reveja a escala e quem começa pela ecografia.')], sol: _('{1}. {2}', '{1}. {2}', '{1}. {2}')}
    }
  },

  /* ── 4 · Traumatismo craneal leve: regla canadiense de la TC craneal (Stiell et al., 2001) ──
     Se aplica a adultos con GCS 13 a 15 que perdieron el conocimiento, tienen amnesia o estuvieron desorientados tras el golpe. */
  neuro: {
    ciclo: {
      experimenta: _('Marca un hallazgo cada vez y mira si cae en riesgo alto o medio. Después marca la anticoagulación y fíjate en qué cambia.', 'Tick one finding at a time and see whether it falls into high or medium risk. Then tick anticoagulation and notice what changes.', 'Marque um achado de cada vez e veja se cai em risco alto ou médio. Depois marque a anticoagulação e repare no que muda.'),
      explica: _('Explica la diferencia entre los criterios de riesgo alto y los de riesgo medio, y por qué la regla no se aplica al paciente anticoagulado.', 'Explain the difference between the high-risk and medium-risk criteria, and why the rule does not apply to anticoagulated patients.', 'Explique a diferença entre os critérios de risco alto e os de risco médio, e porque a regra não se aplica ao doente anticoagulado.'),
      conceptos: [
        {id: 'alto', txt: _('riesgo alto: intervención neuroquirúrgica', 'high risk: neurosurgical intervention', 'risco alto: intervenção neurocirúrgica'), sin: _(['neuroquir', 'intervenc', 'riesgo alto', 'cirug'], ['neurosurg', 'intervention', 'high risk', 'surgery'], ['neurocir', 'intervenç', 'risco alto', 'cirurg'])},
        {id: 'medio', txt: _('riesgo medio: lesión en la TC', 'medium risk: injury on CT', 'risco médio: lesão na TC'), sin: _(['lesion', 'riesgo medio', 'amnesia', 'mecanismo'], ['injury', 'lesion', 'medium risk', 'amnesia', 'mechanism'], ['lesão', 'risco médio', 'amnésia', 'mecanismo'])},
        {id: 'excl', txt: _('exclusiones: anticoagulación', 'exclusions: anticoagulation', 'exclusões: anticoagulação'), sin: _(['anticoag', 'excluye', 'no se aplica', 'coagulopat'], ['anticoag', 'exclude', 'does not apply', 'coagulopath'], ['anticoag', 'exclui', 'não se aplica', 'coagulopat'])},
        {id: 'evitar', txt: _('evitar TC innecesarias', 'avoiding unnecessary CT', 'evitar TC desnecessárias'), sin: _(['innecesari', 'evitar', 'radiaci', 'sin tc'], ['unnecessary', 'avoid', 'radiation', 'no ct'], ['desnecessári', 'evitar', 'radiaç', 'sem tc'])}
      ]
    },
    items: {
      gcs: {g: 'alto', t: _('GCS menor de 15 a las 2 horas del golpe', 'GCS below 15 two hours after the injury', 'GCS inferior a 15 duas horas após o traumatismo')},
      fractura: {g: 'alto', t: _('Sospecha de fractura abierta o con hundimiento', 'Suspected open or depressed skull fracture', 'Suspeita de fratura aberta ou com afundamento')},
      base: {g: 'alto', t: _('Signos de fractura de la base (hemotímpano, ojos de mapache, otorraquia o rinorraquia, signo de Battle)', 'Signs of basal skull fracture (haemotympanum, raccoon eyes, CSF otorrhoea or rhinorrhoea, Battle’s sign)', 'Sinais de fratura da base (hemotímpano, olhos de guaxinim, otorráquia ou rinorráquia, sinal de Battle)')},
      vomitos: {g: 'alto', t: _('Dos o más vómitos', 'Two or more episodes of vomiting', 'Dois ou mais vómitos')},
      edad: {g: 'alto', t: _('65 años o más', 'Age 65 or over', '65 anos ou mais')},
      amnesia: {g: 'medio', t: _('Amnesia de 30 minutos o más de lo ocurrido antes del golpe', 'Amnesia for 30 minutes or more before the impact', 'Amnésia de 30 minutos ou mais do que aconteceu antes do traumatismo')},
      mecanismo: {g: 'medio', t: _('Mecanismo peligroso (peatón atropellado, salir despedido del vehículo, caída de más de 90 cm o de 5 escalones)', 'Dangerous mechanism (pedestrian struck, ejected from vehicle, fall from more than 3 feet or 5 stairs)', 'Mecanismo perigoso (peão atropelado, projetado do veículo, queda de mais de 90 cm ou de 5 degraus)')}
    },
    exclusiones: {
      anticoag: _('Toma anticoagulantes o tiene una coagulopatía', 'On anticoagulants or has a bleeding disorder', 'Toma anticoagulantes ou tem uma coagulopatia'),
      convulsion: _('Convulsión tras el traumatismo', 'Seizure after the injury', 'Convulsão após o traumatismo')
    },
    resultados: {
      alto: _('TC craneal: riesgo alto (posible intervención neuroquirúrgica)', 'Head CT: high risk (possible neurosurgical intervention)', 'TC craniana: risco alto (possível intervenção neurocirúrgica)'),
      medio: _('TC craneal: riesgo medio (posible lesión cerebral en la TC)', 'Head CT: medium risk (possible brain injury on CT)', 'TC craniana: risco médio (possível lesão cerebral na TC)'),
      no: _('No necesita TC según la regla', 'No CT needed according to the rule', 'Não precisa de TC segundo a regra'),
      noAplica: _('La regla no se aplica: sigue el protocolo de tu servicio', 'The rule does not apply: follow your service’s protocol', 'A regra não se aplica: siga o protocolo do seu serviço')
    },
    sinHallazgos: _('ningún otro hallazgo', 'no other findings', 'nenhum outro achado'),
    caso: _('Adulto con traumatismo craneal, pérdida de conciencia breve y GCS 15 a la llegada. Hallazgos: {0}.', 'Adult with head injury, brief loss of consciousness and GCS 15 on arrival. Findings: {0}.', 'Adulto com traumatismo craniano, perda de consciência breve e GCS 15 à chegada. Achados: {0}.'),
    afirma: [
      {v: true, txt: _('En la regla canadiense, tener 65 años o más es un criterio de riesgo alto.', 'In the Canadian rule, being 65 or older is a high-risk criterion.', 'Na regra canadiana, ter 65 anos ou mais é um critério de risco alto.'), por: _('Junto al GCS bajo a las 2 h, la sospecha de fractura y los vómitos repetidos.', 'Along with low GCS at 2 h, suspected fracture and repeated vomiting.', 'Juntamente com o GCS baixo às 2 h, a suspeita de fratura e os vómitos repetidos.')},
      {v: false, txt: _('La regla canadiense sirve también para el paciente que toma anticoagulantes.', 'The Canadian rule also applies to patients on anticoagulants.', 'A regra canadiana serve também para o doente que toma anticoagulantes.'), por: _('Es una exclusión del estudio original: no se puede usar para descartar la TC.', 'They were excluded from the original study: it cannot be used to avoid CT.', 'É uma exclusão do estudo original: não se pode usar para dispensar a TC.')},
      {v: true, txt: _('Un mecanismo peligroso es un criterio de riesgo medio.', 'A dangerous mechanism is a medium-risk criterion.', 'Um mecanismo perigoso é um critério de risco médio.'), por: _('Predice lesión en la TC, no necesariamente cirugía.', 'It predicts injury on CT, not necessarily surgery.', 'Prediz lesão na TC, não necessariamente cirurgia.')},
      {v: false, txt: _('Un solo vómito tras el golpe ya es criterio de TC según la regla canadiense.', 'A single episode of vomiting after the injury is already a CT criterion under the Canadian rule.', 'Um só vómito após o traumatismo já é critério de TC segundo a regra canadiana.'), por: _('El criterio son dos o más vómitos.', 'The criterion is two or more episodes.', 'O critério são dois ou mais vómitos.')},
      {v: true, txt: _('La regla se aplica a pacientes con GCS 13 a 15 que perdieron la conciencia, tienen amnesia o estuvieron desorientados.', 'The rule applies to patients with GCS 13 to 15 who lost consciousness, have amnesia or were disoriented.', 'A regra aplica-se a doentes com GCS 13 a 15 que perderam a consciência, têm amnésia ou estiveram desorientados.'), por: _('Son los criterios de inclusión de Stiell et al. (2001).', 'They are the inclusion criteria of Stiell et al. (2001).', 'São os critérios de inclusão de Stiell et al. (2001).')}
    ],
    preOps: [_('Sí: tener 65 años o más es un criterio de riesgo alto', 'Yes: being 65 or older is a high-risk criterion', 'Sim: ter 65 anos ou mais é um critério de risco alto'), _('No: GCS 15 y exploración normal', 'No: GCS 15 and normal examination', 'Não: GCS 15 e exame normal'), _('Solo si vomita dos veces', 'Only if he vomits twice', 'Só se vomitar duas vezes')],
    retos: {
      pre: {enun: _('Hombre de 70 años que perdió el conocimiento unos segundos tras una caída al mismo nivel. GCS 15 y exploración normal. ¿Necesita TC craneal?', 'Man aged 70 who lost consciousness for a few seconds after a fall from standing. GCS 15 and normal examination. Does he need a head CT?', 'Homem de 70 anos que perdeu a consciência alguns segundos após uma queda ao mesmo nível. GCS 15 e exame normal. Precisa de TC craniana?'),
        pistas: [_('Repasa los cinco criterios de riesgo alto: uno de ellos no depende de la exploración.', 'Go over the five high-risk criteria: one of them does not depend on the examination.', 'Reveja os cinco critérios de risco alto: um deles não depende do exame.')],
        sol: _('{0}.', '{0}.', '{0}.')},
      riesgo: {enun: _('{0} ¿Qué dice la regla canadiense?', '{0} What does the Canadian rule say?', '{0} O que diz a regra canadiana?'),
        pistas: [_('Primero las exclusiones; luego los cinco criterios de riesgo alto; luego los dos de riesgo medio.', 'First the exclusions; then the five high-risk criteria; then the two medium-risk ones.', 'Primeiro as exclusões; depois os cinco critérios de risco alto; depois os dois de risco médio.')],
        sol: _('{0}.', '{0}.', '{0}.')},
      criterio: {enun: _('¿Es un criterio de riesgo ALTO de la regla canadiense? {0}', 'Is this a HIGH-risk criterion of the Canadian rule? {0}', 'É um critério de risco ALTO da regra canadiana? {0}'),
        pistas: [_('Riesgo alto: GCS, fracturas, vómitos y edad. Riesgo medio: amnesia y mecanismo.', 'High risk: GCS, fractures, vomiting and age. Medium risk: amnesia and mechanism.', 'Risco alto: GCS, fraturas, vómitos e idade. Risco médio: amnésia e mecanismo.')],
        sol: _('{0}.', '{0}.', '{0}.')},
      afirma: {enun: _('¿Verdadero o falso? {0}', 'True or false? {0}', 'Verdadeiro ou falso? {0}'), pistas: [_('Repasa los criterios y las exclusiones de la regla.', 'Go over the criteria and exclusions of the rule.', 'Reveja os critérios e as exclusões da regra.')], sol: _('{1}. {2}', '{1}. {2}', '{1}. {2}')}
    }
  },

  /* ── 5 · Reglas de Ottawa (tobillo y pie) y NEXUS (columna cervical) ── */
  musculo: {
    ciclo: {
      experimenta: _('En Ottawa, marca la zona del dolor y después los puntos óseos. En NEXUS, quita criterios hasta que no haga falta imagen.', 'In Ottawa, tick the area of pain and then the bony points. In NEXUS, remove criteria until imaging is no longer needed.', 'Em Ottawa, marque a zona da dor e depois os pontos ósseos. Em NEXUS, retire critérios até deixar de ser precisa imagem.'),
      explica: _('Explica por qué en Ottawa hace falta dolor en una zona y además un punto óseo o no poder cargar, y por qué en NEXUS basta un solo criterio para pedir imagen.', 'Explain why Ottawa needs pain in an area plus a bony point or inability to bear weight, and why in NEXUS a single criterion is enough to request imaging.', 'Explique porque em Ottawa é preciso dor numa zona e além disso um ponto ósseo ou não conseguir apoiar, e porque em NEXUS basta um só critério para pedir imagem.'),
      conceptos: [
        {id: 'zona', txt: _('dolor en la zona maleolar o del mediopié', 'pain in the malleolar or midfoot zone', 'dor na zona maleolar ou do médio-pé'), sin: _(['maleol', 'mediopie', 'mediopié', 'zona'], ['malleol', 'midfoot', 'zone'], ['maleol', 'médio-pé', 'mediopé', 'zona'])},
        {id: 'oseo', txt: _('dolor óseo en puntos concretos', 'bone tenderness at specific points', 'dor óssea em pontos concretos'), sin: _(['palpaci', 'oseo', 'óseo', 'metatars', 'escafoides', 'navicular'], ['palpat', 'bone', 'metatars', 'navicular'], ['palpaç', 'ósse', 'metatars', 'escafoide', 'navicular'])},
        {id: 'carga', txt: _('no poder cargar peso', 'inability to bear weight', 'não conseguir apoiar o peso'), sin: _(['carga', 'pasos', 'apoyar', 'caminar'], ['weight', 'steps', 'bear', 'walk'], ['carga', 'passos', 'apoiar', 'caminhar'])},
        {id: 'nexus', txt: _('NEXUS: un criterio basta para pedir imagen', 'NEXUS: one criterion is enough for imaging', 'NEXUS: um critério basta para pedir imagem'), sin: _(['nexus', 'cualquier', 'un solo', 'basta'], ['nexus', 'any', 'single', 'enough'], ['nexus', 'qualquer', 'um só', 'basta'])}
      ]
    },
    ottawa: {
      maleolar: _('Dolor en la zona maleolar', 'Pain in the malleolar zone', 'Dor na zona maleolar'),
      lat: _('Dolor óseo en el borde posterior o la punta del maléolo externo (6 cm distales)', 'Bone tenderness at the posterior edge or tip of the lateral malleolus (distal 6 cm)', 'Dor óssea no bordo posterior ou na ponta do maléolo externo (6 cm distais)'),
      med: _('Dolor óseo en el borde posterior o la punta del maléolo interno (6 cm distales)', 'Bone tenderness at the posterior edge or tip of the medial malleolus (distal 6 cm)', 'Dor óssea no bordo posterior ou na ponta do maléolo interno (6 cm distais)'),
      mediopie: _('Dolor en el mediopié', 'Pain in the midfoot zone', 'Dor no médio-pé'),
      base5: _('Dolor óseo en la base del quinto metatarsiano', 'Bone tenderness at the base of the fifth metatarsal', 'Dor óssea na base do quinto metatarso'),
      navicular: _('Dolor óseo en el escafoides tarsiano', 'Bone tenderness at the navicular', 'Dor óssea no escafoide társico'),
      carga: _('No puede cargar peso ni dar 4 pasos, ni justo después ni en urgencias', 'Unable to bear weight and take 4 steps, both immediately and in the emergency department', 'Não consegue apoiar o peso nem dar 4 passos, nem logo a seguir nem na urgência')
    },
    resOttawa: {
      nada: _('Ninguna radiografía', 'No X-ray', 'Nenhuma radiografia'),
      tobillo: _('Radiografía de tobillo', 'Ankle X-ray', 'Radiografia do tornozelo'),
      pie: _('Radiografía de pie', 'Foot X-ray', 'Radiografia do pé'),
      ambas: _('Radiografía de tobillo y de pie', 'Ankle and foot X-rays', 'Radiografia do tornozelo e do pé')
    },
    nexus: {
      linea: _('Dolor a la palpación en la línea media posterior del cuello', 'Posterior midline cervical tenderness', 'Dor à palpação na linha média posterior do pescoço'),
      intox: _('Signos de intoxicación', 'Evidence of intoxication', 'Sinais de intoxicação'),
      alerta: _('Nivel de alerta alterado', 'Altered level of alertness', 'Nível de alerta alterado'),
      focal: _('Déficit neurológico focal', 'Focal neurological deficit', 'Défice neurológico focal'),
      distractor: _('Otra lesión dolorosa que distrae', 'Painful distracting injury', 'Outra lesão dolorosa que distrai')
    },
    modos: {ottawa: _('Tobillo y pie (Ottawa)', 'Ankle and foot (Ottawa)', 'Tornozelo e pé (Ottawa)'), nexus: _('Columna cervical (NEXUS)', 'Cervical spine (NEXUS)', 'Coluna cervical (NEXUS)')},
    sinHallazgos: _('sin otros hallazgos', 'no other findings', 'sem outros achados'),
    casoOttawa: _('Torcedura de tobillo hace una hora. Hallazgos: {0}.', 'Twisted ankle an hour ago. Findings: {0}.', 'Entorse do tornozelo há uma hora. Achados: {0}.'),
    casoNexus: _('Adulto tras un accidente de tráfico, con collarín. Hallazgos: {0}. ¿Necesita prueba de imagen de la columna cervical según NEXUS?', 'Adult after a road traffic collision, wearing a collar. Findings: {0}. Does he need cervical spine imaging according to NEXUS?', 'Adulto após um acidente de viação, com colar cervical. Achados: {0}. Precisa de exame de imagem da coluna cervical segundo NEXUS?'),
    afirma: [
      {v: true, txt: _('Según Ottawa, si el paciente no puede dar 4 pasos y le duele la zona maleolar, está indicada la radiografía de tobillo.', 'Under Ottawa, if the patient cannot take 4 steps and has malleolar pain, an ankle X-ray is indicated.', 'Segundo Ottawa, se o doente não consegue dar 4 passos e lhe dói a zona maleolar, está indicada a radiografia do tornozelo.'), por: _('No poder cargar peso cuenta igual que un punto óseo doloroso.', 'Inability to bear weight counts the same as a tender bony point.', 'Não conseguir apoiar conta o mesmo que um ponto ósseo doloroso.')},
      {v: false, txt: _('Según Ottawa, todo esguince de tobillo necesita radiografía.', 'Under Ottawa, every ankle sprain needs an X-ray.', 'Segundo Ottawa, toda a entorse do tornozelo precisa de radiografia.'), por: _('La regla existe precisamente para evitar radiografías innecesarias.', 'The rule exists precisely to avoid unnecessary X-rays.', 'A regra existe precisamente para evitar radiografias desnecessárias.')},
      {v: true, txt: _('El dolor en la base del quinto metatarsiano lleva a la radiografía de pie.', 'Tenderness at the base of the fifth metatarsal leads to a foot X-ray.', 'A dor na base do quinto metatarso leva à radiografia do pé.'), por: _('Es uno de los puntos de la zona del mediopié.', 'It is one of the points of the midfoot zone.', 'É um dos pontos da zona do médio-pé.')},
      {v: false, txt: _('En NEXUS hacen falta al menos dos criterios para pedir imagen cervical.', 'In NEXUS at least two criteria are needed to request cervical imaging.', 'Em NEXUS são precisos pelo menos dois critérios para pedir imagem cervical.'), por: _('Basta uno: solo se evita la imagen si los cinco son negativos.', 'One is enough: imaging is avoided only if all five are negative.', 'Basta um: só se evita a imagem se os cinco forem negativos.')},
      {v: true, txt: _('Una lesión dolorosa que distrae impide usar NEXUS para descartar la lesión cervical.', 'A painful distracting injury prevents using NEXUS to rule out cervical injury.', 'Uma lesão dolorosa que distrai impede usar NEXUS para excluir a lesão cervical.'), por: _('Puede enmascarar el dolor cervical.', 'It can mask neck pain.', 'Pode mascarar a dor cervical.')}
    ],
    preOps: [_('No hace falta según Ottawa', 'Not needed according to Ottawa', 'Não é precisa segundo Ottawa'), _('Sí, siempre en un esguince', 'Yes, always in a sprain', 'Sim, sempre numa entorse'), _('Sí, porque cojea', 'Yes, because he is limping', 'Sim, porque coxeia')],
    retos: {
      pre: {enun: _('Esguince de tobillo: dolor en la zona maleolar, cojea pero da 4 pasos y no hay dolor óseo a la palpación. ¿Radiografía?', 'Ankle sprain: pain in the malleolar zone, limping but able to take 4 steps, no bone tenderness. X-ray?', 'Entorse do tornozelo: dor na zona maleolar, coxeia mas dá 4 passos e não há dor óssea à palpação. Radiografia?'),
        pistas: [_('Cojear no es lo mismo que no poder cargar peso.', 'Limping is not the same as being unable to bear weight.', 'Coxear não é o mesmo que não conseguir apoiar o peso.')],
        sol: _('{0}.', '{0}.', '{0}.')},
      ottawa: {enun: _('{0} ¿Qué radiografía pides según Ottawa?', '{0} Which X-ray do you request according to Ottawa?', '{0} Que radiografia pede segundo Ottawa?'),
        pistas: [_('Tobillo: zona maleolar + maléolo doloroso o no cargar. Pie: mediopié + base del 5.º metatarsiano, escafoides o no cargar.', 'Ankle: malleolar zone + tender malleolus or no weight bearing. Foot: midfoot + base of 5th metatarsal, navicular or no weight bearing.', 'Tornozelo: zona maleolar + maléolo doloroso ou não apoiar. Pé: médio-pé + base do 5.º metatarso, escafoide ou não apoiar.')],
        sol: _('{0}.', '{0}.', '{0}.')},
      nexus: {enun: _('{0}', '{0}', '{0}'),
        pistas: [_('Basta un criterio positivo para pedir imagen.', 'A single positive criterion is enough to request imaging.', 'Basta um critério positivo para pedir imagem.')],
        sol: _('{0}.', '{0}.', '{0}.')},
      afirma: {enun: _('¿Verdadero o falso? {0}', 'True or false? {0}', 'Verdadeiro ou falso? {0}'), pistas: [_('Repasa la lógica de cada regla: zona + punto en Ottawa; cualquier criterio en NEXUS.', 'Go over the logic of each rule: zone + point in Ottawa; any criterion in NEXUS.', 'Reveja a lógica de cada regra: zona + ponto em Ottawa; qualquer critério em NEXUS.')], sol: _('{1}. {2}', '{1}. {2}', '{1}. {2}')}
    }
  },

  /* ── 6 · Síndrome aórtico agudo: ADD-RS y dímero D (ADvISED), y probabilidad tras la prueba (teorema de Bayes) ── */
  vascular: {
    ciclo: {
      experimenta: _('En ADD-RS, marca dos hallazgos del mismo grupo y luego de grupos distintos. En Bayes, deja la prueba igual y cambia solo la probabilidad previa.', 'In ADD-RS, tick two findings from the same group and then from different groups. In Bayes, keep the test the same and change only the pre-test probability.', 'Em ADD-RS, marque dois achados do mesmo grupo e depois de grupos diferentes. Em Bayes, deixe o exame igual e mude só a probabilidade prévia.'),
      explica: _('Explica por qué la ADD-RS cuenta grupos y no hallazgos, cuándo el dímero D permite descartar sin imagen y por qué la misma prueba da resultados distintos según la probabilidad previa.', 'Explain why the ADD-RS counts groups rather than findings, when the D-dimer allows ruling out without imaging and why the same test gives different results depending on pre-test probability.', 'Explique porque a ADD-RS conta grupos e não achados, quando o dímero D permite excluir sem imagem e porque o mesmo exame dá resultados diferentes segundo a probabilidade prévia.'),
      conceptos: [
        {id: 'grupos', txt: _('la ADD-RS cuenta grupos', 'the ADD-RS counts groups', 'a ADD-RS conta grupos'), sin: _(['grupo', 'categor', 'add-rs', 'addrs'], ['group', 'categor', 'add-rs', 'addrs'], ['grupo', 'categor', 'add-rs', 'addrs'])},
        {id: 'dimero', txt: _('dímero D para descartar con riesgo bajo', 'D-dimer to rule out at low risk', 'dímero D para excluir com risco baixo'), sin: _(['dimero', 'dímero', '500', 'descart'], ['d-dimer', 'dimer', '500', 'rule out'], ['dímero', 'dimero', '500', 'exclu'])},
        {id: 'previa', txt: _('la probabilidad previa cambia el resultado', 'pre-test probability changes the result', 'a probabilidade prévia muda o resultado'), sin: _(['previa', 'pretest', 'prevalencia', 'bayes'], ['pre-test', 'pretest', 'prevalence', 'bayes'], ['prévia', 'pré-teste', 'prevalência', 'bayes'])},
        {id: 'cv', txt: _('cocientes de probabilidad', 'likelihood ratios', 'razões de verosimilhança'), sin: _(['cociente', 'likelihood', 'cp+', 'sensib', 'especif'], ['likelihood', 'lr+', 'ratio', 'sensitiv', 'specific'], ['razão', 'verosimil', 'rv+', 'sensib', 'especif'])}
      ]
    },
    grupos: {
      condiciones: {t: _('Condiciones de riesgo alto', 'High-risk conditions', 'Condições de risco alto'), items: {
        marfan: _('Síndrome de Marfan u otra conectivopatía', 'Marfan syndrome or other connective tissue disease', 'Síndrome de Marfan ou outra doença do tecido conjuntivo'),
        familia: _('Antecedente familiar de enfermedad aórtica', 'Family history of aortic disease', 'Antecedente familiar de doença aórtica'),
        valvula: _('Valvulopatía aórtica conocida', 'Known aortic valve disease', 'Valvulopatia aórtica conhecida'),
        aneurisma: _('Aneurisma de aorta torácica conocido o manipulación aórtica reciente', 'Known thoracic aortic aneurysm or recent aortic manipulation', 'Aneurisma da aorta torácica conhecido ou manipulação aórtica recente')}},
      dolor: {t: _('Características del dolor de riesgo alto', 'High-risk pain features', 'Características da dor de risco alto'), items: {
        brusco: _('Dolor de inicio brusco', 'Abrupt onset of pain', 'Dor de início súbito'),
        intenso: _('Dolor muy intenso', 'Severe pain intensity', 'Dor muito intensa'),
        desgarro: _('Dolor desgarrador o lacerante', 'Ripping or tearing pain', 'Dor dilacerante ou lancinante')}},
      exploracion: {t: _('Hallazgos de la exploración de riesgo alto', 'High-risk examination features', 'Achados do exame de risco alto'), items: {
        pulso: _('Déficit de pulso o diferencia de presión entre brazos', 'Pulse deficit or blood pressure difference between arms', 'Défice de pulso ou diferença de pressão entre braços'),
        focal: _('Déficit neurológico focal junto al dolor', 'Focal neurological deficit with the pain', 'Défice neurológico focal juntamente com a dor'),
        soplo: _('Soplo nuevo de insuficiencia aórtica junto al dolor', 'New aortic regurgitation murmur with the pain', 'Sopro novo de insuficiência aórtica juntamente com a dor'),
        shock: _('Hipotensión o shock', 'Hypotension or shock', 'Hipotensão ou choque')}}
    },
    decisiones: {
      descartado: _('Se puede descartar sin imagen: ADD-RS de 0 o 1 y dímero D por debajo de 500 ng/mL', 'It can be ruled out without imaging: ADD-RS 0 or 1 and D-dimer below 500 ng/mL', 'Pode excluir-se sem imagem: ADD-RS de 0 ou 1 e dímero D abaixo de 500 ng/mL'),
      angio: _('Angio-TC de aorta', 'CT aortography', 'Angio-TC da aorta')
    },
    modos: {addrs: _('ADD-RS y dímero D', 'ADD-RS and D-dimer', 'ADD-RS e dímero D'), bayes: _('Probabilidad tras la prueba', 'Post-test probability', 'Probabilidade pós-teste')},
    sinHallazgos: _('ningún hallazgo de riesgo', 'no risk findings', 'nenhum achado de risco'),
    casoAdd: _('Paciente con dolor torácico. Hallazgos: {0}. ¿Cuántos puntos tiene en la ADD-RS?', 'A patient with chest pain. Findings: {0}. What is their ADD-RS score?', 'Doente com dor torácica. Achados: {0}. Quantos pontos tem na ADD-RS?'),
    advTxt: _('Dolor torácico con ADD-RS de {0} y dímero D de {1} ng/mL. Según ADvISED, ¿se puede descartar el síndrome aórtico agudo sin imagen?', 'Chest pain with ADD-RS {0} and D-dimer {1} ng/mL. According to ADvISED, can acute aortic syndrome be ruled out without imaging?', 'Dor torácica com ADD-RS de {0} e dímero D de {1} ng/mL. Segundo o ADvISED, pode excluir-se a síndrome aórtica aguda sem imagem?'),
    resultado: {pos: _('positivo', 'positive', 'positivo'), neg: _('negativo', 'negative', 'negativo')},
    bayesTxt: _('Probabilidad previa del {0} %. Una prueba con sensibilidad del {1} % y especificidad del {2} % da un resultado {3}.', 'Pre-test probability of {0} %. A test with {1} % sensitivity and {2} % specificity gives a {3} result.', 'Probabilidade prévia de {0} %. Um exame com sensibilidade de {1} % e especificidade de {2} % dá um resultado {3}.'),
    afirma: [
      {v: true, txt: _('La ADD-RS suma un punto por cada grupo con algún hallazgo, hasta un máximo de 3.', 'The ADD-RS adds one point for each group with any finding, up to a maximum of 3.', 'A ADD-RS soma um ponto por cada grupo com algum achado, até um máximo de 3.'), por: _('Dos hallazgos del mismo grupo siguen valiendo 1 punto.', 'Two findings from the same group still score 1 point.', 'Dois achados do mesmo grupo continuam a valer 1 ponto.')},
      {v: false, txt: _('Con una ADD-RS de 2 o más, un dímero D negativo descarta el síndrome aórtico agudo.', 'With an ADD-RS of 2 or more, a negative D-dimer rules out acute aortic syndrome.', 'Com uma ADD-RS de 2 ou mais, um dímero D negativo exclui a síndrome aórtica aguda.'), por: _('En ADvISED, el descarte con dímero D es solo para ADD-RS de 0 o 1.', 'In ADvISED, ruling out with D-dimer is only for ADD-RS 0 or 1.', 'No ADvISED, a exclusão com dímero D é só para ADD-RS de 0 ou 1.')},
      {v: true, txt: _('Con la misma prueba, cuanto mayor es la probabilidad previa, mayor es la probabilidad tras un resultado positivo.', 'With the same test, the higher the pre-test probability, the higher the probability after a positive result.', 'Com o mesmo exame, quanto maior for a probabilidade prévia, maior é a probabilidade após um resultado positivo.'), por: _('Es el teorema de Bayes: el cociente de probabilidad multiplica las odds previas.', 'It is Bayes’ theorem: the likelihood ratio multiplies the pre-test odds.', 'É o teorema de Bayes: a razão de verosimilhança multiplica as odds prévias.')},
      {v: false, txt: _('La sensibilidad de una prueba es la probabilidad de estar enfermo si la prueba es positiva.', 'A test’s sensitivity is the probability of having the disease if the test is positive.', 'A sensibilidade de um exame é a probabilidade de estar doente se o exame for positivo.'), por: _('Eso es el valor predictivo positivo; la sensibilidad es la probabilidad de dar positivo estando enfermo.', 'That is the positive predictive value; sensitivity is the probability of a positive result in someone with the disease.', 'Isso é o valor preditivo positivo; a sensibilidade é a probabilidade de dar positivo estando doente.')},
      {v: true, txt: _('El síndrome aórtico agudo se diagnostica con frecuencia de forma tardía porque se confunde con otras causas de dolor torácico.', 'Acute aortic syndrome is often diagnosed late because it is mistaken for other causes of chest pain.', 'A síndrome aórtica aguda é com frequência diagnosticada tardiamente porque se confunde com outras causas de dor torácica.'), por: _('Es la conclusión de la revisión de Salmasi et al. (2020) de la bibliografía de la guía.', 'It is the conclusion of the Salmasi et al. (2020) review in the course bibliography.', 'É a conclusão da revisão de Salmasi et al. (2020) da bibliografia do guia.')}
    ],
    preOps: [_('Un 50 %', 'About 50 %', 'Cerca de 50 %'), _('Un 90 %', 'About 90 %', 'Cerca de 90 %'), _('Un 10 %', 'About 10 %', 'Cerca de 10 %')],
    retos: {
      pre: {enun: _('Una prueba con sensibilidad del 90 % y especificidad del 90 % da positivo en un paciente cuya probabilidad previa era del 10 %. ¿Qué probabilidad tiene ahora de estar enfermo?', 'A test with 90 % sensitivity and 90 % specificity is positive in a patient whose pre-test probability was 10 %. What is the probability of disease now?', 'Um exame com sensibilidade de 90 % e especificidade de 90 % dá positivo num doente cuja probabilidade prévia era de 10 %. Que probabilidade tem agora de estar doente?'),
        pistas: [_('Imagina 100 pacientes: 10 enfermos y 90 sanos. ¿Cuántos positivos hay en cada grupo?', 'Imagine 100 patients: 10 with the disease and 90 without. How many positives are there in each group?', 'Imagine 100 doentes: 10 doentes e 90 saudáveis. Quantos positivos há em cada grupo?')],
        sol: _('{0}: 9 verdaderos positivos y 9 falsos positivos.', '{0}: 9 true positives and 9 false positives.', '{0}: 9 verdadeiros positivos e 9 falsos positivos.')},
      addrs: {enun: _('{0}', '{0}', '{0}'),
        pistas: [_('Un punto por grupo (condiciones, dolor, exploración), no por hallazgo.', 'One point per group (conditions, pain, examination), not per finding.', 'Um ponto por grupo (condições, dor, exame), não por achado.')],
        sol: _('ADD-RS = {0}.', 'ADD-RS = {0}.', 'ADD-RS = {0}.')},
      advised: {enun: _('{0}', '{0}', '{0}'),
        pistas: [_('Solo con ADD-RS de 0 o 1 y dímero D por debajo de 500 ng/mL.', 'Only with ADD-RS 0 or 1 and D-dimer below 500 ng/mL.', 'Só com ADD-RS de 0 ou 1 e dímero D abaixo de 500 ng/mL.')],
        sol: _('{0}.', '{0}.', '{0}.')},
      postest: {enun: _('{0} ¿Qué probabilidad de enfermedad tiene ahora, en %?', '{0} What is the probability of disease now, in %?', '{0} Que probabilidade de doença tem agora, em %?'),
        pistas: [_('Odds previas = p ÷ (1 − p); CP+ = S ÷ (1 − E) y CP− = (1 − S) ÷ E; odds tras la prueba = odds previas × CP; p = odds ÷ (1 + odds).', 'Pre-test odds = p ÷ (1 − p); LR+ = Se ÷ (1 − Sp) and LR− = (1 − Se) ÷ Sp; post-test odds = pre-test odds × LR; p = odds ÷ (1 + odds).', 'Odds prévias = p ÷ (1 − p); RV+ = S ÷ (1 − E) e RV− = (1 − S) ÷ E; odds pós-teste = odds prévias × RV; p = odds ÷ (1 + odds).')],
        sol: _('Cociente de probabilidad {0}; probabilidad tras la prueba {1} %.', 'Likelihood ratio {0}; post-test probability {1} %.', 'Razão de verosimilhança {0}; probabilidade pós-teste {1} %.')},
      postOM: {enun: _('{0} ¿Qué probabilidad de enfermedad tiene ahora?', '{0} What is the probability of disease now?', '{0} Que probabilidade de doença tem agora?'),
        pistas: [_('Tres opciones salen de errores típicos: confundir la sensibilidad con el valor predictivo, olvidar la probabilidad previa o usar el cociente del resultado contrario.', 'Three options come from typical mistakes: confusing sensitivity with predictive value, ignoring the pre-test probability or using the likelihood ratio of the opposite result.', 'Três opções resultam de erros típicos: confundir a sensibilidade com o valor preditivo, ignorar a probabilidade prévia ou usar a razão do resultado contrário.')],
        sol: _('{0} %.', '{0} %.', '{0} %.')},
      afirma: {enun: _('¿Verdadero o falso? {0}', 'True or false? {0}', 'Verdadeiro ou falso? {0}'), pistas: [_('Repasa cómo se cuenta la ADD-RS y qué hace la probabilidad previa.', 'Go over how the ADD-RS is counted and what pre-test probability does.', 'Reveja como se conta a ADD-RS e o que faz a probabilidade prévia.')], sol: _('{1}. {2}', '{1}. {2}', '{1}. {2}')}
    }
  }
};
