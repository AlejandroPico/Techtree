# Tareas de Techtree

Pizarra de trabajo. Las fases terminadas se eliminan de aquí y quedan en [CHANGELOG.md](CHANGELOG.md).

## Fases pendientes

Objetivo declarado por el propietario: entre 80 y 200 veces el tamaño de la 0.1.0 (70.000–180.000 avances). Estado: 5.599 avances revisados (×6,4) y 12.866 importados de Wikidata sin revisar (total ×21); F1 y F1b terminadas. Ritmo realista de redacción revisada: 1.500–2.500 avances por sesión de trabajo.

- **F2 · Fichas completas.** Imagen por avance (Wikimedia Commons, con licencia y autor), referencias por avance, rango de incertidumbre de las fechas, lugar, e invenciones independientes en varias regiones (hoy cada avance tiene una sola fecha).
- **F3 · Enciclopedia.** Artículos largos por avance, con diagramas interactivos y animaciones; páginas de ámbito, de periodo y de persona; lectura en voz alta ya disponible.
- **F4 · Escala (segunda parte).** Hecha la carga progresiva de textos. Falta: Datos en teselas por tiempo y ámbito con carga progresiva, índice de búsqueda precompilado y disposición calculada en la compilación. Importación asistida desde Wikidata, marcada como «sin revisar» hasta su verificación.
- **F5 · Idiomas del contenido.** Estructura `i18n/` lista; falta traducir. Nombres y resúmenes en catalán, inglés, francés, alemán, portugués e italiano; después chino, japonés, hindi, ruso y árabe.
- **F6 · Enlace con Historicmap.** Botón en cada proyecto que abre el otro en la misma fecha (`#y=`), y regla temporal compartida.
- **F7 · Base para el videojuego.** Ampliar el esquema SQLite con eras jugables, costes, efectos y agrupación de avances en «tecnologías» investigables.

## Comprobaciones pendientes

- Capa de Wikidata: revisar por lotes (traducir descripciones en inglés, asignar ámbito propio y requisitos reales) y pasar a revisados los avances que lo merezcan.
- Vistas alternativas: probarlas en móvil y con `?stress=` (están pensadas para el corpus real; con millones de elementos la radial, el cono y los estratos dibujan en 2D y pueden ir lentos). En las vistas 3D falta el gesto de pellizco y el giro con el teclado.
- Globo de relaciones (como en Relitree): pendiente de que los avances tengan lugar geográfico (F2).
- Ampliar los resúmenes demasiado breves (unos 730 de menos de 24 caracteres).

- Medir fotogramas por segundo en una GPU real con `?stress=1000000` (en el entorno de desarrollo solo había WebGL por software).
- Revisar en móvil el gesto de pellizco y la ficha flotante.
- Revisión de fechas del corpus contra fuentes, ámbito por ámbito (F2).
