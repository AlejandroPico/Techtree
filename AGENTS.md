# Entrada para agentes y colaboradores

Leer [README.md](README.md) (arquitectura y formato de datos) y [tareas.md](tareas.md) (fases pendientes) antes de trabajar.

- Los datos viven en `tecnologias/*.tt`; nunca editar `public/data/` ni `i18n/es/ambitos.json` e `i18n/es/tecnologias/` (se generan).
- Todo texto visible va en `i18n/`; nada de cadenas sueltas en el código.
- Los requisitos de un avance son solo los **inmediatos**. Toda fecha dudosa lleva `~`.
- Antes de entregar: `npm test` y `npm run build`.
- Al cerrar una fase: quitarla de `tareas.md`, anotarla en `CHANGELOG.md`, subir la versión en `package.json` y en el historial de `src/i18n.ts` / `src/about.ts`.
- La estética sigue la de Historicmap: menú único arriba a la derecha (el último botón es «Acerca de»), pantalla limpia, regla temporal abajo, sin cajetines ni líneas divisorias superfluas.
- `favicon.svg` debe permanecer en la raíz (lo lee el portfolio).
- Techtree es un proyecto independiente: ningún texto, identificador ni comentario procede de otros proyectos o juegos ni los menciona.

## Enciclopedia: normas (obligatorias en todas las fases)

El reparto de artículos está en `enciclopedia/PLAN.md`, generado por `tools/plan_enciclopedia.py` (volver a ejecutarlo tras cada entrega): 12 bloques (infraestructura, temas transversales y una época por bloque) y fases de unas 45.000 palabras, una por sesión, que siguen los grupos de ámbitos dentro de cada época.

**Archivos.** Un artículo por avance en `enciclopedia/es/<ámbito>/<id>.md` (el nombre del archivo es el id del árbol); temas generales en `enciclopedia/es/temas/`; esquemas propios en `enciclopedia/medios/` (SVG con fondo claro, rótulos en español; las versiones traducidas van en `enciclopedia/medios/<idioma>/`). Las traducciones del artículo van en `enciclopedia/<idioma>/` con la misma ruta.

**Cabecera YAML.** `estado` (borrador | completo), `fase`, `nivel` (A | B | C | T), `palabras` (se actualiza con `python tools/build_enciclopedia.py --palabras`), `imagen` opcional (`commons:Archivo.jpg`, la de la ficha), `ficha_resumen` (mapa JSON en una línea) y `fuentes` (lista; cada una «Referencia | URL» o solo la URL). La compilación rechaza un artículo completo que no llegue a la extensión y las figuras de su nivel o que no tenga fuentes.

**Extensión y figuras.** A: ≥ 6.000 palabras y ≥ 8 figuras. B: ≥ 2.500 y ≥ 4. C: ≥ 600 y ≥ 1. T: ≥ 4.000 y ≥ 4. El recuento excluye títulos, figuras, tablas, citas numéricas y fuentes. Nunca se rellena: si se sabe poco, se explica el contexto, cómo se sabe y qué se discute; lo hipotético se presenta como hipótesis.

**Contenido de cada artículo.**
1. Entradilla de dos o tres párrafos que diga qué es, para qué sirve, cuándo y dónde aparece y por qué importa (la ficha del árbol muestra su primer párrafo).
2. **Cómo se hace o cómo funciona**, con el detalle de un manual de oficio: materiales, herramientas, gestos, pasos, medidas y errores frecuentes. Las piezas se describen en sus vistas (frontal, lateral, dorsal, sección) como en un dibujo técnico.
3. Para avances antiguos: piezas de museo y de yacimiento, fotografías de las herramientas, reconstrucciones y arqueología experimental. Para avances modernos: esquemas, planos, cortes, diagramas de bloques, tablas de especificaciones y documentación técnica (patentes, informes, normas).
4. Historia: antecedentes, primeras evidencias con su datación y método, personas, difusión, variantes regionales e inventos independientes (enlazar los «gemelos»).
5. Herencia en el árbol: qué requiere y qué hace posible, con enlaces `[[id|texto]]`.
6. Debates abiertos y lo que no se sabe. Seguridad cuando la técnica se practica hoy.
7. Fuentes al final, numeradas; las citas en el texto son `[n]` o `[n, m]`.

