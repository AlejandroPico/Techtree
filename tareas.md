# Tareas de Techtree

Pizarra de trabajo. Las fases terminadas se eliminan de aquí y quedan en [CHANGELOG.md](CHANGELOG.md).

## Fases pendientes

Objetivo declarado por el propietario: entre 80 y 200 veces el tamaño de la 0.1.0 (70.000–180.000 avances). Estado: 5.599 avances revisados (×6,4) y 12.866 importados de Wikidata sin revisar (total ×21); F1 y F1b terminadas. Ritmo realista de redacción revisada: 1.500–2.500 avances por sesión de trabajo.

- **F2 · Fichas completas.** Hecho en 0.19.0: imagen de Commons con autor y licencia, fuentes automáticas (Wikipedia y Wikidata), lugar de origen y 25 grupos de inventos independientes. Falta: emparejar los 4.200 avances revisados que aún no tienen elemento de Wikidata, referencias bibliográficas propias por avance y rango de incertidumbre de las fechas.
- **F3 · Enciclopedia.** Plan completo en [enciclopedia/PLAN.md](enciclopedia/PLAN.md): 152 fases por época y grupo de ámbitos, 5.560 artículos en tres niveles (≈ 5,8 millones de palabras). Hecha E00 (infraestructura, lector en voz alta y tipografía) y el artículo piloto «Percusión con percutor duro» (E02). Siguiente: el resto de E02 (Paleolítico · Piedra, fuego y subsistencia) y E01 (temas transversales). Más adelante: diagramas interactivos y animaciones, y páginas de ámbito, de periodo y de persona.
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
