# umh3648 · Diagnóstico por imagen

Seis laboratorios interactivos y un simulacro de examen para la asignatura 3648 del Máster Universitario en Medicina de Urgencias-Emergencias (UMH). Un solo fichero (`index.html`) que funciona en el navegador, sin cuenta y sin clave de IA. En español, inglés y portugués.

**Usar la app:** https://campusia-mastermedurgencias.github.io/umh3648/

> **Para aprender, no para decidir sobre pacientes.** Los casos son ficticios, las dosis son valores medios publicados y las reglas, esquemas docentes. No sirve para decidir sobre pacientes reales ni debe contener datos de pacientes. Es una iniciativa de innovación docente, no una web oficial del máster.

## Qué hace

Cada laboratorio sigue el mismo ciclo: **predice**, **experimenta**, **explica** y **practica** con retos que genera y corrige el código. Hay uno por cada unidad de la guía.

| Laboratorio | Simulador | Fuente |
|---|---|---|
| Radiación, embarazo y contraste | Dosis efectiva de cada prueba, radiografías de tórax y días de fondo equivalentes, dosis fetal frente a 50 mGy y riesgo renal del contraste yodado | Mettler et al. (2008); ACOG (2017); ESUR (van der Molen et al., 2018) |
| Tromboembolia pulmonar | Wells, PERC y dímero D ajustado a la edad: ninguna prueba, descarte o angio-TC | Wells et al. (2000); Kline et al. (2004); Righini et al. (2014) |
| Dolor abdominal | Escala de Alvarado y primera prueba en el adulto, el niño y la embarazada | Alvarado (1986) |
| Traumatismo craneal leve | Regla canadiense de la TC craneal: riesgo alto, medio, ninguna TC o regla no aplicable | Stiell et al. (2001) |
| Tobillo y cuello | Reglas de Ottawa para tobillo y pie, y criterios NEXUS | Stiell et al. (1993); Hoffman et al. (2000) |
| Síndrome aórtico agudo | ADD-RS con dímero D, y probabilidad tras la prueba con sensibilidad, especificidad y cocientes de probabilidad | Rogers et al. (2011); Nazerian et al. (2018); Fagan (1975); Salmasi et al. (2020) |

El **simulacro** sigue las reglas de la guía: preguntas de cuatro opciones con una sola válida, −0,25 por fallo y 0 en blanco. La guía no fija el número de preguntas; la app usa 30. El examen pesa el 60 % de la nota y la evaluación continua (foros y seminarios), el 40 %. No es el examen oficial ni usa sus preguntas.

## Contenido y revisión

La guía de la UMH (curso 2026-27) no publica resultados de aprendizaje. La app usa como tales, copiados literalmente, su objetivo y tres de sus competencias (6138, 6140 y 6131). **Temas, casos, dosis, retos, pistas y textos son propuestas pendientes de revisión por el profesorado.** El panel del profesorado permite descargar `labs.json`, corregirlo y volver a cargarlo.

## IA y privacidad

La IA es opcional. Con la clave del estudiante se activa un tutor socrático inspirado en Kestin et al. (2025, doi:10.1038/s41598-025-97652-6); el código elimina las frases que revelan la respuesta. Todo se guarda en el navegador. Solo con el tutor sale hacia el proveedor el reto y lo que se escribe, con los datos personales enmascarados y tras un aviso.

## Límites

- Las dosis efectivas son valores medios en adultos y las dosis fetales, los máximos de la tabla de ACOG; cada equipo y cada paciente dan cifras distintas.
- El algoritmo de la tromboembolia es una simplificación docente: PERC se aplica solo con Wells por debajo de 2.
- La app no enseña a leer imágenes radiológicas: trabaja la indicación, la seguridad y la probabilidad.
- No se ha probado con estudiantes ni con claves de IA reales.

## Desarrollo

```bash
python3 build.py
node tests/nucleo_test.cjs && node tests/retos_test.cjs
python3 tests/smoke_test.py      # necesita Playwright; axe-core opcional
```

## Autoría

- Fernando Borrás Rocher ([0000-0002-5519-4573](https://orcid.org/0000-0002-5519-4573)), Universidad Miguel Hernández de Elche
- Luis Manuel Hernández Blasco ([0000-0001-7484-2452](https://orcid.org/0000-0001-7484-2452)), Universidad Miguel Hernández de Elche
- Juan José Arenas Jiménez ([0000-0002-5044-0173](https://orcid.org/0000-0002-5044-0173)), Universidad Miguel Hernández de Elche
- Elena García Garrigós ([0000-0001-7903-8113](https://orcid.org/0000-0001-7903-8113)), Universidad Miguel Hernández de Elche
- Francisco Manuel Ardoy Ibáñez (ORCID pendiente), Universidad Miguel Hernández de Elche

## Investigación

La app no produce por sí sola evidencia publicable. Para publicar resultados hacen falta la aprobación del OEP de la UMH, consentimiento informado y, idealmente, un prerregistro en OSF.

## Licencia

MIT. Véase `LICENSE`.