**Figuras.** Imágenes de Wikimedia Commons con su archivo exacto (`![texto alternativo](commons:Nombre_del_archivo.jpg "Pie")`; los espacios del nombre se escriben como `_`); el autor y la licencia se leen de Commons al mostrarse. Galerías con `:::galeria` … `:::`. Esquemas propios en SVG cuando no exista una imagen libre adecuada. Nunca imágenes sin licencia libre ni fotografías de personas vivas sin necesidad.

**Rigor.** Fechas, cifras y nombres se contrastan con fuentes académicas o institucionales antes de marcar el artículo como completo. Se distinguen los datos de las interpretaciones y se citan las posturas enfrentadas.

**Al cerrar una fase.** Ejecutar `python tools/build_enciclopedia.py --palabras`, `python tools/plan_enciclopedia.py`, `npm test` y `npm run build`; anotar la entrega en `CHANGELOG.md` y `tareas.md`, y dar los comandos de git y de ejecución local.

## Trabajo por fases y en paralelo (para cualquier agente)

El estado de la enciclopedia no depende de ninguna conversación: está en el repositorio.

- `enciclopedia/PROGRESO.md` — una línea por fase con su estado (`[x]` hecha, `n/total` artículos completos, «en curso: …»). **Es lo primero que se lee** para saber dónde estamos.
- `enciclopedia/PLAN.md` — la lista de artículos de cada fase, con su nivel y su ruta.
- `enciclopedia/EN-CURSO.md` — reservas: qué fase está trabajando cada agente.
- Los tres primeros se regeneran con `python tools/plan_enciclopedia.py` a partir de las cabeceras de los artículos; no se editan a mano (salvo `EN-CURSO.md`).

**Cómo tomar una fase**
1. Leer este archivo, `tareas.md`, `enciclopedia/PROGRESO.md` y `enciclopedia/EN-CURSO.md`.
2. Elegir la primera fase pendiente que no esté reservada (o la que indique el propietario) y añadir en `EN-CURSO.md` la línea `- E07 · <nombre del agente> · desde AAAA-MM-DD`. Si se trabaja con git, crear la rama `enc/E07`.
3. Escribir solo los archivos de esa fase: los artículos de su lista en `PLAN.md` y sus medios en `enciclopedia/medios/` con el id del artículo como prefijo (`<id>-<tema>.svg`). Así dos agentes en fases distintas nunca tocan el mismo archivo.
4. Cada artículo se marca `estado: completo` solo cuando cumple las normas de arriba (extensión, figuras, fuentes contrastadas). Lo que quede a medias se deja como `estado: borrador`.

**Cómo cerrar una fase**
1. `python tools/build_enciclopedia.py --palabras` (recuentos), `python tools/plan_enciclopedia.py` (plan y progreso), `npm test` y `npm run build`.
2. Borrar la reserva de `EN-CURSO.md`.
3. Archivos compartidos, solo al cerrar y con cambios mínimos: una entrada en `CHANGELOG.md`, la línea de estado de F3 en `tareas.md` y, si el propietario lo pide, la versión en `package.json`, `package-lock.json` y el historial de `src/about.ts` con su texto en `i18n/*/interfaz.json`. Si dos agentes cierran a la vez, el segundo regenera `PLAN.md` y `PROGRESO.md` con el script en lugar de fusionarlos a mano.
4. Dar al propietario los comandos de PowerShell para subir (git) y, aparte, los de ejecución local.

**Temas transversales.** Van en `enciclopedia/es/temas/<slug>.md` con `nivel: T`; el índice los muestra en «Temas generales» y se enlazan con `[[temas/<slug>|texto]]`.
