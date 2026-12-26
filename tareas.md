# Tareas de Techtree

Pizarra de trabajo. Las fases terminadas se eliminan de aquí y quedan en [CHANGELOG.md](CHANGELOG.md).

## Dónde estamos (leer primero)

- **Enciclopedia:** el estado fase a fase está en [enciclopedia/PROGRESO.md](enciclopedia/PROGRESO.md) (generado), la lista de artículos de cada fase en [enciclopedia/PLAN.md](enciclopedia/PLAN.md) y las fases reservadas por cada agente en [enciclopedia/EN-CURSO.md](enciclopedia/EN-CURSO.md). Cómo tomar, trabajar y cerrar una fase: [AGENTS.md](AGENTS.md), «Trabajo por fases y en paralelo».
- **Siguiente fase de la enciclopedia:** la primera sin marcar en `PROGRESO.md` que no esté reservada.

## Fases pendientes

Objetivo declarado por el propietario: entre 80 y 200 veces el tamaño de la 0.1.0 (70.000–180.000 avances). Estado: 5.599 avances revisados (×6,4) y 12.866 importados de Wikidata sin revisar (total ×21); F1 y F1b terminadas. Ritmo realista de redacción revisada: 1.500–2.500 avances por sesión de trabajo.

- **F2 · Fichas completas.** Hecho en 0.19.0: imagen de Commons con autor y licencia, fuentes automáticas (Wikipedia y Wikidata), lugar de origen y 25 grupos de inventos independientes. Falta: emparejar los 4.200 avances revisados que aún no tienen elemento de Wikidata, referencias bibliográficas propias por avance y rango de incertidumbre de las fechas.
- **F3 · Enciclopedia.** Plan en [enciclopedia/PLAN.md](enciclopedia/PLAN.md): 12 bloques y 138 fases de unas 45.000 palabras (una por sesión), 5.560 artículos, ≈ 5,8 millones de palabras. Bloques 0 (infraestructura) y 1 (temas transversales, E01) terminados; bloque 2 (Paleolítico) terminado: E02 (0.23.0), E03 (0.24.0), E04 (0.25.0), E05 (0.26.0), E06 (0.27.0), E07 (0.28.0) y E08 (0.29.0); bloque 3 en marcha con E09 (0.30.0) y E10 (0.31.0). Siguiente: E11.
  - Bloque 2 · Paleolítico: E02–E08 (terminado).
  - Bloque 3 · Neolítico y Calcolítico: E11–E17 (E09 y E10 hechas).
  - Bloque 4 · Edades del Bronce y del Hierro: E18–E26.
  - Bloque 5 · Antigüedad clásica: E27–E34.
  - Bloque 6 · Edad Media: E35–E41.
  - Bloque 7 · Edad Moderna: E42–E51.
  - Bloque 8 · Primera Revolución Industrial: E52–E70.
  - Bloque 9 · Segunda Revolución Industrial: E71–E97.
  - Bloque 10 · Posguerra y era atómica: E98–E123.
  - Bloque 11 · Era digital: E124–E137.
  - Después: diagramas interactivos, animaciones y páginas de ámbito, periodo y persona.
- **F4 · Escala (segunda parte).** Hecha la carga progresiva de textos. Falta: Datos en teselas por tiempo y ámbito con carga progresiva, índice de búsqueda precompilado y disposición calculada en la compilación. Importación asistida desde Wikidata, marcada como «sin revisar» hasta su verificación.
- **F5 · Idiomas del contenido.** Estructura `i18n/` lista; falta traducir. Nombres y resúmenes en catalán, inglés, francés, alemán, portugués e italiano; después chino, japonés, hindi, ruso y árabe.
- **F6 · Enlace con Historicmap.** Botón en cada proyecto que abre el otro en la misma fecha (`#y=`), y regla temporal compartida.
- **F7 · Base para el videojuego.** Ampliar el esquema SQLite con eras jugables, costes, efectos y agrupación de avances en «tecnologías» investigables.

## Comprobaciones pendientes

- Capa de Wikidata: revisar por lotes (traducir descripciones en inglés, asignar ámbito propio y requisitos reales) y pasar a revisados los avances que lo merezcan.
- Vistas alternativas: probarlas en móvil y con `?stress=` (están pensadas para el corpus real; con millones de elementos la radial, el cono y los estratos dibujan en 2D y pueden ir lentos). En las vistas 3D falta el gesto de pellizco.
- Mapa del mundo: solo 880 avances revisados tienen lugar (762 deducidos del texto); ampliar el nomenclátor y revisar los lugares deducidos.
- Emparejamientos automáticos con Wikipedia: revisar los dudosos (los avances con nombres genéricos pueden apuntar a un artículo más amplio).
- Ampliar los resúmenes demasiado breves (unos 730 de menos de 24 caracteres).

- Medir fotogramas por segundo en una GPU real con `?stress=1000000` (en el entorno de desarrollo solo había WebGL por software).
- Revisar en móvil el gesto de pellizco y la ficha.
- Enciclopedia: comprobar en un navegador real la carga de créditos de Commons (en el entorno de pruebas la API no responde) y las voces disponibles en cada sistema.
- Revisión de fechas del corpus contra fuentes, ámbito por ámbito (F2).
