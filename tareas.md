# Tareas de Techtree

Pizarra de trabajo. Las fases terminadas se eliminan de aquí y quedan en [CHANGELOG.md](CHANGELOG.md).

## Fases pendientes

Objetivo declarado por el propietario: entre 80 y 200 veces el tamaño de la 0.1.0 (70.000–180.000 avances). Estado: 4.804 (×5,4). Ritmo realista de redacción revisada: 1.500–2.500 avances por sesión de trabajo.

- **F1 · Densificación por épocas.** Cada tanda se pide por separado; en cada una se densifican todos los ámbitos de esa época con cadenas completas paso a paso.
  - F1.1 · Prehistoria (hasta 10.000 a. C.)
  - F1.2 · Neolítico y Calcolítico (10.000–3.300 a. C.)
  - F1.3 · Edad del Bronce (3.300–1.200 a. C.)
  - F1.4 · Edad del Hierro y Antigüedad clásica (1.200 a. C.–500)
  - F1.5 · Edad Media (500–1450)
  - F1.6 · Edad Moderna (1450–1760)
  - F1.7 · Revoluciones industriales (1760–1914)
  - F1.8 · Siglos XX y XXI (1914–2026)
- **F1b · Capa importada de Wikidata (opcional, pendiente de decisión).** Sondeo del 15-11-2026: 3.097 elementos con descubridor/inventor y fecha (sin cuerpos celestes), 8.079 exoplanetas fechados y unos 38.000 objetos de la clase «herramienta» con fecha de creación. Entrarían sin requisitos y marcados «sin revisar».
- **F2 · Fichas completas.** Imagen por avance (Wikimedia Commons, con licencia y autor), referencias por avance, rango de incertidumbre de las fechas, lugar, e invenciones independientes en varias regiones (hoy cada avance tiene una sola fecha).
- **F3 · Enciclopedia.** Artículos largos por avance, con diagramas interactivos y animaciones; páginas de ámbito, de periodo y de persona; lectura en voz alta ya disponible.
- **F4 · Escala (segunda parte).** Hecha la carga progresiva de textos. Falta: Datos en teselas por tiempo y ámbito con carga progresiva, índice de búsqueda precompilado y disposición calculada en la compilación. Importación asistida desde Wikidata, marcada como «sin revisar» hasta su verificación.
- **F5 · Idiomas del contenido.** Estructura `i18n/` lista; falta traducir. Nombres y resúmenes en catalán, inglés, francés, alemán, portugués e italiano; después chino, japonés, hindi, ruso y árabe.
- **F6 · Enlace con Historicmap.** Botón en cada proyecto que abre el otro en la misma fecha (`#y=`), y regla temporal compartida.
- **F7 · Base para el videojuego.** Ampliar el esquema SQLite con eras jugables, costes, efectos y agrupación de avances en «tecnologías» investigables.

## Comprobaciones pendientes

- Vistas alternativas: probarlas en móvil y con `?stress=` (están pensadas para el corpus real; con millones de elementos la radial dibuja en 2D y puede ir lenta).
- Ampliar los resúmenes demasiado breves (unos 730 de menos de 24 caracteres).

- Medir fotogramas por segundo en una GPU real con `?stress=1000000` (en el entorno de desarrollo solo había WebGL por software).
- Revisar en móvil el gesto de pellizco y la ficha flotante.
- Revisión de fechas del corpus contra fuentes, ámbito por ámbito (F2).
