# Plan de la enciclopedia de Techtree

138 fases · 5.560 artículos (152 mayores, 870 artículos, 4.529 entradas y 9 temas) · objetivo mínimo ≈ 5,8 millones de palabras.

Generado por `tools/plan_enciclopedia.py` a partir del árbol; no editar a mano. Las normas están en `AGENTS.md`, apartado «Enciclopedia: normas».

Organización: **un bloque por época** (del Paleolítico a la era digital) y, dentro de cada bloque, **fases de unas 45.000 palabras**, que es lo que cabe en una sesión de trabajo larga. Las fases siguen los grupos de ámbitos (piedra y subsistencia, materiales, energía, información, transporte, construcción, ciencia, medicina, guerra y sociedad), de modo que los artículos de una fase se enlazan entre sí. Dentro de cada grupo van primero los artículos mayores (A), luego los artículos (B) y después las entradas (C), por fecha.

| Nivel | Qué avances | Extensión mínima | Figuras mínimas |
|---|---|---|---|
| A · artículo mayor | 10 o más sucesores directos en el árbol | 6.000 palabras | 8 |
| B · artículo | de 3 a 9 sucesores directos | 2.500 palabras | 4 |
| C · entrada | el resto de avances revisados | 600 palabras | 1 |
| T · tema transversal | temas generales | 4.000 palabras | 4 |

La capa de Wikidata sin revisar no recibe artículos: un avance entra en el plan cuando se revisa y pasa a `tecnologias/*.tt`.

## Bloques

| Bloque | Época | Fases | Artículos | Palabras (mínimo) |
|---|---|---|---|---|
| 0 | Infraestructura | E00 | — | — |
| 1 | Temas transversales | E01 | 9 | 36.000 |
| 2 | Paleolítico | E02–E08 (7) | 265 | 309.000 |
| 3 | Neolítico y Calcolítico | E09–E17 (9) | 279 | 387.200 |
| 4 | Edades del Bronce y del Hierro | E18–E26 (9) | 351 | 363.400 |
| 5 | Antigüedad clásica | E27–E34 (8) | 319 | 327.100 |
| 6 | Edad Media | E35–E41 (7) | 323 | 306.600 |
| 7 | Edad Moderna | E42–E51 (10) | 411 | 427.000 |
| 8 | Primera Revolución Industrial | E52–E70 (19) | 710 | 802.600 |
| 9 | Segunda Revolución Industrial | E71–E97 (27) | 1.125 | 1.147.300 |
| 10 | Posguerra y era atómica | E98–E123 (26) | 1.087 | 1.124.700 |
| 11 | Era digital | E124–E137 (14) | 681 | 609.500 |

Cada fase se trabaja en una sesión; al terminarla se marcan sus artículos como completos, se regenera este plan y se dan los comandos de git.

## Bloque 0 · Infraestructura

### Fase E00 · Infraestructura

**Fase completada** (versiones 0.20.0 y 0.21.0).

- [x] Artículos en Markdown con cabecera YAML, compilados y validados por `tools/build_enciclopedia.py` (extensión y figuras mínimas por nivel, enlaces internos, fuentes).
- [x] Ficha resumen, índice de secciones, figuras de Wikimedia Commons con autor y licencia, galerías, tablas, citas numeradas y fuentes.
- [x] Índice lateral con buscador por relevancia (títulos, personas, resúmenes y texto de los artículos), recuento de artículos desarrollados, negrita solo para los desarrollados y las secciones del artículo abierto desplegadas bajo su entrada.
- [x] Imágenes de tamaño contenido que se amplían al pulsarlas en un visor limpio con zoom.
- [x] Lector en voz alta en la barra superior (párrafo anterior y siguiente, pausa, detener, voz, velocidad, tono y volumen).
- [x] Ajustes de tipografía: tamaño, interlineado, espacio entre párrafos, 18 tipos de letra y ancho del texto (completo por defecto).

## Bloque 1 · Temas transversales

### Fase E01 · Temas transversales

- [x] [Cómo leer el árbol tecnológico](es/temas/como-leer-el-arbol.md) · completo, 4.065 palabras
- [x] [Qué es una tecnología: descubrimientos, inventos, técnicas y sistemas](es/temas/que-es-una-tecnologia.md) · completo, 4.011 palabras
- [x] [Inventos independientes, difusión y transferencia](es/temas/inventos-independientes.md) · completo, 4.036 palabras
- [x] [Cómo se fecha una tecnología: métodos y fuentes](es/temas/fechar-la-tecnologia.md) · completo, 4.002 palabras
- [x] [Vías muertas, tecnologías superadas y pseudociencias](es/temas/vias-muertas.md) · completo, 4.017 palabras
- [x] [Las grandes eras de la técnica](es/temas/eras-de-la-tecnica.md) · completo, 4.002 palabras
- [x] [Las materias primas de la humanidad](es/temas/materias-primas.md) · completo, 4.007 palabras
- [x] [Arqueología experimental y reconstrucción de técnicas](es/temas/arqueologia-experimental.md) · completo, 4.004 palabras
- [x] [Glosario general](es/temas/glosario.md) · completo, 4.146 palabras

## Bloque 2 · Paleolítico

### Fase E02 · Paleolítico 1/7 · Piedra, fuego y subsistencia

7 de 7 completos.

- [x] A · [Percusión con percutor duro](es/litica/percusion-dura.md) · completo, 6.068 palabras
- [x] A · [Industria olduvayense (Modo 1)](es/litica/olduvayense.md) · completo, 6.039 palabras
- [x] A · [Hogares estructurados](es/litica/hogar.md) · completo, 6.054 palabras
- [x] A · [Lanza de madera](es/litica/lanza-madera.md) · completo, 6.069 palabras
- [x] A · [Núcleo preparado Levallois (Modo 3)](es/litica/levallois.md) · completo, 6.035 palabras
- [x] A · [Palo cavador](es/litica/palo-cavador.md) · completo, 6.006 palabras
- [x] A · [Preparación de pigmento ocre](es/litica/ocre.md) · completo, 6.019 palabras

### Fase E03 · Paleolítico 2/7 · Piedra, fuego y subsistencia

11 de 11 completos.

- [x] A · [Cuerda de fibras torcidas](es/litica/cuerda.md) · completo, 6.003 palabras
- [x] A · [Talla laminar sistemática (Modo 4)](es/litica/laminas.md) · completo, 6.004 palabras
- [x] A · [Vestimenta cosida](es/litica/ropa-cosida.md) · completo, 6.001 palabras
- [x] A · [Molienda de granos silvestres](es/subsistencia/molienda.md) · completo, 6.037 palabras
- [x] A · [Cestería y tejido de fibras](es/litica/cesteria.md) · completo, 6.010 palabras
- [x] B · [Bifaz achelense (Modo 2)](es/litica/achelense.md) · completo, 2.519 palabras
- [x] B · [Achelense inferior africano](es/litica/achelense-inferior.md) · completo, 2.501 palabras
- [x] B · [Uso del fuego](es/litica/uso-fuego.md) · completo, 2.503 palabras
- [x] B · [Percutor blando de asta o hueso](es/litica/percutor-blando.md) · completo, 2.515 palabras
- [x] B · [Achelense superior](es/litica/achelense-superior.md) · completo, 2.513 palabras
- [x] B · [Caza mayor cooperativa](es/subsistencia/caza-cooperativa.md) · completo, 2.513 palabras

### Fase E04 · Paleolítico 3/7 · Piedra, fuego y subsistencia

18 de 18 completos.

- [x] B · [Edad de Piedra Media africana](es/litica/middle-stone-age.md) · completo, 2.504 palabras
- [x] B · [Enmangue de puntas](es/litica/enmangue.md) · completo, 2.502 palabras
- [x] B · [Brea de abedul](es/litica/brea-abedul.md) · completo, 2.514 palabras
- [x] B · [Musteriense](es/litica/musteriense.md) · completo, 2.505 palabras
- [x] B · [Ligaduras de tendón y fibra](es/litica/cuerda-primitiva.md) · completo, 2.506 palabras
- [x] B · [Cuentas y adornos personales](es/litica/adornos.md) · completo, 2.504 palabras
- [x] B · [Enterramiento intencional](es/litica/enterramiento-intencional.md) · completo, 2.505 palabras
- [x] B · [Arpón de hueso dentado](es/litica/arpon-hueso.md) · completo, 2.506 palabras
- [x] B · [Retoque por presión](es/litica/talla-presion.md) · completo, 2.505 palabras
- [x] B · [Grabados y trazos abstractos](es/litica/grabado-abstracto.md) · completo, 2.505 palabras
- [x] B · [Trampas y lazos](es/subsistencia/trampas.md) · completo, 2.503 palabras
- [x] B · [Microlitos geométricos](es/litica/microlitos.md) · completo, 2.501 palabras
- [x] B · [Arco y flecha](es/litica/arco.md) · completo, 2.502 palabras
- [x] B · [Pintura rupestre figurativa](es/litica/arte-rupestre.md) · completo, 2.503 palabras
- [x] B · [Aguja de hueso con ojo](es/litica/aguja.md) · completo, 2.501 palabras
- [x] B · [Hacha de filo pulido](es/litica/hacha-filo-pulido.md) · completo, 2.501 palabras
- [x] B · [Auriñaciense](es/litica/aurinaciense.md) · completo, 2.506 palabras
- [x] B · [Hueso con muescas de conteo](es/litica/muescas-conteo.md) · completo, 2.501 palabras

### Fase E05 · Paleolítico 4/7 · Piedra, fuego y subsistencia

49 de 49 completos.

- [x] B · [Doble ranurado con buril](es/litica/ranurado-buril.md) · completo, 2.532 palabras
- [x] B · [Flauta de hueso](es/litica/flauta.md) · completo, 2.536 palabras
- [x] B · [Gravetiense](es/litica/gravetiense.md) · completo, 2.540 palabras
- [x] B · [Solutrense](es/litica/solutrense.md) · completo, 2.506 palabras
- [x] B · [Propulsor (átlatl)](es/litica/propulsor.md) · completo, 2.502 palabras
- [x] B · [Domesticación del perro](es/subsistencia/perro.md) · completo, 2.562 palabras
- [x] B · [Natufiense](es/litica/natufiense.md) · completo, 2.556 palabras
- [x] B · [Hoz con dientes de sílex](es/subsistencia/hoz.md) · completo, 2.525 palabras
- [x] C · [Industria lomekwiense](es/litica/lomekwiense.md) · completo, 975 palabras
- [x] C · [Acceso a la médula ósea](es/subsistencia/carroneo-medula.md) · completo, 877 palabras
- [x] C · [Canto tallado](es/litica/canto-tallado.md) · completo, 778 palabras
- [x] C · [Descarnado con lascas](es/subsistencia/descarnado-lascas.md) · completo, 842 palabras
- [x] C · [Lasca de filo vivo](es/litica/lasca-filo-vivo.md) · completo, 773 palabras
- [x] C · [Talla bipolar sobre yunque](es/litica/percusion-bipolar.md) · completo, 861 palabras
- [x] C · [Selección de materias primas](es/litica/seleccion-materia-prima.md) · completo, 751 palabras
- [x] C · [Huesos para excavar termiteros](es/litica/hueso-termitas.md) · completo, 743 palabras
- [x] C · [Olduvayense desarrollado](es/litica/olduvayense-desarrollado.md) · completo, 770 palabras
- [x] C · [Poliedro y esferoide](es/litica/esferoide.md) · completo, 732 palabras
- [x] C · [Hendedor](es/litica/hendedor.md) · completo, 717 palabras
- [x] C · [Pico triedro](es/litica/triedro.md) · completo, 725 palabras
- [x] C · [Yunque de piedra](es/litica/yunque-cazoleta.md) · completo, 784 palabras
- [x] C · [Primer Achelense europeo](es/litica/achelense-europeo.md) · completo, 805 palabras
- [x] C · [Cocción de alimentos](es/litica/coccion.md) · completo, 791 palabras
- [x] C · [Frutos secos cascados](es/subsistencia/recoleccion-frutos-secos.md) · completo, 778 palabras
- [x] C · [Bifaz amigdaloide](es/litica/bifaz-amigdaloide.md) · completo, 738 palabras
- [x] C · [Bifaz de hueso](es/litica/bifaz-hueso.md) · completo, 769 palabras
- [x] C · [Grabado en concha de Trinil](es/litica/grabado-concha-trinil.md) · completo, 759 palabras
- [x] C · [Punta de piedra enmangada](es/litica/punta-enmangada.md) · completo, 739 palabras
- [x] C · [Sima de los Huesos](es/litica/sima-huesos.md) · completo, 859 palabras
- [x] C · [Clactoniense](es/litica/tecnocomplejo-clactoniense.md) · completo, 793 palabras
- [x] C · [Achelo-Yabrudiense](es/litica/achelense-tardio-levante.md) · completo, 772 palabras
- [x] C · [Caza de proboscidios](es/litica/caza-mayor-elefante.md) · completo, 822 palabras
- [x] C · [Encendido deliberado del fuego](es/litica/encendido-fuego.md) · completo, 792 palabras
- [x] C · [Retocador de hueso](es/litica/retocador-hueso.md) · completo, 737 palabras
- [x] C · [Cámara Dinaledi](es/litica/rising-star.md) · completo, 854 palabras
- [x] C · [Denticulado y muesca](es/litica/denticulado.md) · completo, 731 palabras
- [x] C · [Lupembiense](es/litica/lupembiense.md) · completo, 754 palabras
- [x] C · [Punta Levallois](es/litica/punta-levallois.md) · completo, 731 palabras
- [x] C · [Raedera](es/litica/raedera.md) · completo, 690 palabras
- [x] C · [Raspado de pieles](es/litica/raspado-pieles.md) · completo, 791 palabras
- [x] C · [Sangoense](es/litica/sangoense.md) · completo, 790 palabras
- [x] C · [Venablos de Schöningen](es/litica/lanzas-schoningen.md) · completo, 802 palabras
- [x] C · [Talla discoide](es/litica/discoide.md) · completo, 711 palabras
- [x] C · [Transporte de obsidiana a larga distancia](es/litica/intercambio-obsidiana.md) · completo, 758 palabras
- [x] C · [Primeras prendas](es/litica/ropa-piojo.md) · completo, 780 palabras
- [x] C · [Tubérculos cocinados](es/subsistencia/tuberculos-cocinados.md) · completo, 751 palabras
- [x] C · [Explotación costera](es/subsistencia/moluscos-costeros.md) · completo, 787 palabras
- [x] C · [Marisqueo sistemático](es/subsistencia/marisqueo.md) · completo, 742 palabras
- [x] C · [Tratamiento térmico de la silcreta](es/litica/tratamiento-termico-piedra.md) · completo, 781 palabras

### Fase E06 · Paleolítico 5/7 · Piedra, fuego y subsistencia

75 de 75 completos.

- [x] C · [Ateriense](es/litica/aterienses.md) · completo, 735 palabras
- [x] C · [Caza por despeñamiento y acorralamiento](es/litica/caza-acorralamiento.md) · completo, 780 palabras
- [x] C · [Retoque Quina](es/litica/quina.md) · completo, 674 palabras
- [x] C · [Cuchillo de dorso](es/litica/cuchillo-dorso.md) · completo, 707 palabras
- [x] C · [Molido de semillas silvestres](es/subsistencia/procesado-semillas.md) · completo, 725 palabras
- [x] C · [Ocre en los enterramientos](es/litica/ocre-funerario.md) · completo, 746 palabras
- [x] C · [Cuentas de Nassarius](es/litica/cuentas-nassarius.md) · completo, 710 palabras
- [x] C · [Producción laminar africana](es/litica/debitage-laminar-sapiens.md) · completo, 687 palabras
- [x] C · [Enterramiento de Panga ya Saidi](es/litica/enterramiento-infantil-africa.md) · completo, 750 palabras
- [x] C · [Stillbay](es/litica/stillbay.md) · completo, 726 palabras
- [x] C · [Cadena de calentamiento](es/litica/talla-silcreta-fuego.md) · completo, 673 palabras
- [x] C · [Punzón de hueso](es/litica/punzon-hueso.md) · completo, 728 palabras
- [x] C · [Howiesons Poort](es/litica/howiesons-poort.md) · completo, 748 palabras
- [x] C · [Segmento lunado](es/litica/segmento-lunado.md) · completo, 709 palabras
- [x] C · [Signos pintados neandertales](es/litica/signos-rojos.md) · completo, 727 palabras
- [x] C · [Cáscaras de avestruz grabadas](es/litica/huevo-avestruz-grabado.md) · completo, 694 palabras
- [x] C · [Enterramientos neandertales](es/litica/enterramiento-neandertal.md) · completo, 750 palabras
- [x] C · [Pigmento negro de manganeso](es/litica/pigmento-manganeso.md) · completo, 713 palabras
- [x] C · [Alisador de costilla](es/litica/alisador-lissoir.md) · completo, 684 palabras
- [x] C · [Caza de animales pequeños](es/subsistencia/caza-pequena-presa.md) · completo, 746 palabras
- [x] C · [Encendedor de sílex y pirita](es/litica/fuego-pirita.md) · completo, 738 palabras
- [x] C · [Iluminación con antorchas](es/litica/antorcha.md) · completo, 733 palabras
- [x] C · [Quema del paisaje](es/litica/fuego-paisaje.md) · completo, 768 palabras
- [x] C · [Emiriense y Paleolítico Superior Inicial](es/litica/emiriense.md) · completo, 752 palabras
- [x] C · [Buril diedro](es/litica/buril-diedro.md) · completo, 711 palabras
- [x] C · [Caza de aves](es/litica/caza-aves.md) · completo, 753 palabras
- [x] C · [Colgantes de dientes](es/litica/colgantes-dientes.md) · completo, 728 palabras
- [x] C · [Costura con tendón](es/litica/cosido-tendon.md) · completo, 745 palabras
- [x] C · [Perforador y taladro](es/litica/perforador.md) · completo, 653 palabras
- [x] C · [Proyectiles arrojados a mano](es/litica/honda-prehistorica.md) · completo, 709 palabras
- [x] C · [Raspador](es/litica/raspador.md) · completo, 655 palabras
- [x] C · [Chatelperroniense](es/litica/chatelperroniense.md) · completo, 672 palabras
- [x] C · [Plumas y garras como adorno](es/litica/plumas-adorno.md) · completo, 716 palabras
- [x] C · [Punta de Châtelperron](es/litica/punta-chatelperron.md) · completo, 641 palabras
- [x] C · [Pesca en alta mar](es/litica/pesca-pelagica.md) · completo, 736 palabras
- [x] C · [Azagaya de base hendida](es/litica/azagaya-base-hendida.md) · completo, 680 palabras
- [x] C · [Aerografía con la boca](es/litica/pintura-soplada.md) · completo, 731 palabras
- [x] C · [Ahumado de pieles](es/litica/curtido-humo.md) · completo, 741 palabras
- [x] C · [Anzuelo recto (gorja)](es/litica/pesca-anzuelo-garganta.md) · completo, 699 palabras
- [x] C · [Calzado](es/litica/calzado.md) · completo, 737 palabras
- [x] C · [Hogar empedrado](es/litica/hogar-piedras.md) · completo, 671 palabras
- [x] C · [Hombre-león de Hohlenstein-Stadel](es/litica/hombre-leon.md) · completo, 686 palabras
- [x] C · [Hueso como combustible](es/litica/combustible-hueso.md) · completo, 702 palabras
- [x] C · [Manos en negativo](es/litica/manos-negativo.md) · completo, 759 palabras
- [x] C · [Ocre amarillo calentado](es/litica/ocre-calentado.md) · completo, 778 palabras
- [x] C · [Recolección de miel](es/subsistencia/miel-silvestre.md) · completo, 778 palabras
- [x] C · [Venus de Hohle Fels](es/litica/venus-hohle-fels.md) · completo, 774 palabras
- [x] C · [Lámpara de grasa](es/litica/lampara-grasa.md) · completo, 719 palabras
- [x] C · [Cueva de Altamira](es/litica/cueva-altamira.md) · completo, 773 palabras
- [x] C · [Pinturas de Chauvet](es/litica/chauvet.md) · completo, 783 palabras
- [x] C · [Arte mueble](es/litica/arte-mueble.md) · completo, 686 palabras
- [x] C · [Bastón perforado](es/litica/baston-perforado.md) · completo, 670 palabras
- [x] C · [Hacha con mango](es/litica/hacha-mango.md) · completo, 687 palabras
- [x] C · [Ajuar funerario](es/litica/ajuar-funerario.md) · completo, 754 palabras
- [x] C · [Lanza de marfil enderezado](es/litica/lanza-marfil-enderezado.md) · completo, 640 palabras
- [x] C · [Punta de la Gravette](es/litica/punta-gravette.md) · completo, 658 palabras
- [x] C · [Almacenamiento en permafrost](es/subsistencia/congelacion-natural.md) · completo, 721 palabras
- [x] C · [Bumerán](es/litica/bumeran.md) · completo, 724 palabras
- [x] C · [Espátula de hueso](es/litica/espatula-hueso.md) · completo, 650 palabras
- [x] C · [Fibras de lino teñidas](es/litica/lino-silvestre.md) · completo, 685 palabras
- [x] C · [Harina de plantas silvestres](es/subsistencia/harina-ohalo.md) · completo, 656 palabras
- [x] C · [Hervido con piedras calientes](es/subsistencia/hervido-piedras.md) · completo, 730 palabras
- [x] C · [Hilado a mano](es/litica/hilado-mano.md) · completo, 798 palabras
- [x] C · [Horno de tierra](es/subsistencia/horno-tierra.md) · completo, 730 palabras
- [x] C · [Mortero y mano de piedra](es/litica/mortero-piedra.md) · completo, 697 palabras
- [x] C · [Prendas con cuentas cosidas](es/litica/botones-cuentas.md) · completo, 701 palabras
- [x] C · [Tintes vegetales](es/litica/tinte-vegetal.md) · completo, 686 palabras
- [x] C · [Trampa de foso](es/litica/trampa-foso.md) · completo, 678 palabras
- [x] C · [Venus gravetienses](es/litica/venus-gravetienses.md) · completo, 743 palabras
- [x] C · [Arte rupestre de Australia](es/litica/arte-rupestre-australia.md) · completo, 819 palabras
- [x] C · [Caza de focas](es/litica/caza-focas.md) · completo, 755 palabras
- [x] C · [Extracción de grasa de hueso](es/subsistencia/grasa-hueso.md) · completo, 721 palabras
- [x] C · [Figuras de barro cocido de Dolní Věstonice](es/litica/ceramica-figuras-dv.md) · completo, 718 palabras
- [x] C · [Pesca con red](es/subsistencia/pesca-red.md) · completo, 728 palabras
- [x] C · [Red de caza](es/litica/red-caza.md) · completo, 718 palabras

### Fase E07 · Paleolítico 6/7 · Piedra, fuego y subsistencia · Materiales, metales y química

44 de 44 completos.

- [x] C · [Aguja magdaleniense estandarizada](es/litica/aguja-ojo-europa.md) · completo, 680 palabras
- [x] C · [Azagaya de bisel simple](es/litica/azagaya-monobiselada.md) · completo, 670 palabras
- [x] C · [Gorros y redecillas](es/litica/gorro-trenzado.md) · completo, 647 palabras
- [x] C · [Grabados al aire libre](es/litica/arte-aire-libre.md) · completo, 657 palabras
- [x] C · [Microláminas por presión](es/litica/microlaminas-presion.md) · completo, 645 palabras
- [x] C · [Epigravetiense](es/litica/epigravetiense.md) · completo, 675 palabras
- [x] C · [Flecha envenenada](es/litica/flecha-envenenada.md) · completo, 634 palabras
- [x] C · [Hoja de laurel](es/litica/hoja-laurel.md) · completo, 623 palabras
- [x] C · [Parka con capucha](es/litica/anorak-capucha.md) · completo, 642 palabras
- [x] C · [Hoabinhiense](es/litica/hoabinhiense.md) · completo, 664 palabras
- [x] C · [Punta de muesca](es/litica/punta-muesca.md) · completo, 653 palabras
- [x] C · [Anzuelo](es/litica/anzuelo.md) · completo, 660 palabras
- [x] C · [Cereales silvestres de Ohalo II](es/subsistencia/ohalo-cereal.md) · completo, 660 palabras
- [x] C · [Punta de hueso con filos insertos](es/litica/punta-ranurada.md) · completo, 675 palabras
- [x] C · [Taladro de fuego](es/litica/taladro-fuego.md) · completo, 650 palabras
- [x] C · [Laminita de dorso](es/litica/laminita-dorso.md) · completo, 673 palabras
- [x] C · [Magdaleniense](es/litica/magdaleniense.md) · completo, 657 palabras
- [x] C · [Técnica del microburil](es/litica/microburil.md) · completo, 644 palabras
- [x] C · [Venablo con barbas de microlitos](es/litica/venablo-barbado.md) · completo, 653 palabras
- [x] C · [Andamios para pintar en altura](es/litica/andamio-cueva.md) · completo, 660 palabras
- [x] C · [Caza estacional de renos](es/litica/caza-estacional-reno.md) · completo, 619 palabras
- [x] C · [Cueva de Lascaux](es/litica/lascaux.md) · completo, 661 palabras
- [x] C · [Adornos de azabache](es/litica/azabache-adorno.md) · completo, 635 palabras
- [x] C · [Ahumado de pescado](es/subsistencia/ahumado-pescado.md) · completo, 626 palabras
- [x] C · [Arpón magdaleniense](es/litica/arpon-magdaleniense.md) · completo, 629 palabras
- [x] C · [Plaquetas grabadas](es/litica/grabado-plaquetas.md) · completo, 660 palabras
- [x] C · [Propulsores esculpidos](es/litica/propulsor-decorado.md) · completo, 646 palabras
- [x] C · [Yesca de hongo](es/litica/yesca-hongo.md) · completo, 621 palabras
- [x] C · [Caza con perro](es/litica/perro-caza.md) · completo, 610 palabras
- [x] C · [Pan ácimo](es/subsistencia/pan.md) · completo, 662 palabras
- [x] C · [Arpón plano aziliense](es/litica/arpon-aziliense.md) · completo, 639 palabras
- [x] C · [Aziliense](es/litica/aziliense.md) · completo, 662 palabras
- [x] C · [Cantos pintados azilienses](es/litica/cantos-pintados.md) · completo, 657 palabras
- [x] C · [Secado, salazón y ahumado](es/subsistencia/secado-salazon.md) · completo, 660 palabras
- [x] C · [Arco de olmo de Stellmoor](es/litica/arco-hueso-ledo.md) · completo, 634 palabras
- [x] C · [Cráneos modelados](es/litica/craneo-culto.md) · completo, 610 palabras
- [x] C · [Fermentación de cereales (cerveza)](es/subsistencia/cerveza.md) · completo, 663 palabras
- [x] A · [Vasijas de cerámica](es/materiales/ceramica-vasijas.md) · completo, 6.140 palabras
- [x] B · [Obsidiana](es/materiales/obsidiana.md) · completo, 2.614 palabras
- [x] B · [Útiles de hueso](es/materiales/hueso-trabajado.md) · completo, 2.610 palabras
- [x] B · [Madera trabajada](es/materiales/madera-trabajada.md) · completo, 2.549 palabras
- [x] B · [Pieles raspadas y engrasadas](es/materiales/piel-curtida-grasa.md) · completo, 2.570 palabras
- [x] B · [Asta trabajada por ranurado](es/materiales/asta-reno.md) · completo, 2.536 palabras
- [x] B · [Betún natural](es/quimica/betun.md) · completo, 2.525 palabras

### Fase E08 · Paleolítico 7/7 · Materiales, metales y química · Energía y electricidad · Transporte, exploración y espacio · Construcción · Ciencia y medida · Medicina · Sociedad, cultura y música

61 de 61 completos.

- [x] B · [Marfil tallado](es/materiales/marfil-tallado.md) · completo, 2.540 palabras
- [x] B · [Negro de carbón y manganeso](es/materiales/carbon-pigmento.md) · completo, 2.535 palabras
- [x] C · [Selección de rocas de talla](es/materiales/silex-seleccion.md) · completo, 657 palabras
- [x] C · [Conchas como útil y recipiente](es/materiales/concha-recipiente.md) · completo, 688 palabras
- [x] C · [Estructura de troncos ensamblados](es/materiales/estructura-madera-kalambo.md) · completo, 697 palabras
- [x] C · [Tendones y tripas como ligaduras](es/materiales/tendon-cuerda.md) · completo, 668 palabras
- [x] C · [Óxidos de hierro como pigmento](es/metalurgia/hematites-pigmento.md) · completo, 706 palabras
- [x] C · [Conchas pintadas y perforadas](es/materiales/conchas-nacar.md) · completo, 688 palabras
- [x] C · [Resinas vegetales](es/materiales/resina-pino.md) · completo, 642 palabras
- [x] C · [Adhesivos compuestos](es/materiales/adhesivo-compuesto.md) · completo, 674 palabras
- [x] C · [Buril](es/materiales/buril.md) · completo, 692 palabras
- [x] C · [Minería de ocre](es/metalurgia/mineria-ocre.md) · completo, 636 palabras
- [x] C · [Cera de abeja](es/materiales/cera-abeja-uso.md) · completo, 649 palabras
- [x] C · [Arcilla modelada sin cocer](es/materiales/arcilla-cruda.md) · completo, 647 palabras
- [x] C · [Figurillas de arcilla cocida](es/materiales/ceramica-figuras.md) · completo, 638 palabras
- [x] C · [Cocción en hoguera abierta](es/materiales/coccion-hoguera.md) · completo, 680 palabras
- [x] C · [Desgrasantes en la pasta](es/materiales/desgrasante.md) · completo, 646 palabras
- [x] C · [Cerámica Jōmon](es/materiales/ceramica-jomon.md) · completo, 667 palabras
- [x] C · [Ámbar tallado](es/materiales/ambar-trabajado.md) · completo, 644 palabras
- [x] C · [Leña](es/energia/lena.md) · completo, 623 palabras
- [x] B · [Embarcaciones para travesías marinas](es/transporte/balsa.md) · completo, 2.509 palabras
- [x] C · [Primera salida de África](es/cartografia/salida-africa-erectus.md) · completo, 699 palabras
- [x] C · [Llegada a Europa occidental](es/cartografia/llegada-europa.md) · completo, 710 palabras
- [x] C · [Cruce a Flores](es/transporte/cruce-flores.md) · completo, 640 palabras
- [x] C · [Ocupación de la alta meseta tibetana](es/cartografia/tibet-altitud.md) · completo, 630 palabras
- [x] C · [Travesía a Sahul](es/transporte/cruce-sahul.md) · completo, 668 palabras
- [x] C · [Expansión de Homo sapiens](es/cartografia/dispersion-sapiens.md) · completo, 677 palabras
- [x] C · [Llegada a Japón](es/cartografia/llegada-japon.md) · completo, 669 palabras
- [x] C · [Navegación a las Ryukyu](es/transporte/islas-ryukyu.md) · completo, 691 palabras
- [x] C · [Ocupación del Ártico siberiano](es/cartografia/yana-artico.md) · completo, 627 palabras
- [x] C · [Balsas de cañas o juncos](es/transporte/balsa-juncos.md) · completo, 686 palabras
- [x] C · [Porteo con mecapal y parihuelas](es/transporte/porteo.md) · completo, 715 palabras
- [x] C · [Poblamiento de América](es/cartografia/poblamiento-america.md) · completo, 688 palabras
- [x] C · [Ruta costera del Pacífico](es/transporte/ruta-costera-pacifico.md) · completo, 610 palabras
- [x] C · [Obsidiana de Melos](es/transporte/obsidiana-melos.md) · completo, 646 palabras
- [x] B · [Aldea sedentaria](es/construccion/aldea-permanente.md) · completo, 2.502 palabras
- [x] C · [Ocupación de abrigos rocosos](es/construccion/abrigo-roca.md) · completo, 686 palabras
- [x] C · [Refugio de piedras](es/construccion/paraviento.md) · completo, 674 palabras
- [x] C · [Cabañas de ramas](es/construccion/cabana-terra-amata.md) · completo, 688 palabras
- [x] C · [Anillos de estalagmitas de Bruniquel](es/construccion/anillos-bruniquel.md) · completo, 659 palabras
- [x] C · [Cabañas de huesos de mamut](es/construccion/cabana-huesos.md) · completo, 638 palabras
- [x] C · [Cabañas de huesos de mamut](es/construccion/cabana-mamut.md) · completo, 617 palabras
- [x] C · [Muro de la cueva de Theopetra](es/construccion/muro-theopetra.md) · completo, 608 palabras
- [x] C · [Suelos preparados](es/construccion/pavimento-cabana.md) · completo, 659 palabras
- [x] C · [Tienda de pieles](es/construccion/tienda-pieles.md) · completo, 668 palabras
- [x] C · [Casa semienterrada](es/construccion/casa-semienterrada.md) · completo, 606 palabras
- [x] C · [Arrastre y palanqueo de grandes bloques](es/construccion/palanca-primitiva.md) · completo, 646 palabras
- [x] C · [Hueso de Dolní Věstonice](es/matematicas/lobo-vestonice.md) · completo, 632 palabras
- [x] C · [Hueso de Ishango](es/matematicas/hueso-ishango.md) · completo, 611 palabras
- [x] C · [Mondadientes](es/medicina/higiene-dental.md) · completo, 683 palabras
- [x] C · [Cuidado de enfermos](es/medicina/cuidado-enfermos.md) · completo, 643 palabras
- [x] C · [Uso de plantas medicinales](es/medicina/plantas-neandertales.md) · completo, 611 palabras
- [x] C · [Supervivencia de Shanidar 1](es/medicina/shanidar-1.md) · completo, 622 palabras
- [x] C · [Automedicación con plantas](es/medicina/plantas-sidron.md) · completo, 687 palabras
- [x] C · [Amputación quirúrgica](es/medicina/amputacion.md) · completo, 672 palabras
- [x] C · [Raspado de caries](es/medicina/odontologia-villabruna.md) · completo, 625 palabras
- [x] C · [Silbato de falange](es/musica/silbato-falange.md) · completo, 612 palabras
- [x] C · [Flauta de marfil de Geißenklösterle](es/musica/flauta-marfil.md) · completo, 671 palabras
- [x] C · [Estalactitas como litófono](es/musica/litofono-cueva.md) · completo, 601 palabras
- [x] C · [Bramadera](es/musica/bramadera.md) · completo, 622 palabras
- [x] C · [Caracola de Marsoulas](es/musica/caracola-marsoulas.md) · completo, 659 palabras

## Bloque 3 · Neolítico y Calcolítico

### Fase E09 · Neolítico y Calcolítico 1/9 · Piedra, fuego y subsistencia

9 de 9 completos.

- [x] A · [Cultivo de cereales silvestres](es/subsistencia/cultivo-predomestico.md) · completo, 6.032 palabras
- [x] A · [Piedra pulimentada](es/litica/piedra-pulimentada.md) · completo, 6.002 palabras
- [x] A · [Domesticación de oveja y cabra](es/subsistencia/oveja-cabra.md) · completo, 6.002 palabras
- [x] A · [Domesticación de trigo y cebada](es/subsistencia/trigo-cebada.md) · completo, 6.001 palabras
- [x] A · [Domesticación del bovino](es/subsistencia/bovino.md) · completo, 6.003 palabras
- [x] A · [Regadío por canales](es/subsistencia/regadio.md) · completo, 6.003 palabras
- [x] B · [Pico de asta](es/litica/pico-asta.md) · completo, 2.527 palabras
- [x] B · [Domesticación de legumbres](es/subsistencia/legumbres.md) · completo, 2.502 palabras
- [x] B · [Domesticación del mijo](es/subsistencia/mijo.md) · completo, 2.530 palabras

### Fase E10 · Neolítico y Calcolítico 2/9 · Piedra, fuego y subsistencia

37 de 37 completos.

- [x] B · [Domesticación del arroz](es/subsistencia/arroz.md) · completo, 2.702 palabras
- [x] B · [Domesticación del maíz](es/subsistencia/maiz.md) · completo, 2.531 palabras
- [x] B · [Ordeño y consumo de leche](es/subsistencia/lacteos.md) · completo, 2.518 palabras
- [x] B · [Obtención de sal por evaporación](es/subsistencia/extraccion-sal.md) · completo, 2.506 palabras
- [x] B · [Vino de uva](es/subsistencia/vino.md) · completo, 2.500 palabras
- [x] B · [Domesticación de la patata](es/subsistencia/patata.md) · completo, 2.501 palabras
- [x] B · [Domesticación del asno](es/subsistencia/asno.md) · completo, 2.526 palabras
- [x] B · [Arado de madera (ard)](es/subsistencia/arado.md) · completo, 2.501 palabras
- [x] B · [Cultivo del olivo y la vid](es/subsistencia/olivo-vid.md) · completo, 2.503 palabras
- [x] B · [Malteado y cerveza de cebada](es/subsistencia/malteado.md) · completo, 2.502 palabras
- [x] B · [Oveja lanar](es/subsistencia/lana.md) · completo, 2.504 palabras
- [x] B · [Tracción bovina con yugo](es/subsistencia/traccion-bovina.md) · completo, 2.500 palabras
- [x] C · [Silos excavados](es/subsistencia/almacen-silos.md) · completo, 680 palabras
- [x] C · [Higuera cultivada](es/subsistencia/higuera-partenocarpica.md) · completo, 737 palabras
- [x] C · [Granero elevado](es/subsistencia/granero.md) · completo, 722 palabras
- [x] C · [Molino de vaivén](es/subsistencia/muela-barquiforme.md) · completo, 695 palabras
- [x] C · [Cabra](es/subsistencia/cabra.md) · completo, 787 palabras
- [x] C · [Cebada de dos y seis carreras](es/subsistencia/cebada-vestida.md) · completo, 752 palabras
- [x] C · [Domesticación del cerdo](es/subsistencia/cerdo.md) · completo, 753 palabras
- [x] C · [Escanda (emmer)](es/subsistencia/escanda-mayor.md) · completo, 807 palabras
- [x] C · [Escanda menor (einkorn)](es/subsistencia/escanda-menor.md) · completo, 727 palabras
- [x] C · [Guisante](es/subsistencia/guisante.md) · completo, 758 palabras
- [x] C · [Lenteja](es/subsistencia/lenteja.md) · completo, 824 palabras
- [x] C · [Oveja](es/subsistencia/oveja.md) · completo, 705 palabras
- [x] C · [Selección de semilla](es/subsistencia/seleccion-semillas.md) · completo, 853 palabras
- [x] C · [Azada](es/subsistencia/azada.md) · completo, 858 palabras
- [x] C · [Calabaza](es/subsistencia/calabaza.md) · completo, 747 palabras
- [x] C · [Calabaza vinatera](es/subsistencia/calabaza-vinatera.md) · completo, 760 palabras
- [x] C · [Garbanzo](es/subsistencia/garbanzo.md) · completo, 813 palabras
- [x] C · [Haba](es/subsistencia/haba.md) · completo, 772 palabras
- [x] C · [Lino cultivado](es/subsistencia/lino-cultivado.md) · completo, 887 palabras
- [x] C · [Redil y corral](es/subsistencia/redil.md) · completo, 823 palabras
- [x] C · [Yero y almorta](es/subsistencia/yero-almorta.md) · completo, 800 palabras
- [x] C · [Domesticación del gato](es/subsistencia/gato.md) · completo, 821 palabras
- [x] C · [Trigo desnudo](es/subsistencia/trigo-desnudo.md) · completo, 804 palabras
- [x] C · [Fermentación de pescado](es/subsistencia/fermentacion-pescado.md) · completo, 928 palabras
- [x] C · [Bebida fermentada de Jiahu](es/subsistencia/bebida-jiahu.md) · completo, 821 palabras

### Fase E11 · Neolítico y Calcolítico 3/9 · Piedra, fuego y subsistencia · Materiales, metales y química

52 artículos pendientes.

- [ ] A · [Adobe](es/materiales/adobe.md)
- [ ] A · [Cal y enlucidos](es/materiales/cal.md)

Entradas (C) pendientes: Cebú, Hoz curva con dientes de sílex, Jarras de almacenamiento, Nasas y encañizadas, Pastoreo en el Sáhara verde, Roza y quema, Taro, Zanjas de drenaje, Abonado con estiércol, Barbecho, Caña de azúcar, Gallina, Mandioca, Pastoreo trashumante, Punta de flecha bifacial, Trillo con dientes de sílex, Cacahuete, Pallar (frijol de Lima), Queso, Aguacate, Arroz indica, Banana, Cuajado con cuajo, Cuy, Frijol, Ganadería lechera, Hachas de jadeíta alpina, Leches fermentadas, Oca, olluco y mashua, Palmera datilera, Persistencia de la lactasa, Quinua, Soja, Aceite de oliva prensado, Minería de sal, Minería subterránea de sílex, Arrozal inundado, Algodón americano, Castración de animales de tiro, Centeno y avena, Chile, Domesticación de llama y alpaca, Frutales de pepita y hueso, Milpa, Terrazas de cultivo, Parcelario con muros, Caballo de Botai, Mantequilla, Sericicultura, Sorgo.

### Fase E12 · Neolítico y Calcolítico 4/9 · Materiales, metales y química

7 artículos pendientes.

- [ ] A · [Tejido de lino](es/materiales/lino-tejido.md)
- [ ] A · [Horno de tiro vertical](es/materiales/horno-alfarero.md)
- [ ] A · [Reducción del cobre](es/metalurgia/cobre-reduccion.md)
- [ ] A · [Molde de fundición](es/metalurgia/molde.md)
- [ ] A · [Orfebrería](es/metalurgia/oro.md)
- [ ] A · [Hachas y cinceles de cobre](es/metalurgia/herramientas-cobre.md)
- [ ] A · [Reducción del plomo](es/metalurgia/plomo.md)

### Fase E13 · Neolítico y Calcolítico 5/9 · Materiales, metales y química

15 artículos pendientes.

- [ ] A · [Bronce de estaño](es/metalurgia/bronce.md)
- [ ] A · [Ladrillo cocido](es/materiales/ladrillo-cocido.md)
- [ ] B · [Abrasivos de arena y esmeril](es/materiales/pulido-abrasivos.md)
- [ ] B · [Azuela](es/materiales/azuela.md)
- [ ] B · [Mampostería en seco](es/materiales/piedra-seca.md)
- [ ] B · [Yeso](es/materiales/yeso.md)
- [ ] B · [Cobre nativo martillado](es/metalurgia/cobre-nativo.md)
- [ ] B · [Recocido](es/metalurgia/recocido.md)
- [ ] B · [Recolección de cera y miel](es/metalurgia/apicultura-silvestre.md)
- [ ] B · [Sellos de estampa](es/materiales/sellos-estampa.md)
- [ ] B · [Huso con fusayola](es/materiales/huso.md)
- [ ] B · [Cola de colágeno](es/materiales/cola-animal.md)
- [ ] B · [Carbón vegetal](es/metalurgia/carbon-vegetal.md)
- [ ] B · [Telar vertical de pesas](es/materiales/telar-pesas.md)
- [ ] B · [Minería de cobre](es/metalurgia/mineria-cobre.md)

### Fase E14 · Neolítico y Calcolítico 6/9 · Materiales, metales y química

43 artículos pendientes.

- [ ] B · [Crisol y fusión](es/metalurgia/crisol.md)
- [ ] B · [Curtido vegetal](es/quimica/curtido.md)
- [ ] B · [Hilado de algodón](es/materiales/algodon.md)
- [ ] B · [Soplete y tobera](es/metalurgia/tobera.md)
- [ ] B · [Fundición a la cera perdida](es/metalurgia/cera-perdida.md)
- [ ] B · [Cobre arsenical](es/metalurgia/cobre-arsenical.md)
- [ ] B · [Fayenza egipcia](es/materiales/fayenza.md)
- [ ] B · [Molde bivalvo](es/metalurgia/molde-bivalvo.md)
- [ ] B · [Tejido de seda](es/materiales/seda.md)
- [ ] B · [Minería de casiterita](es/metalurgia/mineria-estano.md)

Entradas (C) pendientes: Cerámica sahariana, Entramado de cañas y barro, Neolítico Precerámico, Rajado con cuñas, Comercio de obsidiana de Anatolia, Pelo y lana recogidos, Suelos de terrazo, Adobe moldeado, Betún como adhesivo e impermeabilizante, Cuentas de cornalina, Estatuas de yeso de Ain Ghazal, Malaquita y azurita como pigmento, Tierra apisonada (tapial), Vajilla blanca de cal y yeso, Cerámica impresa, Tejidos de Nahal Hemar, Calentamiento de minerales de cobre, Cerámica de Halaf, Cerámica pintada, Cristal de roca tallado, Engobe y bruñido, Fieltro, Fusayola de cerámica, Jade trabajado, Turquesa, Cerámica impresa cardial, Brazaletes de Spondylus, Cerámica de El Obeid, Cerámica de bandas, Cocción reductora, Punzón y alfiler de cobre, Pozo revestido de madera, Arranque de roca por fuego.

### Fase E15 · Neolítico y Calcolítico 7/9 · Materiales, metales y química · Energía y electricidad · Electrónica, información y comunicación

43 artículos pendientes.

- [ ] A · [Palanca y cuña](es/energia/palanca.md)
- [ ] B · [Taladro de arco](es/energia/trepano-arco.md)
- [ ] B · [Lámpara de aceite con mecha](es/electricidad/lampara-aceite.md)
- [ ] A · [Escritura protocuneiforme](es/comunicacion/escritura-cuneiforme.md)
- [ ] B · [Sello cilíndrico](es/comunicacion/sello-cilindrico.md)
- [ ] B · [Jeroglíficos egipcios](es/comunicacion/jeroglificos.md)

Entradas (C) pendientes: Bambú estructural, Cerámica de Yangshao, Cestería y calzado de esparto, Crisol cerámico refractario, Cuero curtido, Doblado de madera al vapor, Enriado del lino, Ensamble de caja y espiga, Esteatita tallada y cocida, Fundición de cobre de Belovode, Laca, Rueca de mano, Cerámica de paredes finísimas, Hacha plana de cobre, Mazas de piedra con surco, Oro de Varna, Torneta (torno lento), Comercio de ámbar báltico, Lapislázuli, Lavado de arenas con batea, Tejido de corteza y ortiga, Telar horizontal de suelo, Índigo, Tesoro de Nahal Mishmar, Copelación de la plata, Plata, Torno rápido de alfarero, Hierro meteórico, Azul egipcio, Estiércol como combustible, Rodillos de troncos, Signos de Jiahu, Signos de Vinča, Fichas complejas, Bullas con fichas, Listas léxicas, Escritura protoelamita.

### Fase E16 · Neolítico y Calcolítico 8/9 · Transporte, exploración y espacio · Construcción

28 artículos pendientes.

- [ ] A · [Rueda con eje](es/transporte/rueda.md)
- [ ] B · [Canoa monóxila](es/transporte/canoa-monoxila.md)
- [ ] B · [Narria y trineo](es/transporte/narria.md)
- [ ] B · [Vela](es/transporte/vela.md)
- [ ] B · [Carro de cuatro ruedas](es/transporte/carro-bueyes.md)
- [ ] A · [Arquitectura monumental en piedra](es/construccion/megalitos.md)
- [ ] B · [Casa rectangular](es/construccion/casa-rectangular.md)
- [ ] B · [Pozo excavado](es/construccion/pozo.md)
- [ ] B · [Muralla y torre de piedra](es/construccion/muralla.md)
- [ ] B · [Poblado de adobe](es/construccion/poblado-adobe.md)
- [ ] B · [Ciudad](es/construccion/ciudad.md)

Entradas (C) pendientes: Colonización de Chipre, Travois, Poblamiento de Creta, Trineo de perros, Canoa de Dufuna, Expansión del Neolítico por Europa, Esquís, Remo y canalete, Raquetas de nieve, Camino de tablones, Vasija de Bronocice, Yugo de cuernos y de cruz, Pastores de la estepa, Barcas de juncos, Pilares en T de Göbekli Tepe, Pozos de Chipre, Torre de Jericó.

### Fase E17 · Neolítico y Calcolítico 9/9 · Construcción · Ciencia y medida · Medicina · Guerra y defensa · Sociedad, cultura y música

45 artículos pendientes.

- [ ] B · [Calendario lunar](es/medicion/calendario-lunar.md)
- [ ] B · [Fichas de arcilla para contar](es/matematicas/fichas-contables.md)
- [ ] B · [Espejo pulido](es/fisica/espejo.md)
- [ ] B · [Espada](es/militar/espada-bronce.md)
- [ ] B · [Contabilidad escrita](es/sociedad/contabilidad-tablillas.md)

Entradas (C) pendientes: Çatalhöyük, Pintura mural, Zócalo de piedra, Casa larga neolítica, Templo de Eridu, Casas de dos plantas, Diques contra la crecida, Palafito, Recinto de fosos, Dolmen, Túmulo, Gran Menhir Partido, Menhir y alineaciones, Megapoblados de Cucuteni-Trypillia, Círculo de piedras, Falsa bóveda, Recinto de Goseck, Círculo de Nabta Playa, Espejo de metal pulido, Orientación astronómica de las tumbas, Taladro dental de Mehrgarh, Trepanación, Momias chinchorro, Empaste dental de cera, Opio, Hongo yesquero y de abedul, Tatuajes terapéuticos de Ötzi, Flecha con astil y emplumado, Honda, Arco plano de olmo, Maza de cabeza de piedra, Poblado fortificado, Puñal de cobre, Arco largo de tejo, Flautas de Jiahu, Redes de intercambio a larga distancia, Tambor de membrana, Élites hereditarias, Templo como centro económico, Expansión de Uruk.

## Bloque 4 · Edades del Bronce y del Hierro

### Fase E18 · Edades del Bronce y del Hierro 1/9 · Piedra, fuego y subsistencia · Materiales, metales y química

37 artículos pendientes.

- [ ] B · [Caballo doméstico moderno](es/subsistencia/doma-caballo.md)
- [ ] A · [Sierra metálica](es/metalurgia/sierra-metal.md)
- [ ] A · [Horno bajo de hierro](es/metalurgia/reduccion-hierro.md)
- [ ] A · [Forja y soldadura a la calda](es/metalurgia/forja.md)

Entradas (C) pendientes: Ajo, cebolla y puerro, Búfalo de agua y yak, Horno de pan, Pan fermentado, Trashumancia, Trillo, Vinagre, Marcas de propiedad en animales, Camello bactriano, Mijo perla, Panaderías y cervecerías estatales, Sésamo, Apicultura en colmenas, Encurtidos, Cigoñal (shaduf), Fideos, Marcado del ganado, Bebida de cacao, Injerto, Instrucciones del agricultor, Azafrán, Arado sembrador, Arroz africano, Domesticación de la gallina, Manual de Kikkuli, Chinampas, Domesticación del dromedario, Esquileo con tijeras, Pastoreo de renos, Piscicultura de carpas, Apicultura intensiva, Domesticación del pavo, Prensa de viga.

### Fase E19 · Edades del Bronce y del Hierro 2/9 · Materiales, metales y química

18 artículos pendientes.

- [ ] A · [Acero por cementación](es/metalurgia/acero-cementado.md)
- [ ] B · [Tintes naturales con mordiente](es/materiales/tintes.md)
- [ ] B · [Papiro](es/materiales/papiro.md)
- [ ] B · [Jabón](es/quimica/jabon.md)
- [ ] B · [Cantería de sillares](es/materiales/canteria.md)
- [ ] B · [Tablas aserradas](es/materiales/tabla-aserrada.md)
- [ ] B · [Batido de chapa y repujado](es/metalurgia/martillado-chapa.md)
- [ ] B · [Bronce estannífero generalizado](es/metalurgia/bronce-estannifero.md)
- [ ] B · [Vidrio](es/materiales/vidrio.md)
- [ ] B · [Fuelle de olla](es/metalurgia/fuelle.md)
- [ ] B · [Caucho mesoamericano](es/materiales/caucho-mesoamericano.md)
- [ ] B · [Mercurio (Hg)](es/quimica/elemento-mercurio.md)
- [ ] B · [Vasos de vidrio sobre núcleo](es/materiales/vidrio-nucleo.md)
- [ ] B · [Vidriado cerámico](es/materiales/vidriado.md)
- [ ] B · [Temple y revenido](es/metalurgia/temple.md)
- [ ] B · [Moneda acuñada](es/metalurgia/moneda.md)

Entradas (C) pendientes: Agramado y espadillado, Betún como mortero e impermeabilizante.

### Fase E20 · Edades del Bronce y del Hierro 3/9 · Materiales, metales y química

75 artículos pendientes.


Entradas (C) pendientes: Corcho, Cosméticos de galena, Electro, Minas de turquesa del Sinaí, Natrón, Pez y brea de calafate, Ramio y yute, Remache, Soldadura con aleaciones de estaño y plomo, Soldadura fuerte, Telar de cintura, Tostación de sulfuros, Cerámica cordada, Cáñamo, Vaso campaniforme, Arranque con cuñas, Chapeado y taracea, Goma arábiga, Madera contrachapada, Apagado y maduración de la cal, Filigrana, Fritado, Fusión a mata, Granulado y filigrana, Horno de cal, Lino real egipcio, Mortero de cal y arena, Pan de oro, Piel cruda tensada, Estaño de Cornualles, Alumbre, Entibación de galerías, Estuco, Perfumería, Potasa de cenizas, Mina de Great Orme, Minas de Mitterberg, Pintura al fresco, Máscaras de oro micénicas, Amarillo de antimoniato de plomo, Cerámica de San Lorenzo, Cola de pescado, Fundición en moldes de piezas, Hacha de cubo, Hoz de bronce, Ligamento de sarga, Lingotes de piel de buey, Minería de sal gema, Púrpura de Tiro, Rubia y rojo de Adrianópolis, Tijeras de muelle, Vasos rituales de bronce Shang, Gres, Hierro hitita, Pigmento azul de cobalto, Tapicería, Vidrio mosaico y millefiori, Daga de hierro meteórico de Tutankamón, Fundiciones de Timna, Bronce plomado, Barnices de resina y aceite, Destilación seca de la madera, Horno dragón en pendiente, Lámpara minera de aceite, Hierro en el África occidental, Carmín de cochinilla, Cerámica de figuras negras, Horno bajo con sangrado de escoria, Mortero de teja molida, Torneado de madera, Vidrio colado en molde, Vidrio decolorado, Acuñación a martillo, Piedra de toque, Separación de oro y plata por cementación.

### Fase E21 · Edades del Bronce y del Hierro 4/9 · Energía y electricidad · Electrónica, información y comunicación

37 artículos pendientes.

- [ ] B · [Polea](es/energia/polea.md)
- [ ] B · [Atracción de la magnetita](es/electricidad/magnetita.md)
- [ ] A · [Alfabeto con vocales](es/comunicacion/alfabeto-griego.md)
- [ ] B · [Tinta de negro de humo](es/comunicacion/tinta.md)
- [ ] B · [Ábaco](es/electronica/abaco.md)
- [ ] B · [Cuneiforme acadio](es/comunicacion/cuneiforme-acadio.md)
- [ ] B · [Escritura china](es/comunicacion/escritura-china.md)
- [ ] B · [Alfabeto arameo](es/comunicacion/alfabeto-arameo.md)
- [ ] B · [Alfabeto latino](es/comunicacion/alfabeto-latino.md)

Entradas (C) pendientes: Soldadura blanda, Rampas de construcción, Hendido de piedra con cuñas, Trineo sobre arena mojada, Torno de arco, Minería de carbón, Señales de humo y fuego, Torno de pozo, Atracción del ámbar frotado, Escritura del Indo, Escritura hierática, Literatura escrita, Sellos del Indo, Uso fonético del cuneiforme, Archivo de Ebla, Elamita lineal, Jeroglífico cretense, Alfabeto protosinaítico, Diccionarios bilingües, Lineal A, Lineal B, Alfabeto ugarítico, Alfabeto fenicio, Alfabeto etrusco, Biblioteca, Demótico, Escritura zapoteca, Ojos y oídos del rey.

### Fase E22 · Edades del Bronce y del Hierro 5/9 · Transporte, exploración y espacio · Construcción

31 artículos pendientes.

- [ ] A · [Casco de tablas cosidas](es/transporte/barco-tablas.md)
- [ ] A · [Monta a caballo con bocado](es/transporte/montar.md)
- [ ] B · [Vela cuadra con verga](es/transporte/vela-cuadra.md)
- [ ] B · [Carro ligero de dos ruedas](es/transporte/carro-guerra.md)
- [ ] B · [Rueda de radios](es/transporte/rueda-radios.md)
- [ ] B · [Quilla y cuadernas](es/transporte/quilla.md)
- [ ] B · [Trirreme](es/transporte/trirreme.md)
- [ ] A · [Arco y bóveda de dovelas](es/construccion/arco-dovelas.md)

Entradas (C) pendientes: Ancla de piedra, Barco de Keops, Barca de pieles, Calafateado, Carro de Sintashta, Kayak y umiak, Naves minoicas de vela, Canoa con balancín, Expediciones al país de Punt, Calzadas hititas y mesopotámicas, Ensamble de espiga y mortaja, Bocado metálico, Comercio marítimo de Uluburun, Navegación polinesia, Odres inflados, Espolón, Puente de arco de piedra, Pentecóntero, Birreme, Llanta de hierro en caliente, Diolkos, Dique seco y rampas de varada, Mapa del mundo babilónico.

### Fase E23 · Edades del Bronce y del Hierro 6/9 · Construcción · Ciencia y medida

43 artículos pendientes.

- [ ] B · [Columna de piedra](es/construccion/columna-piedra.md)
- [ ] B · [Construcción monumental en sillería](es/construccion/piramide-escalonada.md)
- [ ] B · [Ciudad en cuadrícula](es/construccion/urbanismo-cuadricula.md)
- [ ] B · [Presa](es/construccion/presa.md)
- [ ] B · [Alcantarillado urbano](es/construccion/alcantarillado.md)
- [ ] B · [Canal de navegación](es/construccion/canal-navegable.md)
- [ ] A · [Geometría práctica](es/matematicas/geometria-egipcia.md)

Entradas (C) pendientes: Cisterna, Mastaba, Caral, Ladrillo normalizado, Nilómetro, Pirámide de caras lisas, Presa de Sadd el-Kafara, Gran Pirámide de Guiza, Puerto de Wadi al-Jarf, Círculo de sarsens de Stonehenge, Gran Baño de Mohenjo-Daro, Nivel y plomada, Dársena de Lothal, Zigurat, Obelisco, Palacio de Cnosos, Canal del Nilo al mar Rojo, Palacio de Erlitou, Poverty Point, Torres ciclópeas, Sala hipóstila, Ciudad planificada de Amarna, Puente de Arkadiko, Tholos micénico, Galerías drenantes, Qanat, Presa de Marib, Teja cerámica, Túnel de Siloé, Cloaca Máxima, Mortero hidráulico de cal, Templo períptero, Órdenes arquitectónicos, Túnel de Eupalinos, Persépolis, Grúa.

### Fase E24 · Edades del Bronce y del Hierro 7/9 · Ciencia y medida · Medicina

43 artículos pendientes.

- [ ] A · [Numeración posicional sexagesimal](es/matematicas/numeracion-sexagesimal.md)
- [ ] B · [Balanza de brazos iguales](es/medicion/balanza.md)
- [ ] B · [Calendario civil de 365 días](es/medicion/calendario-solar.md)
- [ ] B · [Codo real egipcio](es/medicion/codo-real.md)
- [ ] B · [Reloj de sol](es/medicion/reloj-sol.md)
- [ ] B · [Clepsidra](es/medicion/clepsidra.md)
- [ ] B · [Demostración deductiva](es/matematicas/demostracion.md)
- [ ] B · [Farmacopea de plantas](es/medicina/plantas-medicinales.md)

Entradas (C) pendientes: Numeración decimal egipcia, Escuadra y nivel en A, Pesas cúbicas del Indo, Tablas de multiplicar, Tensores de cuerda, Monumentos alineados con el Sol, Orto helíaco de Sirio, Regla graduada, Relojes estelares de decanos, Calendario lunisolar, Tablas de inversos, Aritmética y fracciones egipcias, Fracciones unitarias, Volumen del tronco de pirámide, Problemas de segundo grado, Relación pitagórica, Aproximación de la raíz de dos, Aproximaciones de π, Papiro Rhind, Tablilla de Venus de Ammisaduqa, Disco celeste de Nebra, Carro solar de Trundholm, Registro de eclipses en China, Catálogo estelar babilonio, Śulba-sūtras, Lente de cristal de roca, Ciclo de Saros, Merkhet, Teoremas de Tales, Monocordio, Sutura de heridas, Momificación con evisceración, Médico de los dientes, Baños y letrinas urbanas, Vendajes de lino y miel.

### Fase E25 · Edades del Bronce y del Hierro 8/9 · Medicina · Guerra y defensa · Sociedad, cultura y música

43 artículos pendientes.

- [ ] B · [Casco metálico](es/militar/casco-metal.md)
- [ ] B · [Falange sumeria](es/doctrinas/falange-sumeria.md)
- [ ] B · [Ejército permanente](es/doctrinas/ejercito-permanente.md)
- [ ] B · [Arco compuesto](es/militar/arco-compuesto.md)
- [ ] B · [Censo](es/sociedad/censo.md)
- [ ] B · [Arpa y lira](es/musica/arpa.md)
- [ ] B · [Código legal escrito](es/sociedad/codigo-leyes.md)
- [ ] B · [Caminos empedrados](es/sociedad/caminos-empedrados.md)
- [ ] B · [Afinación pitagórica](es/musica/escala-pitagorica.md)
- [ ] B · [Satrapías](es/politica/satrapias.md)

Entradas (C) pendientes: Tablilla médica de Nippur, Regulación de los médicos, Tratados médicos egipcios, Papiro Ebers, Medicina ayurvédica, Prótesis funcional, Puentes dentales, Carro de guerra sumerio, Hacha de combate de bronce, Escalas y ariete de asedio, Puñal de sílex tallado, Khopesh, Fortalezas de Nubia, Punta de lanza de cubo, Casco de colmillos de jabalí, Estoque micénico, Guerra de carros, Murallas de Hattusa, Armadura de escamas, Armadura de Dendra, Mampostería ciclópea, Escudo de bronce batido, Espada de lengüeta (Naue II), Anillo de arquero, Ariete, Torre de asedio, Ejército asirio de armas combinadas, Armadura lamelar, Arco recurvo escita, Panoplia hoplita, Tácticas de arqueros a caballo, Falange hoplita, Ballesta.

### Fase E26 · Edades del Bronce y del Hierro 9/9 · Sociedad, cultura y música

24 artículos pendientes.


Entradas (C) pendientes: Contratos escritos, Pesas normalizadas, Administración de escribas, Escuela de escribas, Liras de Ur, Plata como dinero (siclo), Comercio del golfo Pérsico, Campana de bronce, Correo de mensajeros, Laúd de mástil, Colonias mercantiles asirias, Código de Hammurabi, Préstamo con interés regulado, Juego de pelota mesoamericano, Trompeta metálica, Notación musical hurrita, Cartas de Amarna, Tratado de Qadesh, Lur de bronce, Aulós, Ruta del incienso, Inscripción de Behistún, República romana, Democracia ateniense.

## Bloque 5 · Antigüedad clásica

### Fase E27 · Antigüedad clásica 1/8 · Piedra, fuego y subsistencia · Materiales, metales y química

24 artículos pendientes.

- [ ] A · [Hierro colado](es/metalurgia/hierro-colado.md)
- [ ] A · [Papel](es/materiales/papel.md)
- [ ] A · [Vidrio soplado](es/materiales/vidrio-soplado.md)
- [ ] A · [Alambique](es/quimica/alambique.md)
- [ ] B · [Fuelle de pistón de doble efecto](es/metalurgia/fuelle-piston.md)
- [ ] B · [Minería con herramientas de hierro](es/metalurgia/mineria-hierro-herramientas.md)
- [ ] B · [Vitriolos](es/quimica/vitriolos.md)
- [ ] B · [Hormigón romano](es/materiales/hormigon-romano.md)

Entradas (C) pendientes: Abonado con estiércol y abono verde, Molino rotatorio de mano, Incubación artificial, Salsas de pescado fermentado, Cultivo en hileras, Infusión de té, Noria de sangre, Salsa de soja, Tofu, Arado de vertedera de hierro, Sembradora de tubos, Martinete hidráulico chino, Prensa de tornillo, Segadora gala (vallus), Tratados de agronomía, Azúcar cristalizado.

### Fase E28 · Antigüedad clásica 2/8 · Materiales, metales y química · Energía y electricidad

46 artículos pendientes.

- [ ] B · [Encofrado y hormigón en masa](es/materiales/opus-caementicium.md)
- [ ] B · [Telar de tiro](es/materiales/telar-tiro.md)
- [ ] B · [Latón por cementación](es/metalurgia/laton.md)
- [ ] A · [Engranaje](es/energia/engranaje.md)
- [ ] A · [Rueda hidráulica y noria](es/energia/rueda-hidraulica.md)

Entradas (C) pendientes: Aceite secante de linaza, Cardenillo, Clavo de hierro forjado, Albayalde, Alfombra de nudos, Bermellón, Acero de crisol (wootz), Dorado al fuego con mercurio, Minio, Puzolana, Tinta china, Abatanado, Física y mística de Bolos de Mendes, Pergamino, Sellos de madera tallada, Tuberías de plomo, Afino del arrabio, Banco de carpintero, Desagüe con tornillos y norias, Sierra de bastidor, Vidriado de plomo, Cepillo de carpintero, Terra sigillata, Hormigón marino romano, Vidrio camafeo, Soplado en molde, Fuelles movidos por agua, Minería hidráulica romana, Áridos ligeros, Baño maría, Celadón, Estampado con bloques, Kerotakis, Damasco y brocado, Papiros de Leiden y Estocolmo, Transmutación alquímica de metales, Tratados de Zósimo de Panópolis, Vidrio dicroico con nanopartículas, Dorado por reducción del cobre, Grandes piezas de hierro soldado, Tinta ferrogálica.

### Fase E29 · Antigüedad clásica 3/8 · Energía y electricidad · Electrónica, información y comunicación · Transporte, exploración y espacio

45 artículos pendientes.

- [ ] A · [Molino hidráulico de engranajes](es/energia/molino-agua.md)
- [ ] B · [Tornillo y prensa de tornillo](es/energia/tornillo.md)
- [ ] B · [Árbol de levas](es/energia/arbol-levas.md)
- [ ] B · [Manivela](es/energia/manivela.md)
- [ ] B · [Biela-manivela](es/energia/biela-manivela.md)
- [ ] B · [Códice](es/comunicacion/codice.md)
- [ ] B · [Eje delantero pivotante](es/transporte/eje-giratorio.md)

Entradas (C) pendientes: Cabrestante y torno, Turba, Vela de cera o sebo, Cables de bambú trenzado, Polipasto, Suspensión cardán, Arco de cardar, Dioptra, Molino de rodezno, Perforación profunda a percusión, Transmisión por correa, Uso del gas natural, Rueda de alimentación superior, Odómetro, Autómatas de Herón, Eolípila, Aventadora de manivela, Fuelles de órgano, Ventilador rotativo, Carro que apunta al sur, Los cinco tipos de espías, Tablillas de bambú, Escítala, Cámara oscura, Escritura maya, Kharosthi, Escritura brahmi, Tinta invisible, Unificación de la escritura china, Signos de puntuación y acentos, Mecanismo de Anticitera, Notas tironianas, Cifrado César, Estratagemas, Frumentarios, Alfabeto rúnico, Alfabeto copto, Ogam.

### Fase E30 · Antigüedad clásica 4/8 · Transporte, exploración y espacio · Construcción

40 artículos pendientes.

- [ ] B · [Groma y nivelación](es/transporte/groma.md)
- [ ] B · [Calzada pavimentada](es/transporte/calzada.md)
- [ ] B · [Astrolabio](es/transporte/astrolabio.md)
- [ ] B · [Timón de codaste](es/transporte/timon-codaste.md)
- [ ] B · [Geografía de Ptolomeo](es/cartografia/geografia-ptolomeo.md)
- [ ] B · [Junco con mamparos estancos](es/transporte/junco.md)
- [ ] B · [Vela latina](es/transporte/vela-latina.md)
- [ ] B · [Estribo](es/transporte/estribo.md)
- [ ] B · [Acueducto](es/construccion/acueducto.md)
- [ ] B · [Pirámide mesoamericana](es/construccion/templo-maya.md)
- [ ] B · [Bomba de pistones](es/construccion/bomba-impelente.md)

Entradas (C) pendientes: Ancla de hierro con cepo, Camino Real persa, Escandallo, Periplo de Hannón, Periplos y derroteros, Puente de barcas, Puerto artificial, Cometa, Juguete de hélice, Quinquerreme, Viaje de Piteas, Arnés de pechera, Faro, Medida de la circunferencia terrestre, Calzadas de Qin, Silla de armazón rígido, Mapas de Mawangdui, Red de latitud y longitud, Ruta de la Seda, Hitos de distancia, Cursus publicus, Naves de Nemi, Periplo del mar Eritreo, Carretilla, Farolillo de aire caliente, Forma Urbis Romae, Cartografía con cuadrícula, Cercha de madera, Trazado hipodámico.

### Fase E31 · Antigüedad clásica 5/8 · Construcción · Ciencia y medida

31 artículos pendientes.

- [ ] A · [Elementos](es/matematicas/elementos.md)
- [ ] A · [Trigonometría](es/matematicas/trigonometria.md)
- [ ] B · [Varillas de cálculo](es/matematicas/varillas-calculo.md)
- [ ] B · [Método de exhaución](es/matematicas/exhaucion.md)
- [ ] B · [Lógica silogística](es/matematicas/silogismo.md)
- [ ] B · [Zoología de Aristóteles](es/biologia/historia-animales.md)
- [ ] B · [Algoritmo de Euclides](es/matematicas/algoritmo-euclides.md)
- [ ] B · [Ley de la palanca](es/fisica/ley-palanca.md)
- [ ] B · [Principio de Arquímedes](es/fisica/hidrostatica.md)

Entradas (C) pendientes: Partenón, Teatro de acústica calculada, Dujiangyan, Compuerta de canal, Estupa, Tornillo de Arquímedes, Canal de Ling, Gran Muralla de Qin, Templos excavados en la roca, Basílica, Sifón invertido, Bloque de viviendas, Hipocausto, Puente de arcos romano, De architectura, Pont du Gard, Anfiteatro, Molinos de Barbegal, Vidrio de ventana, Cúpula de hormigón, Presa de contrafuertes, Teotihuacán.

### Fase E32 · Antigüedad clásica 6/8 · Ciencia y medida

61 artículos pendientes.

- [ ] B · [Secciones cónicas](es/matematicas/conicas.md)
- [ ] B · [Los nueve capítulos del arte matemático](es/matematicas/nueve-capitulos.md)
- [ ] B · [Sistema geocéntrico de Ptolomeo](es/fisica/geocentrismo.md)

Entradas (C) pendientes: Compás, Inconmensurables, Paradojas de Zenón, Teoría de los cuatro elementos, Ciclo metónico, Atomismo, Pluviómetro, Catálogo de Gan De y Shi Shen, Acústica de teatros, Esfericidad de la Tierra, Física aristotélica, Sobre las piedras, Botánica de Teofrasto, Cero posicional babilonio, Signo de posición vacía, Óptica geométrica de Euclides, Lógica proposicional estoica, Vacío intersticial, Heliocentrismo de Aristarco, Clepsidra de caudal constante, El método, Esfera armilar, Medida del círculo, Neumática de Filón, Volumen y superficie de la esfera, Criba de Eratóstenes, El arenario, Balanza romana, Combinatoria de Piṅgala, Modelo de epiciclos y deferentes, Espejos ustorios, Catálogo de estrellas y magnitudes, Precesión de los equinoccios, Números negativos, Ábaco romano de bolsillo, De la naturaleza de las cosas, Torre de los Vientos, Veleta, Calendario juliano, Cero mesoamericano, Cuenta larga mesoamericana, Corobate, Resonadores de teatro, Fórmula de Herón, Historia natural de Plinio, Introducción a la aritmética, Sismoscopio, Almagesto, Tabla de cuerdas del Almagesto, Tablas de refracción, Supernova de 185, Arithmetica, Algoritmo de Liu Hui para pi, Colección matemática de Pappus, Escuela de Hipatia, Teorema chino del resto, Pi con siete decimales, Aryabhatiya.

### Fase E33 · Antigüedad clásica 7/8 · Medicina · Guerra y defensa

53 artículos pendientes.

- [ ] A · [Medicina hipocrática](es/medicina/medicina-hipocratica.md)
- [ ] B · [De materia medica](es/medicina/materia-medica.md)
- [ ] B · [Medicina galénica](es/medicina/galeno.md)
- [ ] B · [Legión manipular](es/doctrinas/legion-manipular.md)
- [ ] B · [Legión de cohortes](es/doctrinas/legion-cohortal.md)

Entradas (C) pendientes: Cirugía de Sushruta, Asclepeion, Examen de la orina, Juramento hipocrático, Teoría de los cuatro humores, Teoría miasmática, Generación espontánea, Disección humana en Alejandría, Medida del pulso, Acupuntura, Canon interno del Emperador Amarillo, Charaka Samhita, Termas, Hospital militar romano, De medicina de Celso, Instrumental quirúrgico romano, Anestesia de Hua Tuo, Tratado de las fiebres, El arte de la guerra, Elefantes de guerra, Táctica de espolón, Carros falcados, Alambre de hierro forjado, Falcata ibérica, Gastrafetes, Orden oblicuo, Ballesta de repetición, Falange macedónica, Sarisa macedonia, Trabuquete de tracción, Catapulta de torsión, Helépolis, Cota de malla, Pilum, Corvus, Escorpión, Gladius hispaniensis, Producción normalizada de armas, Cruce de los Alpes, Caballería catafracta, Campamento de marcha, Intendencia romana, Lorica segmentata, Limes, Carroballista, Forja con soldadura de patrón, Arco compuesto con refuerzos de hueso, Onagro.

### Fase E34 · Antigüedad clásica 8/8 · Sociedad, cultura y música

19 artículos pendientes.

- [ ] B · [Servicio postal estatal](es/sociedad/servicio-postal.md)
- [ ] B · [Academia de Atenas](es/sociedad/academia.md)
- [ ] B · [Órgano hidráulico](es/musica/organo-hidraulico.md)
- [ ] B · [Provincias romanas](es/politica/provincias-romanas.md)
- [ ] B · [Burocracia imperial china](es/politica/burocracia-qin.md)

Entradas (C) pendientes: Taxila, Ley de las Doce Tablas, Campanas del marqués Yi de Zeng, Banqueros de Atenas, Gramática de Pāṇini, Préstamo a la gruesa, Liceo de Aristóteles, Museo y Biblioteca de Alejandría, Monopolio de la sal y el hierro, Navegación con los monzones, Vigiles, Res gestae, Epitafio de Seikilos, Nalanda.

## Bloque 6 · Edad Media

### Fase E35 · Edad Media 1/7 · Piedra, fuego y subsistencia · Materiales, metales y química

25 artículos pendientes.

- [ ] B · [Arado pesado con ruedas](es/subsistencia/arado-pesado.md)
- [ ] B · [Destilación de alcohol](es/subsistencia/destilacion-alcohol.md)
- [ ] A · [Alto horno europeo](es/metalurgia/alto-horno.md)
- [ ] A · [Ácidos minerales](es/quimica/acido-nitrico.md)
- [ ] A · [Trefilería hidráulica](es/metalurgia/trefilado-hidraulico.md)
- [ ] B · [Hilera de trefilar](es/metalurgia/hilera.md)
- [ ] B · [Porcelana](es/materiales/porcelana.md)
- [ ] B · [Loza estannífera](es/materiales/loza-estannifera.md)
- [ ] B · [Retorta de vidrio](es/quimica/retorta.md)

Entradas (C) pendientes: Collera rígida, Rotación trienal, Cítricos en el Mediterráneo, Revolución agrícola andalusí, Caña de azúcar en el Mediterráneo, Tenedor de mesa, Arroz de Champa, Pólderes, Cerveza con lúpulo, Libro de agricultura de Ibn al-Awwam, Guadaña, Concejo de la Mesta, Aguardientes, Oveja merina, Andenes, Cerveza de baja fermentación.

### Fase E36 · Edad Media 2/7 · Materiales, metales y química · Energía y electricidad

43 artículos pendientes.

- [ ] B · [Pólvora negra](es/quimica/polvora.md)
- [ ] B · [Rueca (torno de hilar)](es/materiales/rueca.md)
- [ ] B · [Zinc metálico destilado](es/metalurgia/zinc.md)
- [ ] B · [Minería profunda centroeuropea](es/metalurgia/mineria-plata-sajona.md)
- [ ] B · [Hojalata](es/metalurgia/hojalata.md)
- [ ] A · [Tren de engranajes de precisión](es/energia/engranaje-reloj.md)
- [ ] B · [Autómatas de al-Jazari](es/energia/reloj-agua-automata.md)
- [ ] B · [Molino de torre](es/energia/molino-torre.md)

Entradas (C) pendientes: Acero por cofusión, Azul ultramar, Corpus jabiriano, Sal amoníaco, Reflejo metálico, Horno tatara, Secreto de los secretos, Bronce de campanas, Destilación de agua de rosas, Jabón duro de aceite, Telar horizontal de pedales, Vidrio potásico, Farga catalana, Punto de aguja, Vidrio plano por cilindro, Molino papelero, Azulejo, Afino en forja baja, Arsénico (As), Botón con ojal, Malacate de caballerías, Refinado del salitre, Terciopelo, Vidrieros de Murano, Aceite de vitriolo, Agua regia, Stückofen, Arsenal de Venecia, Azul y blanco bajo cubierta, Vidrio plano por corona, Mayólica, Berbiquí, Molinos flotantes, Puente colgante de cadenas de hierro, Puente de arco rebajado.

### Fase E37 · Edad Media 3/7 · Energía y electricidad · Electrónica, información y comunicación · Transporte, exploración y espacio

48 artículos pendientes.

- [ ] B · [Impresión xilográfica](es/comunicacion/xilografia.md)
- [ ] B · [Tallado de lentes](es/comunicacion/tallado-lentes.md)
- [ ] B · [Nomenclátor](es/inteligencia/nomenclator.md)
- [ ] B · [Dromon](es/transporte/dromon.md)
- [ ] B · [Barco vikingo](es/transporte/drakkar.md)
- [ ] B · [Brújula magnética](es/transporte/brujula.md)
- [ ] B · [Cohete de pólvora](es/espacio/cohete-polvora.md)
- [ ] B · [Carraca](es/transporte/carraca.md)

Entradas (C) pendientes: Molino de mareas, Molino de papel de Bagdad, Libro de los artificios ingeniosos, Molino de viento de eje vertical, Destilación de nafta, Aceite de ballena, Batán hidráulico, Gran estructura de madera ensamblada, Transmisión por cadena, Martinete hidráulico, Volante de inercia, Yingzao Fashi, Molino de viento de poste, Bomba de succión de doble efecto, Libro de los ingenios mecánicos, Sierra hidráulica, Carbón mineral doméstico, Torno de pértiga y pedal, Molino de drenaje, Quipu, Barid, Puntos diacríticos árabes, Minúscula carolina, Análisis de frecuencias, Alfabeto glagolítico, Alfabeto cirílico, Silabarios kana, Tipos móviles, Letra gótica, Códice de Dresde, Tipos móviles de metal, Jikji, Pintura al óleo, Salvoconducto y pasaporte, Libros xilográficos, Grabado en cobre (buril), Tinta al aceite, Aleación tipográfica, Hangul, Molde manual ajustable.

### Fase E38 · Edad Media 4/7 · Transporte, exploración y espacio · Construcción · Ciencia y medida

52 artículos pendientes.

- [ ] B · [Carabela](es/transporte/carabela.md)
- [ ] B · [Arco de herradura y polilobulado](es/construccion/arco-herradura.md)
- [ ] B · [Esclusa de dos compuertas](es/construccion/esclusa.md)
- [ ] B · [Numeración decimal posicional](es/matematicas/numeracion-decimal.md)
- [ ] B · [Tabla de senos](es/matematicas/tabla-senos.md)
- [ ] B · [Cero como número](es/matematicas/cero.md)

Entradas (C) pendientes: Dhow cosido, Construcción a esqueleto, Intento de planeo de Ibn Firnás, Herradura clavada, Knarr, Europeos en América, Compartimentos estancos, Barco de ruedas de paletas, Coca hanseática, Tabula Rogeriana, Timón de codaste en Europa, Puente de Aviñón, Viajes de Marco Polo, Carta portulana, Brújula de bitácora, Galera mercante veneciana, Viajes de Ibn Battuta, Ponte Vecchio, Atlas catalán, Puente colgante de cuerdas, Mapa Kangnido, Flotas de Zheng He, Cuadrante náutico, Navegación de altura por latitud, Qhapaq Ñan, Cúpula sobre pechinas, Presa de arco, Gran Canal de China, Arcos superpuestos de Córdoba, Plano de Saint Gall, Acequias y tribunal de aguas, Mocárabes, Arco apuntado, Bóveda de crucería, Vidriera emplomada, Estructura gótica, Angkor Wat, Chimenea de muro, Rosetón, Arbotante, Cantería andina, Cuaderno de Villard de Honnecourt, Gran Zimbabue, Tenochtitlan, Palacios nazaríes, Cúpula de doble casco sin cimbra.

### Fase E39 · Edad Media 5/7 · Ciencia y medida

46 artículos pendientes.

- [ ] B · [Álgebra](es/matematicas/algebra.md)
- [ ] B · [Aritmética con cifras hindúes](es/matematicas/aritmetica-indoarabiga.md)
- [ ] B · [Tangente y trigonometría esférica](es/matematicas/funcion-tangente.md)
- [ ] B · [Óptica de Alhacén](es/fisica/optica-alhacen.md)
- [ ] B · [Cifras indoarábigas en Europa](es/matematicas/liber-abaci.md)
- [ ] B · [Reloj mecánico de escape](es/medicion/escape-mecanico.md)
- [ ] B · [Gafas](es/fisica/gafas.md)
- [ ] B · [Reloj de muelle](es/medicion/reloj-muelle.md)
- [ ] B · [Perspectiva lineal](es/matematicas/perspectiva.md)

Entradas (C) pendientes: Reloj de incienso, Solución general de la cuadrática, Escape hidráulico, Sobre el cálculo del tiempo, Astrolabio planisférico islámico, Cuadrante astronómico, Regla de los números amigos, Inscripción del cero de Gwalior, Reloj de vela, Fracciones decimales árabes, Ley de la refracción de Ibn Sahl, Ábaco de Gerberto, Astrolabio en Europa, Piedra de lectura, Razonamiento por inducción, Supernova de 1006, Álgebra de polinomios, Cámara oscura explicada, Densidades de Al-Biruni, Radio terrestre de Al-Biruni, Triángulo aritmético, Supernova del Cangrejo, Azafea, Cúbicas por intersección de cónicas, Crítica del postulado de las paralelas, Tablas toledanas, Ensayos de la laguna de los sueños, Torre de reloj astronómico, Lilavati, Móvil perpetuo, Ábaco chino de bolas, Sucesión de Fibonacci, Reloj del elefante, Óptica y método de Grosseteste, Par de Tusi, Solución numérica de polinomios, Vidrio claro veneciano.

### Fase E40 · Edad Media 6/7 · Ciencia y medida · Medicina · Guerra y defensa

52 artículos pendientes.

- [ ] B · [Hospital (bimaristán)](es/medicina/hospital.md)
- [ ] B · [Canon de medicina](es/medicina/canon-avicena.md)
- [ ] B · [Disección humana académica](es/medicina/diseccion-academica.md)
- [ ] B · [Cuarentena](es/medicina/cuarentena.md)
- [ ] B · [Bombas de pólvora](es/militar/bomba-polvora.md)
- [ ] B · [Cañón de mano](es/militar/canon-mano.md)
- [ ] B · [Bombarda](es/militar/bombarda.md)

Entradas (C) pendientes: Observatorio de Maraga, Trigonometría como disciplina propia, Opus maius de Roger Bacon, Carta sobre el imán, Tablas alfonsíes, Libros del saber de astronomía, Torquetum, Reloj público de torre, Explicación del arcoíris, Reloj de arena, Teorema de la velocidad media, Ballestilla, Teoría del ímpetu, Modelos planetarios sin ecuante, Representación gráfica de Oresme, Astrario, Series infinitas de Kerala, Reloj astronómico de Praga, Grandes cuadrantes de observatorio, Observatorio de Samarcanda, Pi con dieciséis decimales, Caracol, Farmacia, Historias clínicas, Distinción de viruela y sarampión, Tratado quirúrgico de Albucasis, Tratados médicos de Maimónides, Circulación pulmonar, Anatomia de Mondino, Chirurgia magna, Lazareto, Strategikon, Fuego griego, Loriga de malla, Espadas Ulfberht, Acero de Damasco, Lanzallamas de bomba doble, Ballesta medieval europea, Castillo de mota y patio, Lanza de fuego, Sable japonés de temple diferencial, Silla de arzones altos, Torre del homenaje de piedra, Ballesta de estribo, Carga con lanza en ristre.

### Fase E41 · Edad Media 7/7 · Guerra y defensa · Sociedad, cultura y música

57 artículos pendientes.

- [ ] B · [Universidad](es/sociedad/universidad.md)
- [ ] B · [Polifonía escrita](es/musica/polifonia.md)
- [ ] B · [Letra de cambio](es/sociedad/letra-cambio.md)
- [ ] B · [Parlamento modelo](es/politica/parlamento-ingles.md)
- [ ] B · [Banco público de depósito](es/sociedad/banca-deposito.md)

Entradas (C) pendientes: Carga de caballería pesada, Trabuquete de contrapeso, Castillo concéntrico, Arco compuesto mongol, Matacán, Punta de flecha perforante, Yelmo cilíndrico, Organización decimal mongola, Flechas de fuego, Arco largo de guerra, Minas terrestres, Cañón de bronce de Xanadú, Schiltron, Alabarda, Ballesta de torno, Pavés, Arqueros y caballeros desmontados, Brigantina, Espada larga a dos manos, Ballesta de verga de acero, Cañón de duelas de hierro forjado, Tronera para artillería, Cranequín, Armadura completa de placas, Cuadro de picas, Pólvora granulada, Wagenburg husita, Compañías de ordenanza, Exámenes imperiales, Levas feudales, Enviados del señor, Casa de la Sabiduría, Notación de neumas, Althing, Escuela médica de Salerno, Papel moneda, Pauta y solmisación, Hospitales de las órdenes, Gremios, Escuela de traductores de Toledo, Licencia para ejercer la medicina, Ferias de Champaña, Cortes de León, Carta Magna, Florín de oro, Siete Partidas, Notación mensural, Madraza de Sankore, Seguro marítimo, Liga Hanseática, Órgano de tubos con teclado, Clavicordio y clave.

## Bloque 7 · Edad Moderna

### Fase E42 · Edad Moderna 1/10 · Piedra, fuego y subsistencia · Materiales, metales y química

20 artículos pendientes.

- [ ] B · [Intercambio colombino](es/subsistencia/intercambio-colombino.md)
- [ ] A · [Laminador y cortadora](es/metalurgia/laminador.md)
- [ ] A · [Fundición con coque](es/metalurgia/coque.md)
- [ ] A · [Análisis mineral por vía húmeda](es/quimica/analisis-mineral.md)
- [ ] A · [Acero fundido al crisol](es/metalurgia/acero-crisol.md)
- [ ] B · [Cristallo veneciano](es/materiales/cristallo.md)
- [ ] B · [Espejo de vidrio azogado](es/materiales/espejo-vidrio-azogue.md)
- [ ] B · [Fósforo](es/quimica/fosforo.md)
- [ ] B · [Vidrio de plomo](es/materiales/vidrio-plomo.md)
- [ ] B · [Horno de reverbero](es/metalurgia/horno-reverbero.md)

Entradas (C) pendientes: Café tostado, El tomate en Europa, Tabaco, La patata en Europa, Trapiche de tres rodillos, Desecación de los Fens, Vino espumoso en botella, Sembradora mecánica de Tull, Arado de Rotherham, Rotación cuatrienal de Norfolk.

### Fase E43 · Edad Moderna 2/10 · Materiales, metales y química · Energía y electricidad

51 artículos pendientes.

- [ ] B · [Porcelana dura europea](es/materiales/porcelana-europea.md)
- [ ] B · [Cobalto (Co)](es/quimica/elemento-cobalto.md)
- [ ] B · [Ácido sulfúrico en cámaras de plomo](es/quimica/acido-sulfurico-camaras.md)
- [ ] B · [Bomba aspirante de pistón](es/energia/bomba-aspirante.md)
- [ ] B · [Máquina electrostática de fricción](es/electricidad/maquina-friccion.md)
- [ ] B · [Marmita de Papin](es/energia/digestor-papin.md)
- [ ] B · [Máquina atmosférica de Newcomen](es/energia/maquina-newcomen.md)

Entradas (C) pendientes: Apartado con ácido nítrico, Bomba de rosario, Bronce de cañones, Crisoles de Hesse, Encaje de bolillos y aguja, Método valón, Rueca de pedal, Antimonio (Sb), Éter etílico, Cañones de hierro colado, Grafito de Borrowdale, Prensa de volante para acuñar, Vagoneta sobre raíles de madera, Ventilación forzada, Beneficio de patio, De re metallica, Lápiz con funda de madera, Porcelana blanda, Telar de medias, Hornos de destilación de Glauber, Trompa de agua, Vitalismo químico, Telar holandés de cintas, Horno de cementación, Sal de Glauber, Voladura con pólvora, Arte de los metales, Gas, Ácido clorhídrico, Algodón estampado, Ácido sulfúrico fumante, El químico escéptico, Vidrio plano colado, Teoría del flogisto, Ácido acético concentrado, Azul de Prusia, Proceso galés del cobre, Cobre blíster, Cuba neumática, Hojalata laminada, Lanzadera volante, Ácido sulfúrico «por la campana», Carda mecánica, Platino (Pt).

### Fase E44 · Edad Moderna 3/10 · Energía y electricidad · Electrónica, información y comunicación · Transporte, exploración y espacio

45 artículos pendientes.

- [ ] B · [Botella de Leyden](es/electricidad/botella-leyden.md)
- [ ] A · [Imprenta de tipos móviles](es/comunicacion/imprenta.md)
- [ ] B · [Periódico impreso](es/comunicacion/periodico.md)
- [ ] A · [Navío de línea](es/transporte/navio-linea.md)
- [ ] B · [Coche de caja suspendida](es/transporte/carruaje-suspension.md)

Entradas (C) pendientes: Rueda hidráulica de costado, Tornillo y tuerca metálicos, Estudios de máquinas de Leonardo, Compuertas de busco, Cojinetes de rodillos, Torno de roscar, Aserradero de viento, Pozos de petróleo excavados, De Magnete, Versorium, Termostato de Drebbel, Ballesta de suspensión, Máquina de elevar agua por fuego, Válvula de seguridad, Cilindro y pistón de vapor, Bomba de vapor de Savery, Conducción eléctrica, Dos clases de electricidad, Orientación automática del molino, Batería de botellas de Leyden, Disco de Alberti, Correo de postas de los Taxis, Relaciones de los embajadores, Secretarios de cifra, Aguafuerte, Cifrado de Vigenère, Red de Walsingham, Apertura del correo, Regla de cálculo, Reloj calculador de Schickard, Gabinete negro, Lectura de gacetas extranjeras, Grabado a la manera negra, Pascalina, Gran Cifra de Luis XIV, Linterna mágica, Calculadora de Leibniz, Depósito de la Guerra, Periódico diario, Cancillería secreta de Viena.

### Fase E45 · Edad Moderna 4/10 · Transporte, exploración y espacio · Construcción · Ciencia y medida

47 artículos pendientes.

- [ ] B · [Astrolabio náutico](es/transporte/astrolabio-nautico.md)
- [ ] B · [Travesía del Atlántico](es/cartografia/viaje-colon.md)
- [ ] B · [Galeón](es/transporte/galeon.md)
- [ ] B · [Triangulación](es/cartografia/triangulacion.md)
- [ ] A · [Telescopio refractor](es/fisica/telescopio.md)

Entradas (C) pendientes: Nao, Tablas de declinación solar, Paso del cabo de Buena Esperanza, Globo terráqueo, Tornillo aéreo y ornitóptero, Ruta marítima a la India, Llegada a Brasil, Porta de cañón, Mapa con el nombre de América, Avistamiento del Pacífico, Primera circunnavegación, Plancheta, Tornaviaje del Pacífico, Flota de Indias, Proyección de Mercator, Atlas moderno, Expedición de Francisco Hernández, Teodolito, Corredera, Cadena de agrimensor, Submarino de Drebbel, Servicio de diligencias, Canal de Briare, Viajes de Tasman, Transporte público urbano, Carreteras de peaje, Campana de buceo con suministro de aire, Faro de Eddystone, Rueda de timón, Goleta, Estrecho de Bering, Octante, Achatamiento de la Tierra, Fragata, Sillería inca, De re aedificatoria, Cúpula de San Pedro, Inodoro de cisterna, Taj Mahal, Canal du Midi, Palacio y jardines de Versalles, Ensayos de resistencia de materiales.

### Fase E46 · Edad Moderna 5/10 · Ciencia y medida

12 artículos pendientes.

- [ ] A · [Barómetro de mercurio](es/fisica/barometro.md)
- [ ] A · [Bomba de vacío](es/fisica/bomba-vacio.md)
- [ ] A · [Cálculo infinitesimal](es/matematicas/calculo.md)
- [ ] A · [Mecánica y gravitación de Newton](es/fisica/principia.md)
- [ ] B · [Heliocentrismo copernicano](es/fisica/heliocentrismo.md)
- [ ] B · [Solución de cúbicas y cuárticas](es/matematicas/cubica.md)
- [ ] B · [Números complejos](es/matematicas/complejos.md)
- [ ] B · [Fracciones decimales](es/matematicas/decimales.md)
- [ ] B · [Álgebra simbólica](es/matematicas/notacion-simbolica.md)
- [ ] B · [Isocronismo del péndulo](es/fisica/isocronismo-pendulo.md)
- [ ] B · [Leyes de Kepler](es/fisica/leyes-kepler.md)
- [ ] B · [Descubrimientos telescópicos](es/fisica/observaciones-galileo.md)

### Fase E47 · Edad Moderna 6/10 · Ciencia y medida

18 artículos pendientes.

- [ ] B · [Telescopio astronómico de dos lentes convexas](es/fisica/telescopio-kepleriano.md)
- [ ] B · [Logaritmos](es/matematicas/logaritmos.md)
- [ ] B · [Microscopio compuesto](es/fisica/microscopio.md)
- [ ] B · [Ley de la refracción](es/fisica/ley-snell.md)
- [ ] B · [Geometría analítica](es/matematicas/geometria-analitica.md)
- [ ] B · [Cinemática de la caída](es/fisica/caida-libre.md)
- [ ] B · [Micrómetro de tornillo](es/medicion/micrometro.md)
- [ ] B · [Geometría proyectiva](es/matematicas/geometria-proyectiva.md)
- [ ] B · [Teoría de la probabilidad](es/matematicas/probabilidad.md)
- [ ] B · [Reloj de péndulo](es/medicion/reloj-pendulo.md)
- [ ] B · [Espato de Islandia](es/fisica/cristal-islandia.md)
- [ ] B · [Ley de Boyle](es/fisica/ley-boyle.md)
- [ ] B · [Tablas de mortalidad](es/matematicas/tablas-mortalidad.md)
- [ ] B · [Telescopio reflector](es/fisica/telescopio-reflector.md)
- [ ] B · [Descomposición de la luz blanca](es/fisica/dispersion-luz.md)
- [ ] B · [Velocidad finita de la luz](es/fisica/velocidad-luz.md)
- [ ] B · [Ecuaciones diferenciales](es/matematicas/ecuaciones-diferenciales.md)
- [ ] B · [Termómetro de mercurio](es/fisica/termometro.md)

### Fase E48 · Edad Moderna 7/10 · Ciencia y medida

68 artículos pendientes.

- [ ] B · [Series de Taylor](es/matematicas/series-taylor.md)
- [ ] B · [Análisis de funciones](es/matematicas/analisis-euler.md)

Entradas (C) pendientes: Anemómetro, Higrómetro, Lentes cóncavas para miopes, Notación algebraica abreviada, De triangulis omnimodis, Signos + y −, Contabilidad por partida doble, Herbarios ilustrados, Jardín botánico universitario, Gabinetes de historia natural, Signo =, Libro de los juegos de azar, Torno de pulir lentes, Supernova de Tycho, Observaciones de precisión, Aguja de minutos, Cometa más allá de la Luna, Calendario gregoriano, Equilibrio en el plano inclinado, Compás de proporción, Imagen invertida en la retina, Dioptrice, Manchas solares, Logaritmos decimales, Tercera ley de Kepler, Tablas de progresiones de Bürgi, Calibre de nonio, Nonio, Método de los indivisibles, Leyes de la cuerda vibrante, Máximos, mínimos y tangentes, Velocidad del sonido, Tránsito de Venus de 1639, Pequeño teorema de Fermat, Termómetro sellado de alcohol, Conservación de la cantidad de movimiento, Vórtices cartesianos, La presión disminuye con la altura, Trompetilla y megáfono, Principio de Pascal, Red de observación meteorológica, Anillos de Saturno y Titán, Titán, Aritmética de los infinitos, Escape de áncora, Esperanza matemática, El sonido necesita un medio, Ley de Hooke, Nivel de burbuja, Ocular de dos lentes, Principio del tiempo mínimo, Telescopio gregoriano, Binomio generalizado, Difracción, Característica universal, Observatorio de París, Tablas de los satélites de Júpiter, Doble refracción, Metamorfosis de los insectos, Método de Newton, Origen orgánico de los fósiles, Principios de la estratigrafía, Distancia al Sol, Telescopio Cassegrain, Fuerza centrífuga, Microscopio simple de gran aumento.

### Fase E49 · Edad Moderna 8/10 · Ciencia y medida · Medicina

56 artículos pendientes.

- [ ] A · [Anatomía humana por disección](es/medicina/anatomia-vesalio.md)
- [ ] B · [Circulación de la sangre](es/medicina/circulacion.md)
- [ ] B · [Clasificación linneana](es/medicina/clasificacion-linneo.md)
- [ ] B · [Ensayo clínico controlado](es/medicina/ensayo-clinico.md)

Entradas (C) pendientes: Anillos de Newton, Cálculo de Leibniz, Observatorio de Greenwich, Telescopios de gran focal, Volante con espiral, Ley de Mariotte, Espermatozoides, Principio de Huygens, Determinantes, Notación diferencial de Leibniz, Concepto biológico de especie, Fuerza viva, Mapa de los vientos alisios, Género botánico, Sexualidad de las plantas, Primer manual de cálculo, Armónicos, Aritmética binaria, Teoría corpuscular de la luz, Órbita periódica de un cometa, Ley de los grandes números, Escape de reposo, Espejo parabólico de speculum, Escape de cilindro, Péndulo de parrilla, Aberración de la luz, Fotometría, Distribución normal, Lente acromática, Problema de Basilea, Reloj marino H1, Teoría de grafos, El número e, Hidrodinámica, Escala Celsius, Principio de d'Alembert, Cálculo de variaciones, Principio de mínima acción, Ecuación de ondas, Nutación del eje terrestre, Historia natural de Buffon, Cepillo de dientes de cerdas, Cesárea con supervivencia materna, Mano de hierro articulada, Dibujos anatómicos de Leonardo, Iatroquímica, Boletines de mortalidad, Ligadura de arterias, Teoría del contagio, Variolización, Silla de ruedas, Fórceps obstétrico.

### Fase E50 · Edad Moderna 9/10 · Medicina · Guerra y defensa

56 artículos pendientes.

- [ ] A · [Arcabuz de mecha](es/militar/arcabuz.md)
- [ ] B · [Cañón de bronce fundido de una pieza](es/militar/canon-bronce.md)
- [ ] B · [Ánima rayada](es/militar/anima-rayada.md)
- [ ] B · [Línea de batalla](es/doctrinas/linea-batalla.md)

Entradas (C) pendientes: Válvulas de las venas, Vasos linfáticos, Corteza de quina, Glóbulos rojos, Láudano, Capilares, Células, Transfusión de sangre, Experimento de Redi, Hospital de inválidos, Microorganismos, Observación clínica y nosología, Nostalgia, Enfermedades de los trabajadores, Enseñanza clínica junto al enfermo, Torniquete de tornillo, Variolización en Europa, Odontología científica, Presión arterial, Extracción de la catarata, Mortero de asedio, Grandes bombardas de bronce, Cureña con muñones, Bala de hierro colado, Cuadro de piqueros suizos, Espada ropera, Fortificación abaluartada, Coronelía, Mina explosiva de asedio, Llave de rueda, Mosquete, Pistola, Tercio, Infantería de marina, Batalla de galeras en línea de frente, Brulotes, Fuego por descargas, Llave de chispa, Artillería ligera de campaña, Brigada sueca, Uniforme militar, Granadas y granaderos, Sistema de almacenes, Bayoneta, Asedio por paralelas, Bayoneta de cubo, Flota en potencia, Guerra de corso, Orden lineal, Cuerpo de ingenieros militares, Barrenado de cañones en macizo, Instrucción prusiana.

### Fase E51 · Edad Moderna 10/10 · Sociedad, cultura y música

38 artículos pendientes.

- [ ] B · [Sociedad anónima y bolsa](es/sociedad/sociedad-acciones.md)
- [ ] B · [Intendentes](es/politica/intendentes.md)
- [ ] B · [Sociedades científicas](es/sociedad/sociedades-cientificas.md)
- [ ] B · [Cameralismo](es/politica/cameralismo.md)

Entradas (C) pendientes: Embajada permanente, Ley de patentes, Santa Hermandad, Sistema de consejos, Imprenta musical, Panfletos impresos, Bolsa de Amberes, Progresiones y exponentes, Violín, Temperamento igual, Deuda pública consolidada, Ley de pobres, Ópera, Método experimental, Congregación para la Propagación de la Fe, Gaceta oficial, Paz de Westfalia, Actas de Navegación, Billetes de banco europeos, Manufacturas reales, Revista científica, Teniente general de policía, Banco central, Hábeas corpus, Primeros partidos, Seguro contra incendios, Lloyd's, Declaración de derechos inglesa, Pianoforte, Derecho de autor, Diapasón, Revisión por pares, Bow Street Runners, Catastro de Ensenada.

## Bloque 8 · Primera Revolución Industrial

### Fase E52 · Primera Revolución Industrial 1/19 · Piedra, fuego y subsistencia · Materiales, metales y química

27 artículos pendientes.

- [ ] B · [Refrigeración por compresión de vapor](es/subsistencia/refrigeracion-compresion.md)
- [ ] B · [Pasteurización](es/subsistencia/pasteurizacion.md)
- [ ] A · [Pudelado y laminado](es/metalurgia/pudelado.md)
- [ ] A · [Vidrio óptico homogéneo](es/materiales/vidrio-optico.md)
- [ ] A · [Aislamiento electrolítico de potasio y sodio](es/quimica/electroquimica-davy.md)
- [ ] A · [Cristalización fraccionada](es/quimica/cristalizacion-fraccionada.md)

Entradas (C) pendientes: Cría selectiva del ganado, Escuela de veterinaria, Agua carbonatada, Inseminación artificial, Trilladora mecánica, Azúcar de remolacha, Leche en polvo, Conserva por calor en recipiente cerrado, Lata de conserva, Segadora mecánica, Molienda con cilindros, Cosechadora, Arado de acero pulido, Guano como fertilizante, Química agrícola, Superfosfato, Levadura prensada, Tableta de chocolate, Leche condensada, Eolitos, Margarina.

### Fase E53 · Primera Revolución Industrial 2/19 · Materiales, metales y química

15 artículos pendientes.

- [ ] A · [Convertidor Bessemer](es/metalurgia/convertidor-bessemer.md)
- [ ] A · [Estructura del benceno](es/quimica/estructura-benceno.md)
- [ ] B · [Balanza analítica](es/quimica/balanza-precision.md)
- [ ] B · [Níquel (Ni)](es/quimica/elemento-niquel.md)
- [ ] B · [Dióxido de carbono](es/quimica/aire-fijo.md)
- [ ] B · [Cal hidráulica](es/materiales/cal-hidraulica.md)
- [ ] B · [Loza fina de pasta blanca](es/materiales/loza-crema.md)
- [ ] B · [Hidrógeno](es/quimica/hidrogeno.md)
- [ ] B · [Oxígeno](es/quimica/oxigeno.md)
- [ ] B · [Cloro](es/quimica/cloro.md)
- [ ] B · [Sierra circular](es/materiales/sierra-circular.md)
- [ ] B · [Teoría de la combustión por oxígeno](es/quimica/combustion-lavoisier.md)
- [ ] B · [Telar mecánico](es/materiales/telar-mecanico.md)
- [ ] B · [Circonio (Zr)](es/quimica/elemento-circonio.md)
- [ ] B · [Sosa Leblanc](es/quimica/proceso-leblanc.md)

### Fase E54 · Primera Revolución Industrial 3/19 · Materiales, metales y química

18 artículos pendientes.

- [ ] B · [Cromo (Cr)](es/quimica/elemento-cromo.md)
- [ ] B · [Berilio (Be)](es/quimica/elemento-berilio.md)
- [ ] B · [Máquina de papel continuo](es/materiales/papel-continuo.md)
- [ ] B · [Osmio (Os)](es/quimica/elemento-osmio-iridio.md)
- [ ] B · [Platino maleable](es/metalurgia/platino-maleable.md)
- [ ] B · [Magnesio (Mg)](es/quimica/elemento-magnesio.md)
- [ ] B · [Teoría atómica](es/quimica/teoria-atomica.md)
- [ ] B · [Hipótesis de Avogadro](es/quimica/ley-avogadro.md)
- [ ] B · [Cadmio (Cd)](es/quimica/elemento-cadmio.md)
- [ ] B · [Selenio (Se)](es/quimica/elemento-selenio.md)
- [ ] B · [Cemento Portland](es/materiales/cemento-portland.md)
- [ ] B · [Silicio (Si)](es/quimica/elemento-silicio.md)
- [ ] B · [Benceno](es/quimica/benceno.md)
- [ ] B · [Síntesis de la urea](es/quimica/sintesis-urea.md)
- [ ] B · [Catálisis](es/quimica/catalisis.md)
- [ ] B · [Vulcanización](es/materiales/vulcanizacion.md)
- [ ] B · [Nitrocelulosa](es/quimica/algodon-polvora.md)
- [ ] B · [Mauveína](es/materiales/mauveina.md)

### Fase E55 · Primera Revolución Industrial 4/19 · Materiales, metales y química

59 artículos pendientes.

- [ ] B · [Horno Siemens-Martin](es/metalurgia/siemens-martin.md)
- [ ] B · [Dinamita](es/quimica/dinamita.md)
- [ ] B · [Hormigón armado](es/materiales/hormigon-armado.md)
- [ ] B · [Refinado electrolítico del cobre](es/metalurgia/refinado-electrolitico.md)
- [ ] B · [Tabla periódica](es/quimica/tabla-periodica.md)

Entradas (C) pendientes: Afino al fuego con pértiga, Soplete de análisis, Torno de precisión de Vaucanson, Bismuto (Bi), Decoración por transferencia, Doblete acromático, Tornillo para madera a máquina, Spinning jenny, Academia de minas, Hiladora hidráulica, Alpaca, Cuba de mercurio, Goma de borrar, Sistema fabril, Nitrógeno, Manganeso (Mn), Oxígeno de Priestley, Eudiómetro, Verde de Scheele, Azufre reconocido como elemento, Mule de hilar, Ácidos orgánicos aislados, Latón por aleación directa, Molibdeno (Mo), Pirómetro cerámico, Telurio (Te), Composición del agua, Estampado con cilindros, Glicerina, Wolframio (W), Blanqueo con cloro, Nomenclatura química, Carbono reconocido como elemento, Uranio (U), Estroncio (Sr), Bureta y valoración, Titanio (Ti), Desmotadora de algodón, Cubilote, Itrio (Y), Porcelana de huesos, Clavo cortado a máquina, Mina de grafito y arcilla cocida, Alcohol absoluto, Cemento natural, Ley de las proporciones definidas, Polvos de blanqueo, Cola de caseína, Niobio (Nb), Vanadio (V), Aserradero de sierra circular a vapor, Paladio (Pd), Tántalo (Ta), Cerio (Ce).

### Fase E56 · Primera Revolución Industrial 5/19 · Materiales, metales y química

75 artículos pendientes.


Entradas (C) pendientes: Fábrica de motones de Portsmouth, Iridio (Ir), Rodio (Rh), Telar de Jacquard, Potasio (K), Sodio (Na), Bario (Ba), Boro (B), Calcio (Ca), Sierra de cinta, Amarillo de cromo, Análisis orgánico con óxido de cobre, Yodo (I), Símbolos químicos modernos, Lámpara de seguridad, Litio (Li), Cal hidráulica artificial, Alcaloides, Ladrillo refractario de sílice, Naturaleza de las grasas, Protección catódica, Aluminio aislado, Selfactina, Anilina, Bromo (Br), Cerilla de fricción, Laboratorio de enseñanza, Torres de Gay-Lussac y Glover, Continua de anillos, Ultramar sintético, Viento caliente, Torio (Th), Columna de rectificación, Isomería, Refrigerante de Liebig, Análisis elemental por combustión, Mecha de seguridad, Metal Muntz, Teoría de los radicales, Desplatado del plomo, Entramado ligero de madera, Blanco de zinc, Cable de alambre de acero, Fenol, Galvanizado en caliente, Madera tratada con creosota, Lantano (La), Pala de vapor, Ozono, Tubo de pintura, Erbio (Er), Gutapercha, Terbio (Tb), Cerilla de seguridad, Mercerizado, Pasta mecánica de madera, Rutenio (Ru), Clínker a alta temperatura, Fósforo rojo, Peinadora, Síntesis total del ácido acético, Máquina de coser de doble pespunte, Cable aislado con gutapercha, Nitroglicerina, Barca de cemento armado, Laminador universal, Quiralidad molecular, Desecador y bomba de trompa, Proceso Parkes, Sosa cáustica industrial, Valencia, Sistema americano de manufactura, Teoría de los tipos, Aluminio por reducción con sodio, Extrusora de ladrillos.

### Fase E57 · Primera Revolución Industrial 6/19 · Materiales, metales y química · Energía y electricidad

39 artículos pendientes.

- [ ] A · [Máquina de vapor rotativa](es/energia/movimiento-rotativo.md)
- [ ] A · [Máquina de alta presión](es/energia/vapor-alta-presion.md)
- [ ] A · [Pila voltaica](es/electricidad/pila-volta.md)
- [ ] A · [Torno de roscar con carro](es/energia/torno-paralelo.md)

Entradas (C) pendientes: Mechero Bunsen, Bronce de aluminio, Ensayos mecánicos normalizados, Parafina, Spiegeleisen, Estufas Cowper, Colorantes azoicos, Horno anular Hoffmann, Lápiz con goma incorporada, Tetravalencia del carbono, Cesio (Cs), Congreso de Karlsruhe, Cuproníquel, Efecto de las impurezas en la conductividad del cobre, Fatiga de los metales, Matraz Erlenmeyer, Proceso Solvay, Refinería de petróleo, Rubidio (Rb), Talio (Tl), Parkesina, Indio (In), Metalografía, Trinitrotolueno, Ley de acción de masas, Contrachapado industrial, Detonador de fulminato, Tren reversible, Refinado del oro con cloro, Acero autotemplante, Alizarina sintética, Helio (He), Proceso Deacon, Colada de ánodos, Niquelado.

### Fase E58 · Primera Revolución Industrial 7/19 · Energía y electricidad

7 artículos pendientes.

- [ ] A · [Galvanómetro multiplicador](es/electricidad/galvanometro.md)
- [ ] A · [Electroimán](es/electricidad/electroiman.md)
- [ ] A · [Inducción electromagnética](es/electricidad/induccion.md)
- [ ] A · [Motor eléctrico rotativo](es/electricidad/motor-electrico.md)
- [ ] A · [Relé](es/electricidad/rele.md)
- [ ] A · [Bobina de inducción](es/electricidad/bobina-induccion.md)
- [ ] A · [Telégrafo eléctrico](es/electricidad/telegrafo-electrico.md)

### Fase E59 · Primera Revolución Industrial 8/19 · Energía y electricidad

13 artículos pendientes.

- [ ] A · [Pozo petrolífero perforado](es/energia/pozo-petroleo.md)
- [ ] A · [Ecuaciones de Maxwell](es/electricidad/ecuaciones-maxwell.md)
- [ ] A · [Dinamo autoexcitada](es/electricidad/dinamo-autoexcitada.md)
- [ ] B · [Condensador separado](es/energia/condensador-watt.md)
- [ ] B · [Lámpara de Argand](es/electricidad/lampara-argand.md)
- [ ] B · [Condensador de placas](es/electricidad/condensador-placas.md)
- [ ] B · [Gas de hulla](es/energia/gas-alumbrado.md)
- [ ] B · [Prensa hidráulica](es/energia/prensa-hidraulica.md)
- [ ] B · [Electrólisis del agua](es/electricidad/electrolisis-agua.md)
- [ ] B · [Arco eléctrico](es/electricidad/arco-electrico.md)
- [ ] B · [Fresadora](es/energia/fresadora.md)
- [ ] B · [Efecto magnético de la corriente](es/electricidad/electromagnetismo-oersted.md)
- [ ] B · [Piezas intercambiables](es/energia/piezas-intercambiables.md)

### Fase E60 · Primera Revolución Industrial 9/19 · Energía y electricidad

27 artículos pendientes.

- [ ] B · [Termoelectricidad](es/electricidad/termoelectricidad.md)
- [ ] B · [Ley de Ohm](es/electricidad/ley-ohm.md)
- [ ] B · [Turbina hidráulica](es/energia/turbina-hidraulica.md)
- [ ] B · [Hilo de cobre aislado con seda](es/electricidad/hilo-cobre-aislado.md)
- [ ] B · [Generador con conmutador](es/electricidad/magneto-pixii.md)
- [ ] B · [Pila Daniell](es/electricidad/pila-daniell.md)
- [ ] B · [Galvanoplastia](es/electricidad/galvanoplastia.md)
- [ ] B · [Línea Morse y su código](es/electricidad/codigo-morse.md)
- [ ] B · [Queroseno](es/energia/queroseno.md)
- [ ] B · [Telégrafo impresor](es/electricidad/telegrafo-impresor.md)
- [ ] B · [Tubo de descarga](es/electricidad/tubo-geissler.md)
- [ ] B · [Acumulador de plomo](es/electricidad/acumulador-plomo.md)
- [ ] B · [Bomba de Sprengel](es/electricidad/bomba-sprengel.md)
- [ ] B · [Cable transatlántico duradero](es/electricidad/cable-transatlantico.md)
- [ ] B · [Rodamiento de bolas](es/energia/rodamiento-bolas.md)

Entradas (C) pendientes: Pararrayos, Caja caliente solar, Máquina de dividir, Horno solar, Electróforo, Mandrinadora de cilindros, Engranaje de sol y planeta, Máquina de vapor de doble efecto, Paralelogramo de Watt, Ley de Coulomb, Electroscopio de panes de oro, Regulador centrífugo.

### Fase E61 · Primera Revolución Industrial 10/19 · Energía y electricidad · Electrónica, información y comunicación

65 artículos pendientes.

- [ ] B · [Prensa de cilindro a vapor](es/comunicacion/prensa-vapor.md)
- [ ] B · [Daguerrotipo](es/comunicacion/daguerrotipo.md)
- [ ] B · [Rotativa](es/comunicacion/rotativa.md)

Entradas (C) pendientes: Electricidad animal, Telégrafo óptico, Diagrama indicador, Pila de artesa, Telégrafo electroquímico, Caldera de Cornualles, Motor Stirling, Cepilladora, Electrodinámica de Ampère, Heliógrafo, Rotación electromagnética, Rueda de Barlow, Rueda de álabes curvos, Luz de calcio, Interruptor de cuchilla, Autoinducción, Colector de delgas, Telégrafo de Gauss y Weber, Condensador de superficie, Ley de Lenz, Motor eléctrico patentado, Repetidor telegráfico, Efecto fotovoltaico, Martillo pilón de vapor, Martillo pilón de vapor, Potenciómetro, Rosca normalizada, Rosca normalizada Whitworth, Puente de Wheatstone, Reóstato, Caldera Lancashire, Generador industrial, Tendido aéreo sobre postes, Leyes de Kirchhoff, Torno revólver, Imperdible, Máquina Corliss, Turbina Francis, Aislador de porcelana, Bobina de Ruhmkorff, Cable telegráfico submarino, Lámpara de queroseno, Molino de viento multipala, Bomba de vacío de mercurio, Bomba de calor, Teletrófono de Meucci, Calibres pasa y no pasa, Galvanómetro de espejo, Inyector de vapor, Inyector de vapor, Ciclo de Rankine, Motor de gas de Lenoir, Teletrófono, Cerradura de cilindro, Unidades eléctricas patrón, Fusible, Máquina universal de ensayos, Oleoducto, Pantelégrafo, Pila Leclanché, Caldera acuotubular, Teletipo bursátil.

### Fase E62 · Primera Revolución Industrial 11/19 · Electrónica, información y comunicación · Transporte, exploración y espacio

34 artículos pendientes.

- [ ] B · [Colodión húmedo](es/comunicacion/colodion.md)
- [ ] B · [Máquina de escribir](es/comunicacion/maquina-escribir.md)
- [ ] B · [Rayos catódicos](es/electronica/rayos-catodicos.md)
- [ ] A · [Locomotora de vapor](es/transporte/locomotora.md)
- [ ] A · [Giróscopo](es/espacio/giroscopo.md)
- [ ] B · [Sextante](es/transporte/sextante.md)
- [ ] B · [Raíl de hierro](es/transporte/rail-hierro.md)
- [ ] B · [Globo aerostático](es/transporte/globo.md)

Entradas (C) pendientes: Red Culper, Rueda de Jefferson, Litografía, Red de informadores de Fouché, Desciframiento de los jeroglíficos, Máquina de diferencias, Plumilla de acero, Braille, Juego de mesa de estado mayor, Heliografía, Policía política, Fotografía de Hércules Florence, Prensa barata, Agencia de noticias, Máquina analítica, Taquigrafía fonética, Calotipo, Primer programa publicado, Agencia de detectives, Cifrado Playfair, Fotografía aérea, Cañones cuáqueros, Fotografía en color por tres filtros, Pinchazo del telégrafo, Método de Kasiski, Tarjeta postal.

### Fase E63 · Primera Revolución Industrial 12/19 · Transporte, exploración y espacio

33 artículos pendientes.

- [ ] B · [Globo de hidrógeno](es/transporte/globo-hidrogeno.md)
- [ ] B · [Concepto de aeroplano de ala fija](es/transporte/aeroplano-cayley.md)
- [ ] B · [Barco de vapor comercial](es/transporte/barco-vapor.md)
- [ ] B · [Raíl de hierro laminado](es/transporte/rail-laminado.md)
- [ ] B · [Ferrocarril público de vapor](es/transporte/ferrocarril-publico.md)
- [ ] B · [Caldera multitubular](es/transporte/caldera-multitubular.md)
- [ ] B · [Locomotora Rocket](es/transporte/rocket.md)
- [ ] B · [Ferrocarril interurbano de viajeros](es/transporte/liverpool-manchester.md)
- [ ] B · [Hélice naval](es/transporte/helice.md)
- [ ] B · [Pila de combustible](es/espacio/pila-combustible.md)
- [ ] B · [Telégrafo ferroviario](es/transporte/telegrafo-ferroviario.md)
- [ ] B · [Transatlántico de hierro con hélice](es/transporte/casco-hierro.md)
- [ ] B · [Raíl de acero](es/transporte/rail-acero.md)

Entradas (C) pendientes: Cronómetro marino, Forro de cobre del casco, Almanaque Náutico, Longitud por distancias lunares, Carro de vapor de Cugnot, Bomba de achique de cadena, Submarino de combate, Mapa topográfico nacional, Bote salvavidas insumergible, Curvas de nivel, Paracaídas, Ballesta elíptica, Locomotora de cremallera, Locomotora de adherencia, Draisiana, Dirección de Ackermann, Firme de macadán, Globos de gas de alumbrado, Faro con lente de Fresnel, Diferencial.

### Fase E64 · Primera Revolución Industrial 13/19 · Transporte, exploración y espacio · Construcción · Ciencia y medida

43 artículos pendientes.

- [ ] B · [Escudo de excavación](es/construccion/tuneladora.md)
- [ ] A · [Análisis espectral](es/fisica/espectroscopia.md)
- [ ] B · [Escape de áncora libre](es/medicion/escape-ancora-suiza.md)
- [ ] B · [Calor latente](es/fisica/calor-latente.md)
- [ ] B · [Platino forjado con arsénico](es/medicion/platino-forjado.md)
- [ ] B · [Mecánica analítica](es/fisica/mecanica-analitica.md)
- [ ] B · [Realidad de la extinción](es/biologia/extincion.md)

Entradas (C) pendientes: Ómnibus de vapor, Tranvía de caballos, Travesía atlántica a vapor, Distribución de Stephenson, Clíper, Ancho de vía normalizado, Locomotora Crampton, Primer ferrocarril de la península ibérica, Planeador tripulado de Cayley, Dirigible con motor, Enclavamiento de señales y agujas, Código internacional de señales, Fotogrametría aérea, Great Eastern, Submarino Ictíneo, Ferrocarril metropolitano, Velocípedo de pedales, Coche cama, Coche restaurante, Canal de Suez, Ferrocarril transcontinental, Freno de aire comprimido, Sifón sanitario, Puente de hierro fundido, Draga de vapor, Resistencia de materiales, Filtración lenta de agua urbana, Teja mecánica, Vigas tubulares ensayadas, Canal de Castilla, Viga laminada en doble T, Edificio prefabricado de hierro y vidrio, Ascensor con freno de seguridad, Calefacción central por radiadores, Ensanche planificado, Estática gráfica.

### Fase E65 · Primera Revolución Industrial 14/19 · Ciencia y medida

18 artículos pendientes.

- [ ] B · [Radiación infrarroja](es/astronomia/radiacion-infrarroja.md)
- [ ] B · [Interferencia de la luz](es/fisica/doble-rendija.md)
- [ ] B · [Polarización por reflexión](es/fisica/polarizacion.md)
- [ ] B · [Líneas espectrales del Sol](es/fisica/lineas-fraunhofer.md)
- [ ] B · [Definición rigurosa de límite](es/matematicas/limite-riguroso.md)
- [ ] B · [Series de Fourier](es/matematicas/series-fourier.md)
- [ ] B · [Ciclo de Carnot](es/fisica/ciclo-carnot.md)
- [ ] B · [Análisis complejo](es/matematicas/analisis-complejo.md)
- [ ] B · [Teoría de grupos](es/matematicas/teoria-grupos.md)
- [ ] B · [Enzimas](es/biologia/enzimas.md)
- [ ] B · [Ecuaciones de Navier-Stokes](es/fisica/navier-stokes.md)
- [ ] B · [Fotografía astronómica](es/astronomia/astrofotografia.md)
- [ ] B · [Segundo principio y entropía](es/fisica/segunda-ley.md)
- [ ] B · [Geometría de Riemann](es/matematicas/geometria-riemann.md)
- [ ] B · [Álgebra de Boole](es/matematicas/algebra-boole.md)
- [ ] B · [Hombre de Neandertal](es/biologia/neandertal.md)
- [ ] B · [Espejos de vidrio plateado](es/astronomia/espejo-plateado.md)
- [ ] B · [Teoría cinética de los gases](es/fisica/teoria-cinetica.md)

### Fase E66 · Primera Revolución Industrial 15/19 · Ciencia y medida

71 artículos pendientes.

- [ ] B · [Espectro electromagnético](es/fisica/espectro-electromagnetico.md)

Entradas (C) pendientes: Regla de Cramer, Fórmula de Euler de los poliedros, Nomenclatura binomial, Ley de Lambert, Teorema de Bayes, Catálogo de Messier, Fotosíntesis, Urano, Calorímetro de hielo, Pirómetro, Teoría del calórico, Figuras de Chladni, Tiempo profundo, Gran reflector de Herschel, Densidad de la Tierra, Ensayo sobre la población, Geometría descriptiva, Sistema métrico decimal, Teorema fundamental del álgebra, Anatomía comparada, Ceres, Disquisitiones Arithmeticae, Radiación ultravioleta, Tourbillon, Clasificación de las nubes, Ley de los gases de Charles y Gay-Lussac, Teoría tricromática del color, Escala de Beaufort, Mínimos cuadrados, Geografía de las plantas, Goniómetro de reflexión, Teorema central del límite, Mapa geológico nacional, Ángulo de Brewster, Caleidoscopio, Teoría ondulatoria de Fresnel, Éter luminífero, Sirena, Cronógrafo, Red de difracción, Lente de Fresnel, Irresolubilidad de la quíntica, Primeros dinosaurios descritos, Termopar, Velocidad del sonido en el agua, Geometría intrínseca de superficies, Prisma de Nicol, Geometría no euclídea, Uniformismo, Núcleo celular, Geometría absoluta de Bolyai, Leyes de la electrólisis, Microscopio petrográfico, Fuerza de Coriolis, Viaje del Beagle, Edad de hielo, Estereoscopio, Paralaje estelar, Hora unificada ferroviaria, Objetivo de retrato calculado, Polarímetro, Reloj eléctrico, Calentamiento por corriente, Eras geológicas, Efecto Doppler, Magnetostricción, Cuaterniones, Equivalente mecánico del calor, Ley acústica de Ohm, Barómetro aneroide.

### Fase E67 · Primera Revolución Industrial 16/19 · Ciencia y medida · Medicina

37 artículos pendientes.

- [ ] A · [Microscopio acromático](es/medicina/microscopio-acromatico.md)
- [ ] B · [Vacuna antivariólica](es/medicina/vacuna-viruela.md)
- [ ] B · [Teoría celular](es/medicina/teoria-celular.md)
- [ ] B · [Anestesia con éter](es/medicina/anestesia.md)
- [ ] B · [Epidemiología cartográfica](es/medicina/epidemiologia.md)
- [ ] B · [Selección natural](es/medicina/evolucion.md)
- [ ] B · [Enfermería profesional](es/medicina/enfermeria-moderna.md)
- [ ] B · [Teoría germinal](es/medicina/teoria-germinal.md)
- [ ] B · [Leyes de la herencia](es/medicina/leyes-mendel.md)
- [ ] B · [Cirugía antiséptica](es/medicina/antisepsia.md)

Entradas (C) pendientes: Números trascendentes, Efecto Faraday, Estructura espiral de las nebulosas, Neptuno, Conservación de la energía, Actividad óptica de las disoluciones, Escala absoluta de temperatura, Manómetro de Bourdon, Velocidad de la luz en tierra, Mapa del tiempo telegráfico, Péndulo de Foucault, Integral de Riemann, Planímetro, Toda célula procede de otra célula, Álgebra de matrices, Absorción infrarroja de los gases, Espectroscopio de prisma, Hipótesis de Riemann, Línea de Wallace, Archaeopteryx, Formulación épsilon-delta, Pronóstico meteorológico público, Clasificación espectral de las estrellas, Sensaciones del tono, Ecología, Nucleína (ADN), Refractómetro.

### Fase E68 · Primera Revolución Industrial 17/19 · Medicina · Guerra y defensa

53 artículos pendientes.

- [ ] B · [Cuerpo de ejército](es/doctrinas/cuerpo-ejercito.md)
- [ ] B · [Cebo fulminante](es/militar/fulminante.md)
- [ ] B · [Estado mayor general](es/doctrinas/estado-mayor-general.md)
- [ ] B · [Cartucho metálico](es/militar/cartucho-metalico.md)
- [ ] B · [Cañón de acero fundido](es/militar/canon-acero.md)
- [ ] B · [Buque acorazado](es/militar/acorazado.md)

Entradas (C) pendientes: Higiene militar, Anatomía patológica, Percusión del tórax, Dientes de porcelana, Digestión química, La respiración es una combustión, Lentes bifocales, Digital, Ambulancias volantes, Zumo de limón en la Armada, Frenología, Homeopatía, Efecto anestésico del óxido nitroso, Tejidos, Expedición de la Vacuna, Morfina, Herencia de los caracteres adquiridos, Triaje, Estetoscopio, Quinina aislada, Corrección del astigmatismo, Amalgama dental, Reforma sanitaria, Éter de Crawford Long, Óxido nitroso en odontología, Anestesia con cloroformo, Antisepsia de manos, Corrientes nerviosas, Ley de salud pública, Velocidad del impulso nervioso, Oftalmoscopio, Recuento de células sanguíneas, Jeringa hipodérmica, Anestesia en campaña, Laringoscopio, Función glucogénica del hígado, Hospital de pabellones, Selección natural según Wallace, Tren hospital, Área del lenguaje, Sistema de evacuación escalonada, Cruz Roja, Alcantarillado moderno, Medicina experimental, Termómetro clínico, Curvas de temperatura, Primeros auxilios.

### Fase E69 · Primera Revolución Industrial 18/19 · Guerra y defensa · Sociedad, cultura y música

59 artículos pendientes.

- [ ] B · [Torpedo autopropulsado](es/militar/torpedo.md)
- [ ] B · [La riqueza de las naciones](es/sociedad/riqueza-naciones.md)
- [ ] B · [Constitución escrita](es/politica/constitucion-escrita.md)
- [ ] B · [Censo moderno y estadística oficial](es/politica/estadistica-oficial.md)
- [ ] B · [Sufragio universal masculino](es/politica/sufragio-masculino.md)

Entradas (C) pendientes: Bloqueo cercano, Infantería ligera y orden abierto, Academia de artillería, Sistema Gribeauval, Ensayo general de táctica, Carronada, Romper la línea, Granada de metralla, Columna de ataque y tiradores, Observación desde globo cautivo, División de armas combinadas, Vivir sobre el terreno, Campaña de los Alpes de Suvórov, Cohete Congreve, Guerra de guerrillas, Columnas móviles, Raciones en conserva, Legión Extranjera, De la guerra, Fusil de retrocarga de aguja, Revólver, Compendio del arte de la guerra, Razzia y ocupación de Argelia, Bala Minié, Motor de aire comprimido, Cañonero de vapor, Cañón rayado de retrocarga, Movilización por ferrocarril, Fusil de repetición, Cuerpo de globos, Ametralladora Gatling, Monitor, Pólvoras nitradas de caza, Táctica de fuego de retaguardia, Encyclopédie, Montepío, Plan de caminos reales, Escuela obligatoria, Cuentas públicas, Declaración de los derechos del hombre, Informe sobre las manufacturas, Leva en masa, Sociedades de socorros mutuos, Escuela de ingenieros, Impuesto sobre la renta, Prefecturas, Bolsa de Londres, Landwehr, Servicio militar obligatorio, Congreso de Viena, Metrónomo, Ventaja comparativa, Patrón oro, Piano con bastidor de hierro.

### Fase E70 · Primera Revolución Industrial 19/19 · Sociedad, cultura y música

17 artículos pendientes.


Entradas (C) pendientes: Policía metropolitana, Abolición de la esclavitud, Unión aduanera, Sello postal, Oficina de prensa del gobierno, Sistema nacional de economía política, Ley de ferrocarriles, Cooperativa de consumo, Guardia Civil, Saxofón, Grandes almacenes, Función pública por mérito, Voto secreto, Fonoautógrafo, Tratado de libre comercio, Teléfono de Reis, Convención de Ginebra.

## Bloque 9 · Segunda Revolución Industrial

### Fase E71 · Segunda Revolución Industrial 1/27 · Piedra, fuego y subsistencia · Materiales, metales y química

22 artículos pendientes.

- [ ] B · [Máquina frigorífica de amoníaco](es/subsistencia/frigorifico-amoniaco.md)
- [ ] A · [Proceso Hall-Héroult](es/metalurgia/hall-heroult.md)
- [ ] A · [Aceros aleados para alta presión](es/quimica/acero-aleado.md)
- [ ] A · [Teoría macromolecular](es/materiales/macromoleculas.md)
- [ ] A · [Acero de alta resistencia](es/industria/acero-de-alta-resistencia.md)
- [ ] A · [Superaleaciones de níquel](es/materiales/superaleaciones.md)
- [ ] B · [Gas de agua](es/quimica/gas-agua.md)

Entradas (C) pendientes: Silo de forraje, Conservantes químicos, Barco frigorífico, Desnatadora centrífuga, Sacarina, Caldo bordelés, Tractor de gasolina, Ordeñadora mecánica, Liofilización, Umami y glutamato, Congelación rápida, Maíz híbrido comercial, Café soluble, Olla a presión doméstica, DDT como insecticida.

### Fase E72 · Segunda Revolución Industrial 2/27 · Materiales, metales y química

18 artículos pendientes.

- [ ] B · [Hilo de cobre estirado en duro](es/metalurgia/cobre-estirado-duro.md)
- [ ] B · [Vidrios ópticos de composición diseñada](es/materiales/vidrio-schott.md)
- [ ] B · [Flúor (F)](es/quimica/elemento-fluor.md)
- [ ] B · [Vidrio de borosilicato](es/materiales/vidrio-borosilicato.md)
- [ ] B · [Viscosa](es/materiales/viscosa.md)
- [ ] B · [Neón (Ne)](es/quimica/elemento-neon-kripton-xenon.md)
- [ ] B · [Acero al carbono](es/industria/acero-al-carbono.md)
- [ ] B · [Horno de arco eléctrico](es/metalurgia/horno-arco.md)
- [ ] B · [Cromatografía](es/quimica/cromatografia.md)
- [ ] B · [Filamento de tungsteno sinterizado](es/metalurgia/pulvimetalurgia-tungsteno.md)
- [ ] B · [Química de síntesis](es/industria/quimica-de-sintesis.md)
- [ ] B · [Baquelita](es/materiales/baquelita.md)
- [ ] B · [Acero inoxidable](es/metalurgia/acero-inoxidable.md)
- [ ] B · [Isótopos](es/quimica/isotopos.md)
- [ ] B · [Planta de amoníaco de Oppau](es/quimica/haber-bosch-industrial.md)
- [ ] B · [Trazadores radiactivos](es/quimica/trazadores.md)
- [ ] B · [Enlace covalente](es/quimica/enlace-covalente.md)
- [ ] B · [Acero aleado](es/industria/acero-aleado-2.md)

### Fase E73 · Segunda Revolución Industrial 3/27 · Materiales, metales y química

30 artículos pendientes.

- [ ] B · [Hafnio (Hf)](es/quimica/elemento-hafnio.md)
- [ ] B · [PVC plastificado](es/quimica/pvc.md)
- [ ] B · [Alúmina sinterizada](es/materiales/ceramica-tecnica-alumina.md)
- [ ] B · [Deuterio](es/quimica/deuterio.md)
- [ ] B · [Polietileno](es/materiales/polietileno.md)
- [ ] B · [Nailon](es/materiales/nailon.md)
- [ ] B · [Uranio-235](es/quimica/uranio-235.md)
- [ ] B · [Polímeros](es/industria/polimeros.md)
- [ ] B · [Teflón (PTFE)](es/materiales/teflon.md)
- [ ] B · [Plutonio (Pu)](es/quimica/elemento-plutonio.md)
- [ ] B · [Producción de guerra](es/industria/produccion-de-guerra.md)
- [ ] B · [Plutonio-239](es/quimica/plutonio-239.md)
- [ ] B · [Americio (Am)](es/quimica/elemento-americio-curio.md)
- [ ] B · [Cromatografía de intercambio iónico](es/quimica/cromatografia-ionica.md)

Entradas (C) pendientes: Celuloide, Laminado de alambrón de cobre, Tabla periódica de Meyer, Bronce fosforoso, Perforadora neumática, Horno túnel continuo, Carbono tetraédrico, Refinado electrolítico del oro, Galio (Ga), Termodinámica química, Reacción de Friedel-Crafts, Iterbio (Yb), Proceso básico Thomas, Escandio (Sc), Extractor Soxhlet, Holmio (Ho).

### Fase E74 · Segunda Revolución Industrial 4/27 · Materiales, metales y química

75 artículos pendientes.


Entradas (C) pendientes: Proceso kraft, Samario (Sm), Tulio (Tm), Conversión del cobre, Gadolinio (Gd), Recuperación de lodos anódicos, Acero al manganeso, Disociación electrolítica, Pólvora sin humo, Seda artificial, Horno rotatorio de cemento, Neodimio (Nd), Praseodimio (Pr), Sanitarios de loza vitrificada, Disprosio (Dy), Germanio (Ge), Magnesio electrolítico, Cianuración del oro, Cristales líquidos, Proceso Bayer, Acero al níquel, Barnices aislantes de goma laca, Martensita, Proceso Mond del níquel, Carburo de silicio, Estructura de los azúcares, Carburo de calcio, Electrólisis cloro-álcali, Estructura monolítica de hormigón armado, Vaso Dewar, Aluminotermia, Hilos de vidrio, Gases nobles, Telar automático, Grafito sintético, Diagrama hierro-carbono, Índigo sintético, Hexógeno, Kriptón (Kr), Proceso de la cianamida, Radio (Ra), Xenón (Xe), Ácido sulfúrico por contacto, Actinio (Ac), Acero rápido, Bloque de hormigón, Ensayo de dureza, Fibrocemento de amianto, Hilo esmaltado para bobinas, Horno de inducción, Periodo de semidesintegración, Radón (Rn), Reactivos de Grignard, Europio (Eu), Enlace peptídico, Hidrogenación de grasas, Proceso Ostwald, Fijación de nitrógeno por arco, Máquina automática de botellas, Teoría de la desintegración radiactiva, Flotación por espuma, Gran minería a cielo abierto, Madera laminada encolada, Datación uranio-plomo, Lutecio (Lu), Celofán, Producción en cadena, Escala de pH, Síntesis del amoníaco, Tungsteno dúctil, Acero inoxidable austenítico, Minería mecanizada, Cremallera, Cristalografía de rayos X, Isótopos estables del neón.

### Fase E75 · Segunda Revolución Industrial 5/27 · Materiales, metales y química

68 artículos pendientes.


Entradas (C) pendientes: Ley de Moseley, Nitrato amónico, Vidrio estirado, Vidrio de laboratorio y cocina, Blanco de titanio, Camión hormigonera, Protactinio (Pa), Relación agua-cemento, Pulvimetalurgia industrial, Acetato de celulosa, Urea industrial, Carburo cementado, Litio metálico industrial, Metanol sintético, Cromado, Hormigón celular curado en autoclave, Renio (Re), Síntesis de Fischer-Tropsch, Cobre-berilio, Peso molecular por sedimentación, Reacción de Diels-Alder, Vidrio templado y laminado, Caucho sintético, Clorofluorocarbonos, Control mecánico, Ferritas, Aerogel, Naturaleza cuántica del enlace, Poliestireno industrial, Óxido de etileno, Aditivos plastificantes, Cobre libre de oxígeno, Detergentes sintéticos, Tablero aglomerado, Agua pesada, Lana de vidrio, Mecanismos de reacción, Polimetacrilato, Chapa de grano orientado, Teoría de dislocaciones, Tritio, Radioisótopos en medicina, Biodiésel, Electroforesis, Poliuretano, Tecnecio (Tc), Cobalto-60, Ensayo de templabilidad, Tecnecio-99m, Yodo-131, Francio (Fr), Helio-3, Astato (At), Carbono-14, Neptunio (Np), Proceso Kroll del titanio, Siliconas, Espectrofotómetro ultravioleta, Fibra acrílica, Poliéster PET, Tela no tejida, Uranio metálico puro, Aluminio-zinc de alta resistencia, Cromatografía en papel, Curio (Cm), Difusión gaseosa, Espectroscopia infrarroja, Síntesis total de productos naturales.

### Fase E76 · Segunda Revolución Industrial 6/27 · Energía y electricidad

7 artículos pendientes.

- [ ] A · [Dinamo de anillo](es/electricidad/dinamo-gramme.md)
- [ ] A · [Turbina de vapor de reacción](es/energia/turbina-vapor.md)
- [ ] A · [Motor ligero de gasolina](es/energia/motor-rapido.md)
- [ ] A · [Telegrafía sin hilos](es/electricidad/radiotelegrafia.md)
- [ ] A · [Motor diésel](es/energia/motor-diesel.md)
- [ ] A · [Radiotelefonía](es/electricidad/radio-voz.md)
- [ ] A · [Radiodifusión regular](es/electricidad/radiodifusion.md)

### Fase E77 · Segunda Revolución Industrial 7/27 · Energía y electricidad

13 artículos pendientes.

- [ ] A · [Radar](es/electricidad/radar.md)
- [ ] A · [Turborreactor](es/energia/turborreactor.md)
- [ ] A · [Reacción en cadena controlada](es/nuclear/reactor-cp1.md)
- [ ] B · [Motor de cuatro tiempos](es/energia/ciclo-otto.md)
- [ ] B · [Teléfono](es/electricidad/telefono.md)
- [ ] B · [Micrófono de carbón](es/electricidad/microfono-carbon.md)
- [ ] B · [Central telefónica](es/electricidad/central-telefonica.md)
- [ ] B · [Filamento de carbón](es/electricidad/filamento-carbon.md)
- [ ] B · [Lámpara incandescente práctica](es/electricidad/bombilla.md)
- [ ] B · [Central eléctrica urbana](es/electricidad/central-electrica.md)
- [ ] B · [Central hidroeléctrica](es/energia/central-hidroelectrica.md)
- [ ] B · [Célula solar de selenio](es/energia/celula-selenio.md)
- [ ] B · [Transformador de núcleo cerrado](es/electricidad/transformador.md)

### Fase E78 · Segunda Revolución Industrial 8/27 · Energía y electricidad

21 artículos pendientes.

- [ ] B · [Alternador polifásico](es/electricidad/alternador-polifasico.md)
- [ ] B · [Ondas electromagnéticas](es/electricidad/ondas-hertz.md)
- [ ] B · [Motor de inducción polifásico](es/electricidad/motor-induccion.md)
- [ ] B · [Transmisión trifásica a distancia](es/electricidad/transmision-alterna.md)
- [ ] B · [Perforación rotatoria](es/energia/perforacion-rotatoria.md)
- [ ] B · [Turbina de gas](es/energia/turbina-gas.md)
- [ ] B · [Turbocompresor](es/energia/turbocompresor.md)
- [ ] B · [Craqueo térmico](es/energia/craqueo-termico.md)
- [ ] B · [Receptor superheterodino](es/electricidad/superheterodino.md)
- [ ] B · [Radio de válvulas](es/electricidad/radio-de-valvulas.md)
- [ ] B · [Televisión electrónica](es/electricidad/television-electronica.md)
- [ ] B · [Cable coaxial](es/electricidad/cable-coaxial.md)
- [ ] B · [Circuito impreso](es/electricidad/circuito-impreso.md)
- [ ] B · [Craqueo catalítico](es/energia/craqueo-catalitico.md)
- [ ] B · [Radio de campaña](es/electricidad/radio-de-campana.md)
- [ ] B · [Magnetrón de cavidades](es/electricidad/magnetron.md)
- [ ] B · [Separación química del plutonio](es/nuclear/reprocesamiento.md)

Entradas (C) pendientes: Telegrafía múltiplex, Fotoconductividad del selenio, Reversibilidad de la dinamo, Torno automático.

### Fase E79 · Segunda Revolución Industrial 9/27 · Energía y electricidad

75 artículos pendientes.


Entradas (C) pendientes: Código Baudot, Telégrafo cuádruplex, Condensador de papel parafinado, Ecuaciones del telegrafista, Lámpara de arco (bujía de Yáblochkov), Lámpara de arco comercial, Receptor telefónico de diafragma, Rectificadora universal, Teléfono de Elisha Gray, Fonógrafo, Lámpara de Swan, Motor solar, Relé telefónico, Cuadro de clavijas múltiple, Interruptor automático, Motor de dos tiempos, Turbina Pelton, Cable aislado con caucho vulcanizado, Casquillo de rosca, Fotófono, Congreso internacional de electricidad, Máquina de triple expansión, Soldadura por arco, Cogeneración, Galvanómetro de bobina móvil, Generador secundario, Plancha eléctrica, Ventilador eléctrico, Máquina de influencia, Turbina de acción, Disco de Nipkow, Interruptor de resorte, Núcleo de chapas laminadas, Resistencia de composición de carbón, Teoría de la línea de transmisión, Lavavajillas, Pila seca, Aerogenerador, Antena dipolo, Magneto de encendido, Contador eléctrico de inducción, Corriente alterna frente a continua, Motor síncrono, Voltímetro y amperímetro portátiles, Motor de jaula de ardilla, Transformador trifásico, Cable de papel impregnado y plomo, Cohesor, Ley de la histéresis, Motor universal, Bobina de Tesla, Calentador solar de agua, Central telefónica automática, Frecuencia normalizada, Gasoducto de larga distancia, Telefonía de larga distancia, Transformador en baño de aceite, Carburador de pulverización, Cálculo de alterna con números complejos, Cálculo operacional, Pila patrón, Gran central de corriente alterna, Receptor de Popov, Condensador electrolítico, Disco de marcar, Transmisor de chispa, Turbina de escalones de velocidad, Osciloscopio de rayos catódicos, Talladora de engranajes por generación, Sintonía resonante, Batería de níquel-cadmio, Bobina de carga, Bobinas de carga, Aspiradora, Motor radial.

### Fase E80 · Segunda Revolución Industrial 10/27 · Energía y electricidad

75 artículos pendientes.


Entradas (C) pendientes: Radio transatlántica, Turboalternador, Bujía con magneto de alta tensión, Detector magnético, Rectificador de vapor de mercurio, Chapa de acero al silicio, Soplete oxiacetilénico, Transmisor de arco, Enchufe y clavija, Energía geotérmica, Equivalencia entre masa y energía, Nicrom, Alternador de alta frecuencia, Receptor de galena, Señal de socorro SOS, Central de bombeo, Línea de aisladores en cadena, Lavadora eléctrica, Condensador de mica, Lámpara de tungsteno, Tostadora eléctrica, Trépano de conos, Lámpara de neón, Gases licuados del petróleo, Hilo Dumet, Central solar de bombeo, Frigorífico doméstico, Lámpara con gas inerte, Turbina Kaplan, Filtro de ondas, Línea transcontinental con repetidores, Interruptor basculante, Carbón pulverizado, Multiplexación por frecuencia, Torre de refrigeración hiperbólica, Motor paso a paso, Defecto de masa, Prospección sísmica, Soldador eléctrico, Multímetro, Onda corta intercontinental, Trazadores radiactivos en biología, Clavija banana, Contactor, Ionosfera, Teletipo, Código de colores, Televisión electromecánica, Antena Yagi-Uda, Condensador cerámico, Gasificador Winkler, Red eléctrica nacional, Tetrodo y pentodo, Índice de octano, Teorema de muestreo, Generador de Van de Graaff, Termistor, Iconoscopio, Acelerador Cockcroft-Walton, Cable aislado con PVC, Criterio de estabilidad, Frecuencia modulada, Idea de la reacción en cadena, Red télex, Fusión de deuterio, Neutrones lentos, Gran presa hidroeléctrica, Guía de ondas, Modelo de la gota líquida, Relé de láminas, Servicio regular de televisión, Klistrón, Modulación por impulsos codificados, Turborreactor de Von Ohain, Lámpara fluorescente.

### Fase E81 · Segunda Revolución Industrial 11/27 · Energía y electricidad · Electrónica, información y comunicación

26 artículos pendientes.

- [ ] A · [Tabuladora de tarjetas perforadas](es/electronica/tabuladora.md)
- [ ] A · [Tubo de rayos catódicos](es/electronica/tubo-rayos-catodicos.md)
- [ ] A · [Triodo](es/electronica/triodo.md)
- [ ] B · [Placa seca de gelatina](es/comunicacion/placa-seca.md)
- [ ] B · [Rectificación en cristales](es/electronica/rectificador-cristal.md)
- [ ] B · [Película en rollo](es/comunicacion/pelicula-rollo.md)
- [ ] B · [Prensa de masas](es/comunicacion/prensa-de-masas.md)
- [ ] B · [Circuito regenerativo y oscilador](es/electronica/regeneracion.md)
- [ ] B · [Óptica de precisión](es/electronica/optica-de-precision.md)

Entradas (C) pendientes: Interpretación de la fisión, Neutrones liberados en la fisión, Grafito de pureza nuclear, Masa crítica, Plutonio-238, Licuefacción de gas natural, Barras de control, Calutrón, Craqueo en lecho fluidizado, Reactor de grafito refrigerado por aire, Tubo de ondas progresivas, Americio-241, Enriquecimiento de uranio, Lentes explosivas de implosión, Postcombustión, Reactor de agua pesada, Reactores de producción de plutonio.

### Fase E82 · Segunda Revolución Industrial 12/27 · Electrónica, información y comunicación

46 artículos pendientes.

- [ ] B · [Crecimiento de monocristales](es/electronica/czochralski.md)
- [ ] B · [Calculadora mecánica](es/electronica/calculadora-mecanica.md)
- [ ] B · [Cinta magnética](es/comunicacion/cinta-magnetica.md)
- [ ] B · [Giróscopo de precisión](es/electronica/giroscopo-de-precision.md)
- [ ] B · [Teoría de bandas de los semiconductores](es/electronica/teoria-bandas.md)
- [ ] B · [Máquina de Turing](es/electronica/maquina-turing.md)
- [ ] B · [Álgebra de circuitos de conmutación](es/electronica/logica-conmutacion.md)
- [ ] B · [Radar de vigilancia](es/electronica/radar-de-vigilancia.md)
- [ ] B · [Visión nocturna pasiva](es/electronica/vision-nocturna-pasiva.md)

Entradas (C) pendientes: Obturador rápido, Oficina de inteligencia militar, Cronofotografía, Zoopraxiscopio, Códigos telegráficos comerciales, Fotograbado en semitono, Ojrana, Emisión termoiónica, La criptografía militar, Linotipia, Pluma estilográfica, Flash de magnesio, Cámara Kodak, Ley de secretos oficiales, Kinetoscopio, Cinematógrafo, Cifrado manual de libreta, Informadores locales, Juramento de reserva, Descifrado manual de claves, Lectura sistemática de prensa, Diodo de vacío, Documentación de viaje de cobertura, Telémetro óptico, Escucha telegráfica, Autocromo, Cámara de paloma, Oficina de estudios, Rumor dirigido, Cámara de reconocimiento, Servicio de vigilancia interior, Agentes de enlace, Interceptación de radio, Análisis de claves de campaña, Emisión estimulada, Engaño operativo, Identidad tapadera de guerra.

### Fase E83 · Segunda Revolución Industrial 13/27 · Electrónica, información y comunicación · Transporte, exploración y espacio

43 artículos pendientes.

- [ ] A · [Casco de acero](es/transporte/casco-acero.md)
- [ ] A · [Automóvil de gasolina](es/transporte/automovil.md)
- [ ] A · [Avión con motor controlado](es/transporte/avion.md)

Entradas (C) pendientes: Clasificación de documentos, Fotografía aérea sistemática, Interceptación de radio de campaña, Sección de análisis de estado mayor, Cámara de 35 mm, Cine sonoro, Rectificador de óxido de cobre, Visor de puntería, Tambor magnético, Technicolor de tres tiras, Rectificador de selenio, Película de color multicapa, Radiogoniometría, Cálculo lambda, Barrera Schottky, Bolígrafo, Xerografía, Escucha de radiodifusión exterior, Red clandestina de guerra, Conmutación de circuitos, Contravigilancia de guerra, Estación de escucha permanente, Unión p-n, Computador Z3, Diodo de punta de contacto para microondas, Dopado controlado, Fusión de fuentes en tiempo de guerra, Radar táctico desplegable, Aparato de control interno, Compartimentación por niveles, Germanio de alta pureza, Interferencia de barrido, Identidad de larga duración, Neurona artificial, Plan de engaño estratégico, Centro de operaciones, Cifrado de red de campaña, Colossus, Cámara de gran altitud, Teoría de juegos.

### Fase E84 · Segunda Revolución Industrial 14/27 · Transporte, exploración y espacio

19 artículos pendientes.

- [ ] A · [Avión enteramente metálico](es/transporte/avion-metalico.md)
- [ ] A · [Misil balístico V-2](es/espacio/v2.md)
- [ ] B · [Túnel de viento](es/transporte/tunel-viento.md)
- [ ] B · [Ferrocarril eléctrico](es/transporte/ferrocarril-electrico.md)
- [ ] B · [Bicicleta de seguridad](es/transporte/bicicleta.md)
- [ ] B · [Ecuación del cohete](es/espacio/ecuacion-cohete.md)
- [ ] B · [Duraluminio](es/transporte/duraluminio.md)
- [ ] B · [Cadena de montaje móvil](es/transporte/cadena-montaje.md)
- [ ] B · [Sobrealimentador de motor de aviación](es/transporte/sobrealimentador.md)
- [ ] B · [Carrocería autoportante](es/transporte/carroceria-autoportante.md)
- [ ] B · [Cohete de combustible líquido](es/espacio/motor-cohete-liquido.md)
- [ ] B · [Cohete de sondeo](es/espacio/cohete-de-sondeo.md)
- [ ] B · [Helicóptero práctico](es/transporte/helicoptero.md)
- [ ] B · [Cohetes de combustible sólido compuesto](es/espacio/jato.md)

Entradas (C) pendientes: Carro de Marcus, Pavimento asfáltico, Biciclo de rueda alta, Ferrocarril de cremallera de montaña, Túnel del Mont Cenis.

### Fase E85 · Segunda Revolución Industrial 15/27 · Transporte, exploración y espacio

75 artículos pendientes.


Entradas (C) pendientes: Circuito de vía, Automóviles de vapor de Bollée, Enganche automático, Locomotora compound, Vagón frigorífico, Funicular, Cadena de rodillos, Proyecto de nave a reacción, Tranvía eléctrico, Automóvil eléctrico, Locomotora articulada Mallet, Meridiano de Greenwich y husos horarios, Perfil alar curvado, Motocicleta, Buque petrolero, Neumático, Submarino eléctrico, Embrague de cono, Metro eléctrico de tubo profundo, Neumático desmontable, Planeador controlado, Cometa celular, Caja de cambios de engranajes desplazables, Volante de dirección, Aeródromo de Langley, Camión, Buque de turbinas, Piñón libre, Recalentador de vapor, Rompehielos polar, Transmisión por eje cardán, Control por torsión del ala, Radio a bordo, Tracción eléctrica en alterna, Dirigible rígido, Radiador de panal, Monorraíl suspendido de Wuppertal, Freno de tambor, Hélice aérea eficiente, Limpiaparabrisas, Tracción a las cuatro ruedas, Alerón, Transiberiano, Cambio de desviador, Hidroala, Primer vuelo público en Europa, Monoplano de tractor, Ford T, Girocompás, Motor rotativo Gnome, Llegada al Polo Norte, Travesía aérea del canal de la Mancha, Hidroavión, Llegada al Polo Sur, Fuselaje monocasco, Locomotora diésel, Motonave oceánica, Motor de arranque eléctrico, Oscilador submarino, Sistema eléctrico del automóvil, Ecosonda, Canal de Panamá, Piloto automático, Semáforo eléctrico, Tobera de Laval en cohetes, Líneas aéreas regulares, Travesía atlántica sin escalas, Flaps y ranuras, Frenos hidráulicos, Gasolina con plomo, Suspensión independiente, Autogiro, El cohete hacia el espacio interplanetario, Autopista, Locomotora diésel-eléctrica.

### Fase E86 · Segunda Revolución Industrial 16/27 · Transporte, exploración y espacio · Construcción · Ciencia y medida

53 artículos pendientes.

- [ ] B · [Hormigón pretensado](es/construccion/hormigon-pretensado.md)
- [ ] A · [Licuefacción industrial del aire](es/fisica/licuefaccion-aire.md)

Entradas (C) pendientes: Bomba de inyección, Túnel de carretera ventilado, Cambio sincronizado, Bulbo de proa, Cohete de varias etapas, Radiofaros de navegación, Vuelo sin visibilidad, Control del tráfico aéreo, Cohete guiado por giróscopos, Hélice de paso variable, Aletas estabilizadoras, Refrigeración regenerativa, Tren de aterrizaje retráctil, Tren diésel aerodinámico, Tracción delantera en serie, Douglas DC-3, Gasolina de 100 octanos, Parquímetro, Caza monoplano de altas prestaciones, Turismo diésel, Gran puente colgante, Radar naval, Aterrizaje por instrumentos, Cabina presurizada, Récord de velocidad a vapor, Volkswagen, Cambio automático, Primer vuelo a reacción, Turbobomba, Compresor axial, Batería de plata-zinc, Todoterreno ligero, Navegación hiperbólica, Tren articulado ligero, Escafandra autónoma, Bombardero presurizado, Caza a reacción operativo, Ascensor eléctrico, Estructuras de catenaria, Puente colgante de cables de acero, Edificio de estructura metálica, Torre Eiffel, Gran puente en ménsula de acero, Escalera mecánica, Aire acondicionado, Cloración del agua potable, Depuración por fangos activados, Muro cortina, Bauhaus, Cáscaras de hormigón, Vivienda social.

### Fase E87 · Segunda Revolución Industrial 17/27 · Ciencia y medida

16 artículos pendientes.

- [ ] A · [Ciclotrón](es/fisica/ciclotron.md)
- [ ] B · [Teoría de la imagen microscópica](es/fisica/condicion-seno-abbe.md)
- [ ] B · [Teoría de conjuntos](es/matematicas/teoria-conjuntos.md)
- [ ] B · [Lógica de predicados](es/matematicas/logica-predicados.md)
- [ ] B · [Sismógrafo moderno](es/tierra/sismografo.md)
- [ ] B · [Doctrina de la neurona](es/biologia/neurona.md)
- [ ] B · [Rayos X](es/fisica/rayos-x.md)
- [ ] B · [Radiactividad](es/fisica/radiactividad.md)
- [ ] B · [Electrón](es/fisica/electron.md)
- [ ] B · [Polonio (Po)](es/fisica/polonio-radio.md)
- [ ] B · [Radiaciones alfa y beta](es/medicion/rayos-alfa-beta.md)
- [ ] B · [Cuantización de la energía](es/fisica/cuanto-planck.md)
- [ ] B · [Cuanto de luz](es/fisica/efecto-fotoelectrico.md)
- [ ] B · [Relatividad especial](es/fisica/relatividad-especial.md)
- [ ] B · [Contador Geiger](es/medicion/contador-geiger.md)
- [ ] B · [Superconductividad](es/fisica/superconductividad.md)

### Fase E88 · Segunda Revolución Industrial 18/27 · Ciencia y medida

30 artículos pendientes.

- [ ] B · [Difracción de rayos X](es/fisica/difraccion-rayos-x.md)
- [ ] B · [Átomo de Bohr](es/fisica/atomo-bohr.md)
- [ ] B · [Relatividad general](es/fisica/relatividad-general.md)
- [ ] B · [Espectrógrafo de masas](es/medicion/espectrometro-masas.md)
- [ ] B · [Mecánica ondulatoria](es/fisica/ecuacion-schrodinger.md)
- [ ] B · [Ecuación de Dirac](es/fisica/ecuacion-dirac.md)
- [ ] B · [Expansión del universo](es/fisica/expansion-universo.md)
- [ ] B · [Microscopio electrónico](es/medicion/microscopio-electronico.md)
- [ ] B · [Teoremas de incompletitud](es/matematicas/incompletitud.md)
- [ ] B · [Neutrón](es/fisica/neutron.md)
- [ ] B · [Ondas de radio de la Vía Láctea](es/astronomia/radioastronomia.md)
- [ ] B · [Radiactividad artificial](es/fisica/radiactividad-artificial.md)
- [ ] B · [Fisión nuclear](es/fisica/fision.md)
- [ ] B · [Fusión nuclear en las estrellas](es/astronomia/fusion-estelar.md)

Entradas (C) pendientes: Dispersión de Rayleigh, El origen del hombre, Construcción de los números reales, Programa de Erlangen, Tinción de Golgi, Canales de Marte, Teoría del sonido, Objetivo de inmersión homogénea, Efecto Hall, Ley de Stefan-Boltzmann, Pinturas de Altamira, Piezoelectricidad, Análisis vectorial, Interferómetro, Interferómetro de Michelson, Mitosis.

### Fase E89 · Segunda Revolución Industrial 19/27 · Ciencia y medida

75 artículos pendientes.


Entradas (C) pendientes: Red cóncava de Rowland, Trascendencia de pi, Transición a la turbulencia, Serie de Balmer, Objetivo apocromático, Regresión y correlación, Experimento de Michelson-Morley, Lente de contacto, Espacios vectoriales, Axiomas de Peano, Metro y kilogramo internacionales, Objetivo anastigmático, Hombre de Java, Prismáticos de prismas de Porro, Topología algebraica, Bloques patrón, Calentamiento por dióxido de carbono, Efecto Zeeman, Teorema de los números primos, Fermentación sin células, Gran refractor de Yerkes, Interferómetro Fabry-Pérot, Tiempo de reverberación, Fundamentos de la geometría, Los 23 problemas de Hilbert, Presión de la luz, Prueba ji-cuadrado, Paradoja de Russell, Integral de Lebesgue, Objetivo Tessar, Rayos N, Reflejos condicionados, Ultramicroscopio, Capa límite, Reloj de pulsera, Teoría del movimiento browniano, Cadenas de Márkov, Espacios de Hilbert, Núcleo de la Tierra, Tercer principio de la termodinámica, Axiomas de la teoría de conjuntos, Distribución t de Student, Licuefacción del helio, Carga del electrón, Discontinuidad de Mohorovičić, Fauna de Burgess Shale, Principia Mathematica, Cámara de niebla, Diagrama de Hertzsprung-Russell, Núcleo atómico, Deriva continental, Desplazamiento al rojo de las galaxias, Hombre de Piltdown, Rayos cósmicos, Relación periodo-luminosidad, Bomba de difusión, Solución de Schwarzschild, Generador de ultrasonidos, Telescopio de 2,5 m, Desviación de la luz por el Sol, Protón y transmutación artificial, Teoría de los frentes, Ciclos de Milanković, Álgebra abstracta, Análisis funcional, Efecto Compton, Reloj de cuerda automática, Australopithecus africanus, Galaxias más allá de la Vía Láctea, Ondas de materia, Diseño de experimentos, Las estrellas son hidrógeno y helio, Mecánica cuántica matricial, Principio de exclusión y espín, Ultracentrífuga.

### Fase E90 · Segunda Revolución Industrial 20/27 · Ciencia y medida · Medicina

43 artículos pendientes.

- [ ] B · [Microbio específico para cada enfermedad](es/medicina/postulados-koch.md)
- [ ] B · [Anticuerpos](es/medicina/anticuerpos.md)
- [ ] B · [Virus](es/medicina/virus.md)
- [ ] B · [Radiografía médica](es/medicina/radiografia.md)
- [ ] B · [Cirugía de campaña](es/medicina/cirugia-de-campana.md)
- [ ] B · [Higiene pública](es/medicina/higiene-publica.md)
- [ ] B · [Grupos sanguíneos](es/medicina/grupos-sanguineos.md)
- [ ] B · [Hormonas](es/medicina/hormonas.md)
- [ ] B · [Teoría cromosómica](es/medicina/cromosomas.md)
- [ ] B · [Electrocardiógrafo](es/medicina/electrocardiograma.md)

Entradas (C) pendientes: Difracción de electrones, Principio de incertidumbre, Reloj de cuarzo, Decibelio, Efecto Raman, Efecto túnel, Lámina polarizadora, Cámara Schmidt, Hipótesis del neutrino, Plutón, Radiosonda, Límite de Chandrasekhar, Objetivo zum, Positrón, Axiomas de la probabilidad, Curvas de igual sonoridad, Materia oscura, Cancelación activa de ruido, Medidor de pH, Microscopio de contraste de fases, Capa antirreflejante, Escala de magnitud sísmica, Etología, Teoría del mesón, Muon, Núcleo interno sólido, Ciclo de Krebs, Superfluidez, Síntesis evolutiva moderna, Celacanto vivo, Cámara anecoica, Un gen, una enzima, Contador de centelleo.

### Fase E91 · Segunda Revolución Industrial 21/27 · Medicina

71 artículos pendientes.

- [ ] B · [Producción masiva de penicilina](es/medicina/penicilina-industrial.md)

Entradas (C) pendientes: Cirugía antiséptica de guerra, Corazón de soldado, Torno dental de pedal, Cistoscopio, Apendicectomía, Incubadora neonatal, Bacilo de la tuberculosis, Cesárea con sutura uterina, Fagocitosis, Cultivo puro de levaduras, Anestesia local, Tinción de Gram, Vacuna contra el cólera, Vacunas atenuadas, Asepsia y esterilización por vapor, Pasteurización de la leche, Placa de Petri y medios sólidos, Guantes quirúrgicos de goma, Sueroterapia, Tuberculina, Esfigmomanómetro, Fluoroscopia, Radioterapia, Vacuna contra el tifus abdominal, Sinapsis, Teoría de las cadenas laterales, Transmisión de la malaria por mosquitos, Vacuna contra la peste, Ácido acetilsalicílico, Audífono eléctrico, Psicoanálisis, Higiene de campaña, Primeros auxilios, Transmisión de la fiebre amarilla, Camillero y tren sanitario, Farmacopea básica, Barbitúricos, Contrastes radiológicos, Convalecencia organizada, Laboratorio clínico, Salvarsán, Vitaminas, Mamografía, Clasificación de heridos, Cirugía de urgencia, Heparina, Ambulancia motorizada, Reconocimiento del agotamiento de combate, Antisépticos de guerra, Rehabilitación funcional, Insulina, Transmisión química nerviosa, Vacuna BCG, Vacunación sistemática, Toxoides, Electroencefalograma, Bisturí eléctrico, Homeostasis, Citología vaginal, Penicilina, Pulmón de acero, Cateterismo cardíaco, Sulfamidas, Investigación biomédica, Banco de sangre, Cirugía reglada de retaguardia, Evacuación por carretera organizada, Atención de proximidad, Estreptomicina, Riñón artificial.

### Fase E92 · Segunda Revolución Industrial 22/27 · Medicina · Guerra y defensa

14 artículos pendientes.

- [ ] A · [Fusil de cerrojo de cartucho metálico](es/militar/fusil-cerrojo.md)
- [ ] A · [Sonar activo](es/militar/sonar.md)
- [ ] A · [Casco soldado](es/militar/casco-soldado.md)
- [ ] B · [Ametralladora automática](es/militar/ametralladora.md)
- [ ] B · [Cañón de tiro rápido](es/militar/canon-75.md)
- [ ] B · [Ferrocarril militar](es/militar/ferrocarril-militar.md)
- [ ] B · [Mina de contacto](es/militar/mina-de-contacto.md)
- [ ] B · [Acorazado monocalibre](es/militar/dreadnought.md)
- [ ] B · [Motor de pistón refrigerado](es/militar/motor-de-piston-refrigerado.md)
- [ ] B · [Arma química](es/militar/gas-cloro.md)
- [ ] B · [Desembarco por lanchas](es/militar/desembarco-por-lanchas.md)
- [ ] B · [Carro de combate](es/militar/tanque.md)
- [ ] B · [Máquina Enigma](es/militar/maquina-enigma.md)

Entradas (C) pendientes: El ADN es el material genético.

### Fase E93 · Segunda Revolución Industrial 23/27 · Guerra y defensa

33 artículos pendientes.

- [ ] B · [Portaaviones](es/militar/portaaviones.md)
- [ ] B · [Compartimentación](es/militar/compartimentacion.md)
- [ ] B · [Caldera de alta presión](es/militar/caldera-de-alta-presion.md)
- [ ] B · [Transporte motorizado](es/militar/transporte-motorizado.md)
- [ ] B · [Vehículo de cadenas](es/militar/vehiculo-de-cadenas.md)
- [ ] B · [Fusil semiautomático reglamentario](es/militar/fusil-semiautomatico.md)
- [ ] B · [Fibra de vidrio](es/militar/fibra-vidrio.md)
- [ ] B · [Cañón antitanque](es/militar/canon-antitanque.md)
- [ ] B · [Bombe criptoanalítica](es/militar/bombe.md)
- [ ] B · [Cañón de aviación](es/militar/canon-de-aviacion.md)
- [ ] B · [Ala laminar](es/militar/ala-laminar.md)
- [ ] B · [Cadena de suministro](es/militar/cadena-de-suministro.md)
- [ ] B · [Fusil de asalto](es/militar/fusil-asalto.md)

Entradas (C) pendientes: Globos del sitio de París, Tropas de montaña, Crucero acorazado, Alambre de espino, Torpedero, Columnas en el desierto, Crucero protegido, Fusil de pólvora sin humo, Jeune École, Cazatorpedero, Efecto de carga hueca, Mando por misión, Influencia del poder naval en la historia, Acorazado predreadnought, Destructor, Mancha de aceite, Guerras pequeñas, Reconcentración, Carboneras y estaciones, Flota de batalla.

### Fase E94 · Segunda Revolución Industrial 24/27 · Guerra y defensa

75 artículos pendientes.


Entradas (C) pendientes: Infantería de masas, Pacificación colonial, Lanzallamas, Autoametralladora, Buque minador, Turbina de vapor, Crucero de batalla, Primer bombardeo aéreo, Bomba de caída libre, Submarino de patrulla, Crucero ligero, Bombardero cuatrimotor, Fortificación de campaña, Reconocimiento aéreo, Ametralladora sincronizada, Avión de caza con sincronizador, Avión torpedero, Cañón antiaéreo, Dragaminas, Granada de fragmentación, Guerra de corso, Guerra de trincheras, Mortero de infantería, Tropas de montaña, Carga de profundidad, Hidrófono, Tracción mecánica, Blindaje remachado, Bombardero bimotor, Carro con torreta giratoria, Gas mostaza, Máscara de filtro, Tropas de asalto, Fusil antitanque, Hidroavión de patrulla, Obús de campaña, Subfusil, Dirección de tiro centralizada, Crucero pesado, Tanqueta, Base naval de escuadra, Pulsorreactor, Transporte ligero, Tropas paracaidistas, Insecticidas organofosforados, Blanco radiocontrolado, Agentes nerviosos, Blindaje soldado, Bombardero en picado, Caza monoplano, Detección química de campaña, Guerra móvil, Portaaviones de escuadra, Bombardero pesado, Cabeza química, Cohete de saturación, Mina de influencia, Acorazado rápido, Antídoto de campaña, Bomba pesada, Carro medio, Caza nocturno con radar, Comandos, Corbeta de escolta, Dirección de tiro antiaérea, Guerra ártica, Puente móvil, Reabastecimiento en la mar, Submarino oceánico, Superioridad aérea, Avión de asalto blindado, Escolta de convoyes, Portaaviones de escolta, Vehículo anfibio de desembarco, Artillería polivalente.

### Fase E95 · Segunda Revolución Industrial 25/27 · Guerra y defensa · Sociedad, cultura y música

33 artículos pendientes.

- [ ] B · [Administración de notables](es/politica/administracion-de-notables.md)
- [ ] B · [Alfabetización general](es/sociedad/alfabetizacion-general.md)
- [ ] B · [Banca comercial](es/sociedad/banca-comercial.md)
- [ ] B · [Comercio bilateral](es/sociedad/comercio-bilateral.md)
- [ ] B · [Prensa afín](es/politica/prensa-afin.md)
- [ ] B · [Propaganda de guerra](es/politica/propaganda-de-guerra.md)
- [ ] B · [Micrófono de condensador](es/musica/microfono-condensador.md)
- [ ] B · [Función pública profesional](es/politica/funcion-publica-profesional.md)
- [ ] B · [Banco central moderno](es/sociedad/banco-central-moderno.md)
- [ ] B · [Escolarización obligatoria](es/sociedad/escolarizacion-obligatoria.md)
- [ ] B · [Altavoz dinámico de cono](es/musica/altavoz-dinamico.md)
- [ ] B · [Amplificador de realimentación negativa](es/musica/realimentacion-negativa.md)

Entradas (C) pendientes: Avión de patrulla de largo alcance, Buque de desembarco de carros, Carro pesado, Destructor de escolta, Fragata de escolta, Lanzacohetes anticarro, Napalm, Traje protector, Armas combinadas, Blindaje inclinado, Bomba guiada, Bombardeo estratégico, Buque de desembarco, Camuflaje activo, Cazacarros, Espoleta de proximidad, Transporte de asalto, Base aérea de despliegue, Fuerzas aerotransportadas, Misil de crucero, Submarino Tipo XXI.

### Fase E96 · Segunda Revolución Industrial 26/27 · Sociedad, cultura y música

59 artículos pendientes.

- [ ] B · [Magnetófono](es/musica/magnetofono.md)
- [ ] B · [Recaudación centralizada](es/sociedad/recaudacion-centralizada.md)
- [ ] B · [Radio exterior](es/politica/radio-exterior.md)
- [ ] B · [Administración de guerra](es/politica/administracion-de-guerra.md)
- [ ] B · [Enseñanza técnica](es/sociedad/ensenanza-tecnica.md)

Entradas (C) pendientes: Ley de instrucción pública, Partido de masas, Auricular electromagnético, Laboratorio de investigación industrial, Patente del transductor de bobina móvil, Plan Freycinet, Arancel proteccionista, Caja registradora, Identificación de delincuentes, Seguro obligatorio de enfermedad, Gramófono de disco, Sufragio femenino, Conferencia de La Haya, Academia nacional, Bolsa de valores, Fomento arancelario, Legaciones y cancillerías, Notables y clientelas, Policía gubernativa, Red ferroviaria, Servicio militar general, Premios Nobel, Seguro obrero, Organización científica del trabajo, Amplificador de audio de válvulas, Impuesto sobre la renta, Megafonía eléctrica, Oficina de propaganda de guerra, Economía de guerra, Orden público de emergencia, Partido de masas, Sufragio ampliado, Theremin, Tratado naval de Washington, Micrófono de cinta, Grabación eléctrica, Servicio exterior profesional, Tocadiscos eléctrico, Motor de compresión con bocina, Plan quinquenal, Caja bass-reflex, Laboratorio estatal, Mercado de deuda pública, Red de carreteras, Reserva estratégica, Supermercado, Altavoces de varias vías, Cápsula fonocaptora de cristal, Disco de vinilo, Imán de álnico, Micrófono dinámico, Sonido estereofónico, Guitarra eléctrica, Propaganda radiofónica.

### Fase E97 · Segunda Revolución Industrial 27/27 · Sociedad, cultura y música

10 artículos pendientes.


Entradas (C) pendientes: Producto interior bruto, Partido único, Pensiones públicas, Derechos laborales, Policía política, Complejo industrial dirigido, Racionamiento, Amplificador operacional, Movilización total, Propaganda de masas.

## Bloque 10 · Posguerra y era atómica

### Fase E98 · Posguerra y era atómica 1/26 · Piedra, fuego y subsistencia · Materiales, metales y química

37 artículos pendientes.

- [ ] B · [Aleaciones ligeras](es/industria/aleaciones-ligeras.md)
- [ ] B · [Titanio industrial](es/metalurgia/titanio-industrial.md)
- [ ] B · [Control de calidad estadístico](es/industria/control-de-calidad-estadistico.md)
- [ ] B · [Petroquímica integrada](es/industria/petroquimica-integrada.md)
- [ ] B · [Acelerador de iones pesados](es/quimica/acelerador-iones-pesados.md)
- [ ] B · [Fibra de carbono de alta resistencia](es/materiales/fibra-carbono.md)
- [ ] B · [Kevlar](es/materiales/kevlar.md)
- [ ] B · [Producción ajustada](es/industria/produccion-ajustada.md)
- [ ] B · [Catálisis avanzada](es/industria/catalisis-avanzada.md)
- [ ] B · [Compuestos metálicos](es/industria/compuestos-metalicos.md)
- [ ] B · [Célula flexible](es/industria/celula-flexible.md)
- [ ] B · [Química fina](es/industria/quimica-fina.md)

Entradas (C) pendientes: Herbicida selectivo 2,4-D, Comida rápida en cadena, Envase de cartón aséptico, Esterilización UHT, Trigos semienanos de alto rendimiento, Riego por goteo, Arroz IR8, Revolución verde, Planta transgénica, Prometio (Pm), Separación industrial de tierras raras, Control por relés, Espumas metálicas, Zeolitas sintéticas, Berkelio (Bk), Circonio para reactores, Datación por radiocarbono, Fusión instantánea, Reformado catalítico, Californio (Cf), Telar sin lanzadera, Cobaltoterapia, Espectroscopia de RMN, Acería al oxígeno (LD), Colada continua del acero.

### Fase E99 · Posguerra y era atómica 2/26 · Materiales, metales y química · Energía y electricidad

62 artículos pendientes.

- [ ] A · [Radioenlace de microondas](es/electricidad/radioenlace-microondas.md)

Entradas (C) pendientes: Cromatografía de gases, Einstenio (Es), Fermio (Fm), Catalizadores Ziegler-Natta, Vitrocerámica, Desgasificado al vacío, Diamante sintético, Polipropileno, Reacción de Wittig, Mendelevio (Md), Nitruro de silicio, Velcro, Edad de la Tierra, Espectrometría de masas orgánica, Aleaciones aluminio-litio, Centrifugadora de gas, Reducción directa, Cianoacrilato, Elastano, Generador de tecnecio-99m, Nobelio (No), Vidrio flotado, Aceros microaleados, Vidrio metálico, Generador termoeléctrico de radioisótopos, Lawrencio (Lr), Aleación con memoria de forma, Compuestos de gases nobles, Nitinol, Colada continua de alambrón, Síntesis de péptidos en fase sólida, Rutherfordio (Rf), Vidrio fotocromático, Tablero de fibras de densidad media, RMN por transformada de Fourier, Análisis retrosintético, Cromatografía líquida de alta eficacia, Catálisis asimétrica, Dubnio (Db), Extracción por solventes y electroobtención, Lixiviación en pilas, Membrana impermeable transpirable, Hormigón de alta resistencia, Microfibra, Metátesis de olefinas, Acoplamientos cruzados con paladio, Seaborgio (Sg), Circona tenaz, Tomografía por emisión de positrones, Vidrio de baja emisividad, Polímeros conductores, Geopolímeros, Bohrio (Bh), Cuasicristales, Meitnerio (Mt), Hasio (Hs), Imanes de neodimio, Agujero de la capa de ozono, Fullerenos, Hormigón autocompactante, Ionización por electrospray.

### Fase E100 · Posguerra y era atómica 3/26 · Energía y electricidad

15 artículos pendientes.

- [ ] A · [Enlace de datos táctico](es/electricidad/enlace-de-datos-tactico.md)
- [ ] A · [Teléfono móvil de mano](es/electricidad/telefono-movil.md)
- [ ] B · [Bomba de fisión](es/nuclear/bomba-fision.md)
- [ ] B · [Térmica de gran escala](es/electricidad/termica-de-gran-escala.md)
- [ ] B · [Servomecanismos](es/energia/servomecanismos.md)
- [ ] B · [Diseño Teller-Ulam](es/nuclear/diseno-teller-ulam.md)
- [ ] B · [Bomba termonuclear](es/nuclear/bomba-termonuclear.md)
- [ ] B · [Control numérico](es/energia/control-numerico.md)
- [ ] B · [Reactor naval compacto](es/nuclear/reactor-naval.md)
- [ ] B · [Televisión en color](es/electricidad/television-color.md)
- [ ] B · [Central nuclear](es/nuclear/central-nuclear.md)
- [ ] B · [Célula solar de silicio](es/energia/celula-silicio.md)
- [ ] B · [Tiristor](es/electricidad/tiristor.md)
- [ ] B · [Tokamak](es/nuclear/tokamak.md)
- [ ] B · [Ciclo combinado](es/energia/ciclo-combinado.md)

### Fase E101 · Posguerra y era atómica 4/26 · Energía y electricidad

40 artículos pendientes.

- [ ] B · [Robot industrial](es/energia/robot-industrial.md)
- [ ] B · [LED visible](es/electricidad/led.md)
- [ ] B · [Miniaturización de ojivas](es/nuclear/miniaturizacion-de-ojivas.md)
- [ ] B · [Satélite de comunicaciones](es/electricidad/satelite-comunicaciones.md)
- [ ] B · [Televisión transatlántica en directo](es/electricidad/television-satelite.md)
- [ ] B · [OFDM](es/electricidad/ofdm.md)
- [ ] B · [Diez millones de grados en un tokamak](es/nuclear/tokamak-t3.md)
- [ ] B · [Nuclear civil](es/electricidad/nuclear-civil.md)
- [ ] B · [Reactor compacto](es/nuclear/reactor-compacto.md)
- [ ] B · [Salto de frecuencia](es/electricidad/salto-de-frecuencia.md)
- [ ] B · [Ojiva de potencia seleccionable](es/nuclear/ojiva-de-potencia-seleccionable.md)

Entradas (C) pendientes: Bomba de uranio de tipo cañón, Cesio-137, Estroncio-90, Iniciador de neutrones, Núcleos de ferrita, Horno de microondas, Osciloscopio con barrido disparado, Telefonía móvil vehicular, Concepto celular, Paleotermometría isotópica, Plataforma petrolífera en mar abierto, Televisión por cable, Fracturación hidráulica, Primera bomba soviética, Analizador de espectros, Buscapersonas, Custodia centralizada, Reactor de investigación, Conector coaxial BNC, Confinamiento por estricción, Dispositivo de implosión mejorada, Reactor reproductor, Refrigeración por metal líquido, Stellarator, Zircaloy, Deuteruro de litio, Radio de transistores, Transporte en continua de alta tensión, Combustible de óxido de uranio.

### Fase E102 · Posguerra y era atómica 5/26 · Energía y electricidad

75 artículos pendientes.


Entradas (C) pendientes: Criterio de Lawson, Electroluminiscencia infrarroja del GaAs, Voltímetro digital, Cable telefónico transatlántico, Condensador de tantalio, Interruptor diferencial, Magnetoscopio, Mando a distancia, Reactor de gas y grafito, Soldadura por ola, Central supercrítica, Edificio de contención, Pila alcalina, Reactor de agua a presión, Reactor de agua en ebullición, Supercondensador, Vasija de presión del reactor, Detección sísmica de ensayos, Hidroeléctrica de embalse, Hidrocraqueo, Resistencia de película metálica, Datación por potasio-argón, Montaje superficial, Circuito impreso multicapa, Mayor explosión nuclear, Enlace de autorización, Motor de continua sin escobillas, Portadora digital T1, Reactor CANDU, Silo endurecido, Combustible MOX, Diseño asistido por ordenador, Marcación por tonos, Prohibición de ensayos atmosféricos, Vigilancia atmosférica, Fax por línea telefónica, Central de conmutación electrónica, Corte por láser, Electrolizador de membrana, Televisión en color PAL y SECAM, Reactor de larga duración, Tratado de No Proliferación, Variador de frecuencia, Fibra óptica de baja atenuación, Inspección internacional, Tríada estratégica completa, Cocina de inducción, Relé de estado sólido, Enlace de acción permisiva, Fusión por confinamiento inercial, Reactor natural de Oklo, Reactor RBMK, Teletexto, Célula de capa fina, Flúor-18 (FDG), Silicio policristalino solar, Vídeo doméstico, Vitrificación de residuos, Accidente de Three Mile Island, Aerogenerador tripala moderno, Reproductor portátil, Cátodo de óxido de litio y cobalto, Modo de alto confinamiento, Tokamak JET, Central termosolar, Centrifugación avanzada, Célula solar del 20 %, Reactor naval silencioso, Reactor rápido comercial, Verificación por satélite, Ánodo de carbono para litio, Accidente de Chernóbil, Mando resistente, RDSI, Tokamak superconductor.

### Fase E103 · Posguerra y era atómica 6/26 · Energía y electricidad · Electrónica, información y comunicación

9 artículos pendientes.

- [ ] A · [Compilador](es/electronica/compilador.md)
- [ ] A · [Transistor de silicio](es/electronica/transistor-silicio.md)
- [ ] A · [Computador transistorizado](es/electronica/computador-transistores.md)
- [ ] A · [Circuito integrado](es/electronica/circuito-integrado.md)
- [ ] A · [MOSFET](es/electronica/mosfet.md)
- [ ] A · [Láser](es/electronica/laser.md)
- [ ] A · [Tiempo compartido](es/electronica/tiempo-compartido.md)

Entradas (C) pendientes: Batería de níquel-hidruro metálico, Televisión de alta definición.

### Fase E104 · Posguerra y era atómica 7/26 · Electrónica, información y comunicación

7 artículos pendientes.

- [ ] A · [Lógica CMOS](es/electronica/cmos.md)
- [ ] A · [Miniordenador](es/electronica/miniordenador.md)
- [ ] A · [Sensor CCD](es/electronica/ccd.md)
- [ ] A · [UNIX](es/electronica/unix.md)
- [ ] A · [Microprocesador](es/electronica/microprocesador.md)
- [ ] A · [Lenguaje C](es/electronica/lenguaje-c.md)
- [ ] A · [TCP/IP](es/electronica/internet.md)

### Fase E105 · Posguerra y era atómica 8/26 · Electrónica, información y comunicación

15 artículos pendientes.

- [ ] A · [Ordenador personal](es/electronica/ordenador-personal.md)
- [ ] A · [Arquitectura RISC](es/electronica/arquitectura-risc.md)
- [ ] B · [ENIAC](es/electronica/eniac.md)
- [ ] B · [Transistor de contacto puntual](es/electronica/transistor.md)
- [ ] B · [Primer computador de programa almacenado](es/electronica/manchester-baby.md)
- [ ] B · [Radar de dirección de tiro](es/electronica/radar-de-direccion-de-tiro.md)
- [ ] B · [Teoría de la información](es/electronica/teoria-informacion.md)
- [ ] B · [Interceptación a gran escala](es/electronica/interceptacion-a-gran-escala.md)
- [ ] B · [Red permanente en el exterior](es/inteligencia/red-permanente-en-el-exterior.md)
- [ ] B · [Televisión](es/comunicacion/television.md)
- [ ] B · [Memoria de núcleos magnéticos](es/electronica/memoria-nucleos.md)
- [ ] B · [Refinado por fusión de zonas](es/electronica/fusion-zonas.md)
- [ ] B · [Transistor de unión](es/electronica/transistor-union.md)
- [ ] B · [Monocristal de silicio](es/electronica/silicio-monocristalino.md)
- [ ] B · [Máser](es/electronica/maser.md)

### Fase E106 · Posguerra y era atómica 9/26 · Electrónica, información y comunicación

18 artículos pendientes.

- [ ] B · [Habilitación de seguridad](es/inteligencia/habilitacion-de-seguridad.md)
- [ ] B · [Disco duro](es/electronica/disco-duro.md)
- [ ] B · [FORTRAN](es/electronica/fortran.md)
- [ ] B · [Fotolitografía de semiconductores](es/electronica/fotolitografia.md)
- [ ] B · [Pasivación y máscara de óxido](es/electronica/oxido-pasivante.md)
- [ ] B · [Infrarrojo de barrido](es/electronica/infrarrojo-de-barrido.md)
- [ ] B · [LISP](es/electronica/lisp.md)
- [ ] B · [Proceso planar](es/electronica/proceso-planar.md)
- [ ] B · [ALGOL 60](es/electronica/algol.md)
- [ ] B · [Plataforma estabilizada](es/electronica/plataforma-estabilizada.md)
- [ ] B · [Cifrado electrónico de línea](es/inteligencia/cifrado-electronico-de-linea.md)
- [ ] B · [Láser de semiconductor](es/electronica/laser-semiconductor.md)
- [ ] B · [Memoria virtual](es/electronica/memoria-virtual.md)
- [ ] B · [Módem comercial](es/electronica/modem.md)
- [ ] B · [Sketchpad](es/electronica/sketchpad.md)
- [ ] B · [IBM System/360](es/electronica/ibm-system-360.md)
- [ ] B · [Ratón](es/electronica/raton.md)
- [ ] B · [Transformada rápida de Fourier](es/electronica/transformada-rapida-fourier.md)

### Fase E107 · Posguerra y era atómica 10/26 · Electrónica, información y comunicación

18 artículos pendientes.

- [ ] B · [Memoria DRAM](es/electronica/dram.md)
- [ ] B · [Radar transhorizonte](es/electronica/radar-transhorizonte.md)
- [ ] B · [ARPANET](es/electronica/arpanet.md)
- [ ] B · [Intel 1103](es/electronica/intel-1103.md)
- [ ] B · [Modelo relacional](es/electronica/base-relacional.md)
- [ ] B · [Memoria EPROM](es/electronica/eprom.md)
- [ ] B · [Control de acceso a instalaciones](es/inteligencia/control-de-acceso-a-instalaciones.md)
- [ ] B · [Imagen térmica](es/electronica/imagen-termica.md)
- [ ] B · [Smalltalk](es/electronica/smalltalk.md)
- [ ] B · [Interfaz gráfica de usuario](es/electronica/interfaz-grafica.md)
- [ ] B · [LCD de matriz activa (TFT)](es/electronica/lcd-matriz-activa.md)
- [ ] B · [Memoria de imagen (framebuffer)](es/electronica/framebuffer.md)
- [ ] B · [Inercial de anillo láser](es/electronica/inercial-de-anillo-laser.md)
- [ ] B · [Intel 8080](es/electronica/intel-8080.md)
- [ ] B · [Motorola 6800](es/electronica/motorola-6800.md)
- [ ] B · [SQL](es/electronica/sql.md)
- [ ] B · [MOS 6502](es/electronica/mos-6502.md)
- [ ] B · [Criptografía de clave pública](es/electronica/clave-publica.md)

### Fase E108 · Posguerra y era atómica 11/26 · Electrónica, información y comunicación

18 artículos pendientes.

- [ ] B · [Cifrado DES](es/electronica/des.md)
- [ ] B · [RSA](es/electronica/rsa.md)
- [ ] B · [BSD](es/electronica/bsd.md)
- [ ] B · [Intel 8086](es/electronica/intel-8086.md)
- [ ] B · [Intel 8088](es/electronica/intel-8088.md)
- [ ] B · [Motorola 68000](es/electronica/motorola-68000.md)
- [ ] B · [Barrido electrónico pasivo](es/electronica/barrido-electronico-pasivo.md)
- [ ] B · [Coprocesador matemático 8087](es/electronica/intel-8087.md)
- [ ] B · [Diseño VLSI de Mead y Conway](es/electronica/vlsi-mead-conway.md)
- [ ] B · [Memoria flash](es/electronica/memoria-flash.md)
- [ ] B · [Red de área extensa](es/electronica/red-de-area-extensa.md)
- [ ] B · [Bus ISA](es/electronica/bus-isa.md)
- [ ] B · [IBM PC](es/electronica/ibm-pc.md)
- [ ] B · [MS-DOS](es/electronica/ms-dos.md)
- [ ] B · [Procesador digital de señal](es/electronica/dsp.md)
- [ ] B · [Guiado por contorno del terreno](es/electronica/guiado-por-contorno-del-terreno.md)
- [ ] B · [Macintosh](es/electronica/macintosh.md)
- [ ] B · [C++](es/electronica/c-mas-mas.md)

### Fase E109 · Posguerra y era atómica 12/26 · Electrónica, información y comunicación

49 artículos pendientes.

- [ ] B · [CD-ROM](es/electronica/cd-rom.md)
- [ ] B · [Criptografía de curva elíptica](es/electronica/criptografia-eliptica.md)
- [ ] B · [Intel 80386](es/electronica/intel-80386.md)
- [ ] B · [Matriz de plano focal](es/electronica/matriz-de-plano-focal.md)
- [ ] B · [Retropropagación](es/electronica/retropropagacion.md)
- [ ] B · [Flash NAND](es/electronica/memoria-nand.md)
- [ ] B · [Cortafuegos](es/electronica/cortafuegos.md)
- [ ] B · [Intel 80486](es/electronica/intel-80486.md)

Entradas (C) pendientes: Programa almacenado, Cargador y enlazador, Línea de retardo de mercurio, Tubo de Williams, Fotografía instantánea, Lenguaje ensamblador, Teoría de la unión p-n, Búsqueda minimax, Códigos correctores de errores, Diodo Zener, Fototransistor, Prueba de Turing, Simulación analógica, Cinta magnética de datos, Microprogramación, Subrutina, Código de Huffman, Semiconductores III-V, Fusión por zona flotante, Tabla hash, Transistor de efecto de campo de unión, Dopado por difusión, Silicio de grado electrónico, Contramedidas de ruido, Estabilización de línea de mira, Interceptación de microondas, Máser de Básov y Prójorov, Proceso por lotes, Seguimiento de publicaciones técnicas, Conferencia de Dartmouth, Logic Theorist, Memoria PROM, Monitor de procesamiento por lotes, Avión de reconocimiento de gran altitud, Cámara de alta resolución, Desinformación de posguerra, Diodo túnel, Escáner de imagen, Análisis asistido por máquina, Cobertura empresarial, Detección de escuchas.

### Fase E110 · Posguerra y era atómica 13/26 · Electrónica, información y comunicación

75 artículos pendientes.


Entradas (C) pendientes: Perceptrón, Radar Doppler, Servicio de contravigilancia, Transistor mesa de difusión, Algoritmo de Dijkstra, COBOL, Recolección de basura, Epitaxia en fase vapor, Oblea pulida, Puerto serie RS-232, Recursión en lenguajes, Descifrado por computador, Lógica integrada Micrologic, Multiprogramación, Quicksort, Mando automatizado, Sala blanca de flujo laminar, Seguridad integral de las comunicaciones, Spacewar!, ASCII, CTSS con archivos por usuario, Amplificador operacional integrado, BASIC, CDC 6600, Conmutación de paquetes, Memoria SRAM, Pantalla de plasma, Serie lógica 7400 TTL, Deposición química en fase vapor, Directorios jerárquicos, Hipertexto, Ley de Moore, Pantalla táctil capacitiva, ROM de máscara, Red compartimentada, Semáforos, Sistemas expertos, ELIZA, OS/360, Simula 67, Amplificador operacional µA741, Designación láser, Engaño electrónico, Expresiones regulares, La madre de todas las demos, Memoria caché, Programación estructurada, Puerta de polisilicio autoalineada, Serie CMOS 4000, Simulación por computador, Acceso no autorizado a sistemas, Intel 1101, Memoria SRAM integrada, Multics, Robot Shakey, Implantación iónica, Impresora matricial, Pascal, Árbol B, ALOHAnet, Correo electrónico en red, Disquete de 8 pulgadas, FTP, Impresora láser, Pantalla de cristal líquido, Control de versiones, Escucha de banda ancha, Intel 8008, Máquinas virtuales, Pong, Prolog, Temporizador 555, Cifrado no secreto del GCHQ, Disco Winchester, Ethernet.

### Fase E111 · Posguerra y era atómica 14/26 · Electrónica, información y comunicación

75 artículos pendientes.


Entradas (C) pendientes: Grabado por plasma, RFID, Simulador de circuitos SPICE, Tuberías de UNIX, CP/M, Cobertura respaldada por registros, Código de barras UPC, Edición WYSIWYG, Escalado de Dennard, Microcontrolador TMS1000, Transformada discreta del coseno, Z-buffer y mapeado de texturas, Análisis automatizado de tráfico, Archivo estructurado de inteligencia, Bus S-100, Campaña de desinformación sostenida, Control de acceso, Control técnico de instalaciones, Cámara digital, EPROM 2708, Modelos ocultos de Márkov en reconocimiento de voz, Seguimiento de medios internacionales, Sombreado de Phong, Cray-1, Disquete de 5¼ pulgadas, Editores de pantalla, Intel 8048, Intel 8085, RCA 1802, TMS9900, X.25, Zilog Z80, make, Alerta aérea temprana aerotransportada, Compresión Lempel-Ziv, Consola de cartuchos, Segregación de redes, Sistema de archivos FAT, VMS, Fotorrepetidora (stepper), Memoria EEPROM, Motorola 6809, Procesador de textos, Radar de contrabatería, Space Invaders, TeX, Análisis criptográfico masivo, Base de datos relacional comercial, Hoja de cálculo, Shell de Bourne, Telefonía celular analógica, Ada, Disco duro de 5¼ pulgadas, Imagen digital de reconocimiento, Imagen única de situación, Intel 8051, Supresión electrónica de defensas, Trazado de rayos recursivo, Usenet, Disquete de 3½ pulgadas, Geometry Engine, CAD en ordenador personal, Chip de sonido SID, Disco compacto, Intel 80186, Intel 80286, Intrusión en red de datos, Litografía con láser de excímero, Micromecanizado del silicio, SMTP, Transistor IGBT, Lotus 1-2-3, MIDI, Microsoft Word, Módulo de memoria SIMM.

### Fase E112 · Posguerra y era atómica 15/26 · Electrónica, información y comunicación · Transporte, exploración y espacio

59 artículos pendientes.

- [ ] A · [Satélite artificial](es/espacio/sputnik.md)

Entradas (C) pendientes: Nintendo Famicom/NES, Proyecto GNU y software libre, Sistema de nombres de dominio, Impresión 3D por estereolitografía, Impresora de inyección térmica, Lenguajes de descripción de hardware, Motorola 68020, PostScript, ARM1, Agentes de perfil discreto, Autoedición, Excel, FPGA, Intrusión oportunista, MIPS R2000, Microcontroladores PIC, Micronúcleo, Norma IEEE 754 de coma flotante, Puntería asistida, Redes bayesianas, Transputer, Windows 1.0, Enrutador multiprotocolo, Erlang, NSFNET, Procesador gráfico programable, SCSI e IDE, Virus de PC, Aceleradora 2D, Amplificador de fibra dopada con erbio, Antivirus, Coprocesador 80387, Diodo orgánico emisor de luz, GCC, MINIX, Perl, Presentaciones, SPARC, VGA, Adiestramiento sintético, Cable transatlántico de fibra óptica, Escucha desde plataforma orbital, IRC, Intel 386SX, Magnetorresistencia gigante, POSIX, Primer gusano de internet, RAID, Aprendizaje por refuerzo Q, Game Boy, Impresión 3D por deposición fundida, Intel i860, Licencia GPL, NeXTSTEP, Protocolo BGP, Pulido químico-mecánico, Red convolucional, Tarjeta de sonido.

### Fase E113 · Posguerra y era atómica 16/26 · Transporte, exploración y espacio

16 artículos pendientes.

- [ ] A · [Turbofán de alto índice de derivación](es/transporte/turbofan-alto-indice.md)
- [ ] B · [Ala en flecha](es/transporte/ala-flecha.md)
- [ ] B · [Vuelo supersónico](es/transporte/vuelo-supersonico.md)
- [ ] B · [Motor de gran empuje](es/espacio/motor-de-gran-empuje.md)
- [ ] B · [Navegación inercial](es/transporte/navegacion-inercial.md)
- [ ] B · [Cohete táctico](es/espacio/cohete-tactico.md)
- [ ] B · [Escudo ablativo](es/espacio/escudo-ablativo.md)
- [ ] B · [Contenedor intermodal](es/transporte/contenedor.md)
- [ ] B · [Cohete R-7](es/espacio/r7.md)
- [ ] B · [Cara oculta de la Luna](es/espacio/luna-3.md)
- [ ] B · [Recuperación de una cápsula desde órbita](es/espacio/corona-recuperacion.md)
- [ ] B · [Satélite pasivo](es/espacio/satelite-pasivo.md)
- [ ] B · [Turbofán](es/transporte/turbofan.md)
- [ ] B · [Vuelo espacial tripulado](es/espacio/vuelo-tripulado.md)
- [ ] B · [Primer sobrevuelo de otro planeta](es/espacio/mariner-2.md)
- [ ] B · [Vehículo de reentrada](es/espacio/vehiculo-de-reentrada.md)

### Fase E114 · Posguerra y era atómica 17/26 · Transporte, exploración y espacio

27 artículos pendientes.

- [ ] B · [Motor cohete de hidrógeno líquido](es/espacio/motor-hidrogeno.md)
- [ ] B · [Motor de etapas segmentadas](es/espacio/motor-de-etapas-segmentadas.md)
- [ ] B · [Tren de alta velocidad](es/transporte/alta-velocidad.md)
- [ ] B · [Saturno V](es/espacio/saturno-v.md)
- [ ] B · [Alunizaje tripulado](es/espacio/alunizaje.md)
- [ ] B · [Estación espacial](es/espacio/estacion-espacial.md)
- [ ] B · [Primera sonda en órbita de otro planeta](es/espacio/mariner-9.md)
- [ ] B · [Mandos de vuelo electrónicos](es/transporte/mandos-electricos.md)
- [ ] B · [Motor reencendible](es/espacio/motor-reencendible.md)
- [ ] B · [Reentrada de precisión](es/espacio/reentrada-de-precision.md)
- [ ] B · [Transmisión digital de imagen](es/espacio/transmision-digital-de-imagen.md)
- [ ] B · [Comunicación militar protegida](es/espacio/comunicacion-militar-protegida.md)
- [ ] B · [Propulsante de alta energía](es/espacio/propulsante-de-alta-energia.md)
- [ ] B · [Transbordador espacial](es/espacio/transbordador.md)
- [ ] B · [Motor de combustión escalonada](es/espacio/motor-de-combustion-escalonada.md)

Entradas (C) pendientes: Cohete sonda, Asiento eyectable, Neumático radial, Primera foto de la Tierra desde el espacio, Radar de control aéreo, VOR, Turbohélice, Cohete de dos etapas, Carril continuo soldado, Ala en delta, Dirección asistida, Electrificación a 25 kV y 50 Hz.

### Fase E115 · Posguerra y era atómica 18/26 · Transporte, exploración y espacio

75 artículos pendientes.


Entradas (C) pendientes: Avión comercial a reacción, Regla del área, Zona de deformación programada, Ascenso al Everest, Frenos de disco, Misil Redstone, Misil balístico táctico, Puente atirantado moderno, Helicóptero de turbina, Misil Atlas, Motor rotativo, Motorización popular, Primer animal en órbita, Boeing 707, Cinturones de Van Allen, NASA, Registrador de vuelo, Satélite con células solares, Aerodeslizador, Avión cohete hipersónico, Buque civil nuclear, Buque metanero, Cinturón de tres puntos, Misil balístico de alcance medio, Motor transversal y tracción delantera, Primer impacto en la Luna, Reactor de corto radio, Satélite fotográfico, Avión de despegue vertical, Descenso a la fosa de las Marianas, Satélite meteorológico, Chimpancé en vuelo suborbital, Posicionamiento dinámico, Primer estadounidense en el espacio, Turbo en turismos, Órbita tripulada estadounidense, Primera mujer en el espacio, Sistema de información geográfica, Avión de Mach 3, Nave de varios tripulantes, Navegación Doppler orbital, Satélite de observación militar, Satélite geoestacionario, Cohete Protón, Nave Gemini, Primer paseo espacial, Primeras imágenes cercanas de Marte, Traje para actividad extravehicular, Acoplamiento en órbita, Computador de guiado del Apolo, Primer alunizaje suave, Superpetrolero, Inyección electrónica, Nave Soyuz, Inspección orbital, Portacontenedores celular, Primera órbita lunar tripulada, Reactor de pasillo único, Módulo lunar, Avión de fuselaje ancho, Detección de fogonazo, Primer aterrizaje en otro planeta, Vehículo robótico lunar, Vehículo lunar tripulado, Satélite de observación de la Tierra, Primer sobrevuelo de Júpiter, Skylab, Bimotor de fuselaje ancho, Acoplamiento internacional, Catalizador de tres vías, Aletas de punta de ala, Avión comercial supersónico, Primer laboratorio en Marte, Sonda lambda, Sonda solar.

### Fase E116 · Posguerra y era atómica 19/26 · Transporte, exploración y espacio · Construcción · Ciencia y medida

59 artículos pendientes.

- [ ] B · [Electrodinámica cuántica](es/fisica/electrodinamica-cuantica.md)
- [ ] B · [Reloj atómico de cesio](es/medicion/reloj-atomico.md)
- [ ] B · [ARN mensajero](es/biologia/arn-mensajero.md)
- [ ] B · [Modelo de quarks](es/fisica/quarks.md)
- [ ] B · [Unificación electrodébil](es/fisica/modelo-estandar.md)

Entradas (C) pendientes: Sondas Voyager, Vuelo de propulsión humana, Constelación de navegación, Frenos antibloqueo, Transferencia de carga, Lanzador europeo Ariane, Láser de alta energía, Airbag, Avión solar, TGV, Cabina de pantallas, Imágenes en color de Venus, Constelación de alerta, Globos en otra atmósfera, Interceptación cinética orbital, Vuelos bimotores transoceánicos, Accidente del Challenger, Bus CAN, Estación modular Mir, Sobrevuelo del cometa Halley, Vuelta al mundo sin repostar, Avión comercial de mandos electrónicos, Transbordador Burán, Tren pendular activo, Vehículo maniobrable, Convertiplano, Diésel de inyección directa, Cúpula geodésica, Planificación urbana, Método de los elementos finitos, Estructura tubular, Ósmosis inversa, Aislamiento sísmico de base, Cubiertas de malla de cables, Transporte metropolitano, Modelado de información de edificios, Teoría de categorías, Método de Montecarlo, Resonancia magnética nuclear, Pion, Holografía, Nucleosíntesis del Big Bang, Teoría del estado estacionario, Telescopio de 5 m, Predicción numérica del tiempo, Hélice alfa, Línea de 21 cm del hidrógeno, Potencial de acción, Dorsal mesoatlántica y su rift, Radar meteorológico, Fibra óptica con revestimiento, Secuencia de una proteína, Detección del neutrino, Microscopio confocal.

### Fase E117 · Posguerra y era atómica 20/26 · Ciencia y medida

71 artículos pendientes.


Entradas (C) pendientes: Nucleosíntesis estelar, Teoría BCS, Violación de la paridad, Curva de Keeling, Estructura tridimensional de una proteína, Replicación semiconservativa, Homínidos de Olduvai, Lentes progresivas, Máquina de medir por coordenadas, Láser de helio-neón, Sistema Internacional de Unidades, Lentes de contacto blandas, Regulación génica, Óptica no lineal, Efecto Josephson, Expansión del fondo oceánico, Fuentes cósmicas de rayos X, Reloj molecular, Bandas magnéticas del fondo marino, Caos determinista, Cuásares, Independencia de la hipótesis del continuo, Láser de CO2, Teorema de Bell, Fondo cósmico de microondas, Lógica difusa, Láser de colorante sintonizable, Testigos de hielo, Modelo climático global, Púlsares, Segundo atómico, Tectónica de placas, Teoría endosimbiótica, Neutrinos solares, Reloj de pulsera de cuarzo, Curvas de rotación planas, Enzimas de restricción, Láser de excímero, Transcriptasa inversa, NP-completitud, Primer candidato a agujero negro, Equilibrio puntuado, Reloj digital, UTC, Cromodinámica cuántica, Australopithecus afarensis, Quark encanto, Radiación de Hawking, Teselaciones aperiódicas, Geometría fractal, Oncogenes celulares, Selección a nivel del gen, Teorema de los cuatro colores, Arqueas, Lente gravitacional, Extinción por impacto, Inflación cósmica, Microscopio de efecto túnel, Entrelazamiento confirmado, Ratón transgénico, Bosones W y Z, Metro definido por la luz, Huella genética, Teoría de supercuerdas, Amplificación de pulso gorjeado, Microscopio de fuerza atómica, Pinzas ópticas, Superconductores de alta temperatura, Cristales fotónicos, Neutrinos de una supernova, Fusión fría.

### Fase E118 · Posguerra y era atómica 21/26 · Medicina

40 artículos pendientes.

- [ ] B · [Ensayo clínico aleatorizado](es/medicina/ensayo-aleatorizado.md)
- [ ] B · [Sanidad pública universal](es/medicina/sistema-nacional-salud.md)
- [ ] B · [Cultivo de virus en tejidos](es/medicina/cultivo-celular-virus.md)
- [ ] B · [Doble hélice del ADN](es/medicina/doble-helice.md)
- [ ] B · [Máquina corazón-pulmón](es/medicina/maquina-corazon-pulmon.md)
- [ ] B · [Código genético](es/medicina/codigo-genetico.md)
- [ ] B · [Tomografía computarizada](es/medicina/tomografia.md)
- [ ] B · [ADN recombinante](es/medicina/adn-recombinante.md)
- [ ] B · [Anticuerpos monoclonales](es/medicina/anticuerpos-monoclonales.md)
- [ ] B · [Secuenciación del ADN](es/medicina/secuenciacion.md)
- [ ] B · [PCR](es/medicina/pcr.md)

Entradas (C) pendientes: Fluoración del agua, Control epidemiológico, Prótesis y readaptación, Quimioterapia del cáncer, Desfibrilador, Cortisona, Organización Mundial de la Salud, Prótesis mioeléctrica, Lente intraocular, Gammagrafía, Tabaco y cáncer de pulmón, Clorpromazina, Ventilación con presión positiva, Evacuación por helicóptero, Unidad de cuidados intensivos, Trasplante renal, Cirugía especializada, Dentífrico con flúor, Vacuna de la poliomielitis, Ecografía médica, Trasplante de médula ósea, Autoanalizador, Endoscopio de fibra óptica, Antibióticos de amplio espectro, Antígenos de histocompatibilidad, Marcapasos implantable, Radioinmunoensayo, Anticonceptivo oral, Benzodiacepinas.

### Fase E119 · Posguerra y era atómica 22/26 · Medicina · Guerra y defensa

52 artículos pendientes.

- [ ] B · [Propulsión diésel](es/militar/propulsion-diesel.md)
- [ ] B · [Transporte blindado](es/militar/transporte-blindado.md)
- [ ] B · [Misil tierra-aire](es/militar/misil-tierra-aire.md)
- [ ] B · [Submarino nuclear](es/militar/submarino-nuclear.md)
- [ ] B · [Misil balístico intercontinental](es/militar/misil-intercontinental.md)
- [ ] B · [Cañón de ánima lisa](es/militar/canon-de-anima-lisa.md)
- [ ] B · [Misil balístico de lanzamiento submarino](es/militar/misil-submarino.md)

Entradas (C) pendientes: Gonadotropina coriónica medible, Reanimación cardiopulmonar, Válvula cardíaca artificial, Implante coclear, Tragedia de la talidomida, Vacuna oral de la polio, Prótesis total de cadera, Trasplante de hígado, Vacuna del sarampión, Betabloqueantes, Atención estructurada, Erradicación de endemias, Implante de titanio, Bypass coronario, Levodopa, Trasplante de corazón, Rehabilitación intensiva, Rehidratación oral, Cadena de evacuación escalonada, ELISA, Glucómetro, Imagen por resonancia magnética, Cirugía asistida por imagen, Pulsioxímetro, Ciclosporina, Estatinas, Farmacología dirigida, Test de embarazo doméstico, Angioplastia con balón, Biología molecular aplicada, Fecundación in vitro, Erradicación de la viruela, Corazón artificial, Helicobacter pylori, Insulina humana recombinante, Priones, Virus de la inmunodeficiencia humana, Control de hemorragias en el punto, Vigilancia epidemiológica, Stent coronario, Vacuna recombinante, Cirugía laparoscópica, Diagnóstico por PCR, Inhibidores de la recaptación de serotonina, Programas de apoyo continuado.

### Fase E120 · Posguerra y era atómica 23/26 · Guerra y defensa

37 artículos pendientes.

- [ ] B · [Casco de bloques](es/militar/casco-de-bloques.md)
- [ ] B · [Vehículo de combate de infantería](es/militar/vehiculo-de-combate-de-infanteria.md)
- [ ] B · [Sonar remolcado](es/militar/sonar-remolcado.md)
- [ ] B · [Turbina de gas naval](es/militar/turbina-de-gas-naval.md)
- [ ] B · [Geometría variable](es/militar/geometria-variable.md)
- [ ] B · [Ojivas múltiples independientes](es/militar/ojivas-multiples.md)
- [ ] B · [Postcombustión eficiente](es/militar/postcombustion-eficiente.md)
- [ ] B · [Chaleco de aramida](es/militar/chaleco-antibalas.md)
- [ ] B · [Lanzamiento vertical](es/militar/lanzamiento-vertical.md)
- [ ] B · [Casco de firma reducida](es/militar/casco-de-firma-reducida.md)
- [ ] B · [Logística informatizada](es/militar/logistica-informatizada.md)
- [ ] B · [Plataforma modular](es/militar/plataforma-modular.md)

Entradas (C) pendientes: Avión de alerta temprana, Guerra irregular, AK-47, Apoyo aéreo cercano, Dragado mecánico, Guerra en selva, Lanzacohetes múltiple, Seguridad de las comunicaciones, Cabeza biológica, Cubierta angulada y catapulta, Detección por papel reactivo, Helicóptero de transporte, Sonar de casco, Bombardero a reacción, Represalia masiva, Casco hidrodinámico, Caza supersónico, Crucero lanzamisiles, Defensa civil, Misil anticarro filoguiado, Proyección aeronaval, Reabastecimiento en vuelo, Superportaaviones, Misil aire-aire infrarrojo, Artillería autopropulsada.

### Fase E121 · Posguerra y era atómica 24/26 · Guerra y defensa

75 artículos pendientes.


Entradas (C) pendientes: Bomba planeadora, Desminado mecanizado, Misil antibuque, Patrulla con sonoboyas, Profilaxis masiva, Puente de asalto mecanizado, Tren logístico de escuadra, Lancha lanzamisiles, Asalto vertical, Carro de combate principal, Cazabombardero polivalente, Contrainsurgencia poblacional, Defensa elástica en profundidad, Dron de reconocimiento, Montaje automático, Reconocimiento desde órbita, Satélite de reconocimiento, Sobrepresión en vehículo, Submarino nuclear lanzamisiles, Transporte estratégico, Helicóptero antisubmarino, Portaaviones nuclear, Portahelicópteros de asalto, Carro de combate principal, Operaciones especiales permanentes, Respuesta flexible, Obús autopropulsado, Bombardero supersónico, Absorción de radar, Misil de guía radárica, Arco de poleas, Helicóptero de ataque, Guerra en desierto, Bomba guiada por láser, Capacidad de segundo golpe, Cohete de largo alcance, Disuasión submarina, Doctrina naval integrada, Agente binario, Antiaérea móvil, Blindaje compuesto, Equipo individual integrado, Fragata antisubmarina, Guía semiautomática, Caza de minas por sonar, Supresión de defensas, Ala embarcada polivalente, Caza polivalente, Transporte de gran capacidad, Batería antimisil de teatro, Espectrometría de campaña, Ingeniería de asalto, Munición de energía cinética, Avión de alerta y control, Avión de apoyo cercano, Buque de apoyo polivalente, Descontaminación de campaña, Carro con blindaje compuesto, Apoyo espacial a la fuerza, Buque de asalto polivalente, Estabilidad estratégica, Misil de largo alcance, Patrulla con proceso digital, Portaaviones ligero de despegue corto, Rotor rígido, Vacuna de respuesta rápida, Avión furtivo, Batalla aeroterrestre, Blindaje reactivo, Crucero lanzamisiles, Proceso de señal digital, Buque de defensa aérea en red, Misil de crucero de guiado por terreno, Acción directa de precisión, Caza de superioridad.

### Fase E122 · Posguerra y era atómica 25/26 · Guerra y defensa · Sociedad, cultura y música

33 artículos pendientes.

- [ ] B · [Banca de inversión](es/sociedad/banca-de-inversion.md)
- [ ] B · [Complejo científico-militar](es/sociedad/complejo-cientifico-militar.md)
- [ ] B · [Administración de bienestar](es/politica/administracion-de-bienestar.md)
- [ ] B · [Agencia de proyectos avanzados](es/sociedad/agencia-de-proyectos-avanzados.md)
- [ ] B · [Impuesto sobre el valor añadido](es/sociedad/impuesto-sobre-el-valor-anadido.md)
- [ ] B · [Propaganda televisada](es/politica/propaganda-televisada.md)
- [ ] B · [Universidad de masas](es/sociedad/universidad-de-masas.md)
- [ ] B · [Diplomacia pública](es/politica/diplomacia-publica.md)
- [ ] B · [Banca internacional](es/sociedad/banca-internacional.md)
- [ ] B · [Administración descentralizada](es/politica/administracion-descentralizada.md)
- [ ] B · [Administración tributaria informatizada](es/sociedad/administracion-tributaria-informatizada.md)
- [ ] B · [Formación continua](es/sociedad/formacion-continua.md)
- [ ] B · [Investigación público-privada](es/sociedad/investigacion-publico-privada.md)

Entradas (C) pendientes: Lanzador modular, Defensa de punto, Dispara y olvida, Misil de crucero embarcado, Submarino silencioso, Bombardero de firma reducida, Asignación centralizada, Acuerdos arancelarios, Alta fidelidad, Diplomacia cultural, Disco de larga duración, Estado de bienestar, Guerra psicológica, Orden público de posguerra, Reconversión de posguerra, Sistema de partidos estable, Tarjeta de crédito, Caja de suspensión acústica, Altavoz electrostático, Amplificador conmutado.

### Fase E123 · Posguerra y era atómica 26/26 · Sociedad, cultura y música

30 artículos pendientes.


Entradas (C) pendientes: Auriculares estéreo de alta fidelidad, Acuerdos de suministro, Amplificador de audio a transistores, Igualdad ante la ley, Planificación sectorial, Guerra política, Micrófono electret, Casete compacto, Sintetizador modular, Zona de libre comercio, Reducción de ruido Dolby, Cajero automático, Grabación digital de audio, Síntesis por modulación de frecuencia, Campeones nacionales, Representación proporcional consolidada, Servicios universales, Policía de proximidad, Valoración de opciones, Derechos de minorías, Mercado de derivados, Planificación asistida por cálculo, Reserva profesional, Sonido envolvente en cine, Sondeo de opinión pública, Diversificación de proveedores, Micrófono MEMS, Altavoces de neodimio, Influencia mediante ayuda exterior, Auriculares con cancelación de ruido.

## Bloque 11 · Era digital

### Fase E124 · Era digital 1/14 · Piedra, fuego y subsistencia · Materiales, metales y química

36 artículos pendientes.

- [ ] A · [Compuestos de matriz cerámica](es/industria/compuestos-de-matriz-ceramica.md)
- [ ] B · [Materiales compuestos avanzados](es/industria/materiales-compuestos-avanzados.md)
- [ ] B · [Flerovio (Fl)](es/quimica/elemento-flerovio.md)
- [ ] B · [Fabricación integrada](es/industria/fabricacion-integrada.md)
- [ ] B · [Química verde](es/industria/quimica-verde.md)
- [ ] B · [Fabricación aditiva](es/industria/fabricacion-aditiva.md)
- [ ] B · [Síntesis dirigida](es/industria/sintesis-dirigida.md)
- [ ] B · [Metamateriales estructurales](es/industria/metamateriales-estructurales.md)

Entradas (C) pendientes: Agricultura de precisión, Arroz dorado, Carne cultivada, Célula robotizada, Nanotubos de carbono, Química combinatoria, Darmstatio (Ds), Madera contralaminada, Recuperación asistida, Roentgenio (Rg), Fusión selectiva por láser, Copernicio (Cn), Redes metalorgánicas (MOF), Livermorio (Lv), Química clic, Moscovio (Mc), Aleaciones de alta entropía, Grafeno, Nihonio (Nh), Oganesón (Og), Planta automatizada, Vidrio reforzado por intercambio iónico, Células solares de perovskita, Extracción de tierras raras, Teneso (Ts), Planta autónoma, Acero con hidrógeno, Reciclado estratégico.

### Fase E125 · Era digital 2/14 · Energía y electricidad

37 artículos pendientes.

- [ ] A · [Enlace de banda ancha](es/electricidad/enlace-de-banda-ancha.md)
- [ ] A · [Malla resistente](es/electricidad/malla-resistente.md)
- [ ] B · [Reactor de seguridad pasiva](es/nuclear/reactor-de-seguridad-pasiva.md)
- [ ] B · [Batería de iones de litio](es/energia/bateria-litio.md)
- [ ] B · [Telefonía móvil digital GSM](es/electricidad/gsm.md)
- [ ] B · [LED azul](es/electricidad/led-azul.md)
- [ ] B · [Renovable a escala](es/electricidad/renovable-a-escala.md)

Entradas (C) pendientes: Inversor fotovoltaico conectado a red, Perforación horizontal con fracturación, Fusión controlada de deuterio y tritio, Parque eólico marino, Parque eólico marino, Radio definida por software, Turbocódigos, CDMA, Radio digital DAB, Cátodo de ferrofosfato, MIMO, Dieciséis megavatios de fusión, Televisor de plasma, Televisión digital, Almacén geológico profundo, Televisor LCD con retroiluminación LED, Reactor de vida de casco, Separación por láser, Vigilancia continua, Proyecto ITER, Custodia distribuida, Accidente de Fukushima, Stellarator optimizado, Batería a escala de red, Reactores de tercera generación, Red inteligente, Reactores modulares pequeños, Ganancia neta en fusión inercial, Célula tándem de perovskita y silicio, Geotermia mejorada.

### Fase E126 · Era digital 3/14 · Electrónica, información y comunicación

12 artículos pendientes.

- [ ] A · [World Wide Web](es/electronica/web.md)
- [ ] A · [GPS operativo](es/electronica/gps.md)
- [ ] A · [Computación distribuida](es/electronica/computacion-distribuida.md)
- [ ] A · [Aprendizaje profundo en GPU](es/electronica/alexnet.md)
- [ ] B · [Interconexión abierta](es/electronica/interconexion-abierta.md)
- [ ] B · [Linux](es/electronica/linux.md)
- [ ] B · [Almacén de datos](es/electronica/almacen-de-datos.md)
- [ ] B · [Bus PCI](es/electronica/bus-pci.md)
- [ ] B · [OpenGL](es/electronica/opengl.md)
- [ ] B · [PowerPC](es/electronica/powerpc.md)
- [ ] B · [Intel Pentium](es/electronica/pentium.md)
- [ ] B · [MPEG-1 y MP3](es/electronica/mpeg.md)

### Fase E127 · Era digital 4/14 · Electrónica, información y comunicación

18 artículos pendientes.

- [ ] B · [Navegador gráfico](es/electronica/navegador-grafico.md)
- [ ] B · [Barrido electrónico activo](es/electronica/barrido-electronico-activo.md)
- [ ] B · [Guiado por satélite](es/electronica/guiado-por-satelite.md)
- [ ] B · [Java](es/electronica/java.md)
- [ ] B · [JavaScript](es/electronica/javascript.md)
- [ ] B · [Pentium Pro](es/electronica/pentium-pro.md)
- [ ] B · [SSL/TLS](es/electronica/ssl.md)
- [ ] B · [3dfx Voodoo](es/electronica/voodoo.md)
- [ ] B · [Computación paralela](es/electronica/computacion-paralela.md)
- [ ] B · [Pentium II](es/electronica/pentium-ii.md)
- [ ] B · [Detección de intrusiones](es/electronica/deteccion-de-intrusiones.md)
- [ ] B · [Procesador gráfico (GPU)](es/electronica/gpu.md)
- [ ] B · [DDR SDRAM](es/electronica/ddr-sdram.md)
- [ ] B · [Imagen multiespectral](es/electronica/imagen-multiespectral.md)
- [ ] B · [Medios en red](es/comunicacion/medios-en-red.md)
- [ ] B · [Red de banda ancha](es/electronica/red-de-banda-ancha.md)
- [ ] B · [Sombreadores programables](es/electronica/sombreadores.md)
- [ ] B · [Telefonía 3G](es/electronica/telefonia-3g.md)

### Fase E128 · Era digital 5/14 · Electrónica, información y comunicación

24 artículos pendientes.

- [ ] B · [MapReduce](es/electronica/mapreduce.md)
- [ ] B · [Redes sociales masivas](es/electronica/redes-sociales.md)
- [ ] B · [ARM Cortex-A8](es/electronica/cortex-a8.md)
- [ ] B · [Computación en la nube](es/electronica/computacion-nube.md)
- [ ] B · [CUDA](es/electronica/cuda.md)
- [ ] B · [Guiado híbrido](es/electronica/guiado-hibrido.md)
- [ ] B · [Persistencia en red ajena](es/electronica/persistencia-en-red-ajena.md)
- [ ] B · [Radar multifunción](es/electronica/radar-multifuncion.md)
- [ ] B · [Respuesta automatizada](es/electronica/respuesta-automatizada.md)
- [ ] B · [ARM de 64 bits](es/electronica/armv8.md)
- [ ] B · [Cifrado homomórfico](es/electronica/cifrado-homomorfico.md)
- [ ] B · [Red definida por software](es/electronica/red-definida-por-software.md)
- [ ] B · [Imagen hiperespectral](es/electronica/imagen-hiperespectral.md)
- [ ] B · [Transformer](es/electronica/transformer.md)
- [ ] B · [Computación de alto rendimiento](es/electronica/computacion-de-alto-rendimiento.md)
- [ ] B · [Grandes modelos de lenguaje](es/electronica/modelo-lenguaje.md)

Entradas (C) pendientes: Haskell, Motorola 68040, Obleas de 200 mm, Retoque fotográfico digital, Windows 3.0, AMD Am386, ARM6, Aceleradora de Windows.

### Fase E129 · Era digital 6/14 · Electrónica, información y comunicación

75 artículos pendientes.


Entradas (C) pendientes: Carburo de silicio para potencia, PGP, Perímetro reforzado, Python, Unicode, Unidad de estado sólido, Cobertura de archivo consolidada, Cyrix 486, DEC Alpha, Intel 486DX2, JPEG, Mensaje corto SMS, SDRAM, UTF-8, DHCP, Doom, Funciones resumen SHA, Fusión automatizada de fuentes, Intrusión dirigida a objetivos, Páginas dinámicas CGI, R, Sensor de imagen CMOS, Windows NT, ARM7TDMI, Algoritmo de Shor, Auditoría interna sistemática, Contramedidas adaptativas, Cookies, Código QR, Patrones de diseño, PlayStation, Tarjetas de memoria flash, Desinformación en medios electrónicos, DirectX, FireWire, Interceptación de banda ancha, Interceptor de fase media, Largometraje de animación por ordenador, Multiplexación densa por longitud de onda, MySQL, Máquinas de vectores de soporte, NVIDIA NV1, PHP, Revisión periódica de habilitaciones, Ruby, Servidor Apache, Voz sobre IP, Wiki, Windows 95, AMD K5, ATI Rage, CSS, DVD, Mando en red, Microcontroladores AVR, PostgreSQL, StrongARM, USB 1.0, AMD K6, Deep Blue, Instrucciones MMX, Interconexiones de cobre, Juegos multijugador masivos, LSTM, Puerto AGP, RIVA 128, Tinta electrónica, UML, Wi-Fi, Análisis distribuido de claves, Buscador por enlaces, Celeron, Explotación dirigida, IPv6, Motores de juego reutilizables.

### Fase E130 · Era digital 7/14 · Electrónica, información y comunicación

75 artículos pendientes.


Entradas (C) pendientes: RIVA TNT, Rastreo de fuentes en red, Transistor FinFET, Voodoo2 y SLI, XML, Xeon, ADSL, AMD Athlon, Bluetooth, Compilación en tiempo de ejecución, Pentium III, Programación extrema y pruebas primero, Redes entre pares, Virtualización de x86, ATI Radeon, C#, GeForce 2, Imagen multiespectral de reconocimiento, Memoria USB, Pentium 4, SQLite, Transmeta Crusoe, USB 2.0, Cifrado AES, Integración y despliegue continuos, Itanium, JSON, Mac OS X, Metodologías ágiles, Obleas de 300 mm, Supervisión del tráfico interno, Wikipedia, Windows XP, Cine digital, Multihilo simultáneo, Radeon 9700, Acceso persistente a redes ajenas, DDR2, H.264, HDMI, LLVM, PCI Express, Pentium M, PowerPC 970, Red de colaboradores civiles, Serial ATA, Silicio tensado, x86-64, Escucha de tráfico digital, GDDR3, GeForce 6, Litografía de inmersión, Simulación distribuida, AJAX, Arduino, Git, Grabación magnética perpendicular, Pantalla multitáctil capacitiva proyectada, Procesadores multinúcleo, Puntería automática, Vídeo en línea, Blu-ray, GeForce 8800, Google Web Toolkit, Intel Core 2, LPDDR, Procesador Cell, Bases de datos NoSQL, DDR3, Dieléctrico de alto k y puerta metálica, GPU para cálculo científico, Teléfono inteligente táctil, Alojamiento de código colaborativo, Android, Datos masivos.

### Fase E131 · Era digital 8/14 · Electrónica, información y comunicación

75 artículos pendientes.


Entradas (C) pendientes: Intel Atom, Intel Core i7 (Nehalem), Qualcomm Snapdragon, Tienda de aplicaciones, USB 3.0, Bitcoin, Go, ImageNet, Node.js, OpenCL, Telefonía 4G LTE, Análisis de datos masivos, Ataque electrónico dirigido, Identidad digital de cobertura, Nitruro de galio para potencia, RISC-V, Sistema en chip para móviles, Vehículo submarino no tripulado, FinFET en producción, IBM Watson, NVMe, Sandy Bridge, Thunderbolt, WebGL, Análisis masivo, Campaña de intrusión estratégica, Desinformación en red, Detección de anomalías internas, Detección de sumergibles desde órbita, Fuentes abiertas a gran escala, Fusión multidominio, Intrusión por la cadena de suministro, Protección de infraestructura crítica, Raspberry Pi, Segmentación estricta, Superordenador con GPU, TypeScript, Xeon Phi, Apple A7, Contenedores de software, Contenedores de software, Marcos de interfaz web, Memoria de gran ancho de banda (HBM), NAND 3D, Vectores de palabras, Cifrado de extremo a extremo generalizado, DDR4, Mecanismo de atención, Orquestación de contenedores, Redes generativas antagónicas, Swift, USB-C, Acceso de mínimo privilegio, Bibliotecas de aprendizaje profundo, Cifrado web generalizado, Contratos inteligentes en cadena de bloques, Medios personalizados, Memoria 3D XPoint (Optane), Redes residuales, Rust 1.0, AlphaGo, Negación de la red eléctrica, Tensor Processing Unit, Visores de realidad virtual de consumo, Vulkan, AMD EPYC, AMD Ryzen (Zen), AlphaZero, Núcleos tensoriales, BERT, GDDR6, GeForce RTX 20, Imagen persistente de revisita rápida, Interrupción de servicios esenciales, Procesadores ARM para servidores.

### Fase E132 · Era digital 9/14 · Electrónica, información y comunicación · Transporte, exploración y espacio

50 artículos pendientes.

- [ ] B · [Telescopio espacial](es/espacio/telescopio-espacial.md)
- [ ] B · [Sensores inerciales microelectromecánicos](es/transporte/giroscopo-mems.md)
- [ ] B · [Cohete de almacenamiento prolongado](es/espacio/cohete-de-almacenamiento-prolongado.md)
- [ ] B · [Constelación de órbita baja](es/espacio/constelacion-de-orbita-baja.md)
- [ ] B · [Radar de apertura sintética orbital](es/espacio/radar-de-apertura-sintetica-orbital.md)
- [ ] B · [Avión comercial de materiales compuestos](es/transporte/materiales-compuestos-avion.md)
- [ ] B · [Propulsante insensible](es/espacio/propulsante-insensible.md)

Entradas (C) pendientes: Trazado de rayos en tiempo real, Chiplets, Compute Express Link, GPT-2, Litografía ultravioleta extrema, Telefonía 5G, Ventaja cuántica experimental, Wi-Fi 6 y 7, AlphaFold 2, Análisis criptográfico de nueva generación, Apple M1, Arquitectura de confianza cero, DDR5, GPT-3, GPU de centro de datos para IA, Gemelo digital, Modelos de difusión, Red de contactos digitales, Superordenador ARM, Tratamiento en tiempo real, Aprendizaje por refuerzo con preferencias humanas, Asistentes conversacionales generativos, Campaña de acceso sostenido, ChatGPT, Generación de imágenes desde texto, Generación de imágenes desde texto abierta, NVIDIA H100 (Hopper), Transistor de puerta envolvente, Modelos multimodales, Apple M4, Campaña sostenida, Escucha de espectro completo, GDDR7, Modelos de razonamiento, NVIDIA Blackwell, Navegación sin satélite, Agentes de IA, DDR6 en desarrollo, Análisis asistido por modelos, Desinformación automatizada, Dominio del espectro, Mando asistido, Radar fotónico.

### Fase E133 · Era digital 10/14 · Transporte, exploración y espacio

68 artículos pendientes.

- [ ] B · [Cohete orbital reutilizable](es/espacio/cohete-reutilizable.md)
- [ ] B · [Constelación de revisita rápida](es/espacio/constelacion-de-revisita-rapida.md)

Entradas (C) pendientes: Cartografía radar de Venus, Navegador para automóvil, Resolución submétrica, Señal militar cifrada, Alta velocidad española, Túnel del Canal de la Mancha, Control de estabilidad, Observatorio solar SOHO, Sonda en órbita de Júpiter, Diagnóstico a bordo, Automóvil híbrido en serie, Cartografía global de Marte, Conducto común, Vehículo robótico en Marte, Estación Espacial Internacional, Propulsión iónica interplanetaria, Navegación GPS civil precisa, Ocupación permanente del espacio, Seguimiento en fase de ascenso, Identificación automática de buques, Vuelo tripulado chino, Primer vuelo espacial privado tripulado, Sonda en órbita de Saturno, Tren de levitación magnética comercial, Arma de energía dirigida de teatro, Mapas en línea, Perturbación de satélites, Precisión centimétrica, Vehículo autónomo en campo abierto, Avión de dos pisos, Servicio en órbita, Agua en la Luna, Automóvil eléctrico de iones de litio, Dron cuadricóptero de consumo, Eléctrico de gran serie, Lanzador de bajo coste, Muestras de un asteroide, Vela solar, Laboratorio móvil en Marte, Red de carga rápida, Aterrizaje en un cometa, Automóvil de hidrógeno de serie, Enlace óptico entre satélites, Reentrada hipersónica planeadora, Récord de velocidad ferroviaria, Sobrevuelo de Plutón, Micromovilidad compartida, Lanzador pesado reutilizable, Seguimiento de trayectoria completa, Sonda solar Parker, Tren de pila de combustible, Alunizaje en la cara oculta, Megaconstelación de satélites, Cápsula tripulada comercial, Energía dirigida embarcada, Navegación resistente a interferencia, Taxi sin conductor, Primer vuelo con motor en otro planeta, Telescopio espacial James Webb, Desvío de un asteroide, Vuelo lunar del SLS, Alunizaje cerca del polo sur, Muestra del asteroide Bennu, Captura del propulsor de Starship, Lanzador totalmente reutilizable, Negación orbital sostenida.

### Fase E134 · Era digital 11/14 · Transporte, exploración y espacio · Construcción · Ciencia y medida · Medicina

50 artículos pendientes.

- [ ] A · [Planeta en torno a una estrella de tipo solar](es/astronomia/exoplaneta.md)
- [ ] B · [Células madre embrionarias humanas](es/biologia/celulas-madre-embrionarias.md)
- [ ] B · [Secuenciación masiva en paralelo](es/biologia/secuenciacion-masiva.md)
- [ ] B · [Genoma humano](es/medicina/genoma-humano.md)
- [ ] B · [Medicina de precisión](es/medicina/medicina-de-precision.md)
- [ ] B · [Edición genética CRISPR-Cas9](es/medicina/crispr.md)

Entradas (C) pendientes: Motor de flujo completo, Repostaje orbital, Ciudad eficiente, Mayor central hidroeléctrica, Edificio de 828 m, Ciudad instrumentada, Óptica adaptativa, Anisotropías del fondo cósmico, Telescopio de espejo segmentado, Homo antecessor, Microscopía de superresolución, Condensado de Bose-Einstein, Demostración del último teorema de Fermat, Quark cima, Expansión acelerada del universo, Expansión acelerada del universo, Interferencia por ARN, Oscilación de neutrinos, Peine de frecuencias ópticas, Metamateriales de índice negativo, Pulsos de attosegundos, Reloj óptico, Demostración de la conjetura de Poincaré, Tiktaalik, Células pluripotentes inducidas, Gran Colisionador de Hadrones, Telescopio espacial Kepler, Célula con genoma sintético, Denisovanos, Genoma neandertal, Bosón de Higgs, Criomicroscopía electrónica de alta resolución, Misión Gaia, Ondas gravitacionales, Fusión de estrellas de neutrones, Imagen de un agujero negro, Unidades definidas por constantes, Fondo de ondas gravitacionales, Biología sintética, Corrección de errores bajo el umbral, Cirugía refractiva con láser, Evacuación aérea estratégica, Resonancia funcional, Terapia génica.

### Fase E135 · Era digital 12/14 · Medicina · Guerra y defensa

49 artículos pendientes.

- [ ] B · [Propulsión integrada eléctrica](es/militar/propulsion-integrada-electrica.md)
- [ ] B · [Red de vigilancia submarina](es/militar/red-de-vigilancia-submarina.md)
- [ ] B · [Ala adaptativa](es/militar/ala-adaptativa.md)
- [ ] B · [Casco modular](es/militar/casco-modular.md)
- [ ] B · [Soldado en red](es/militar/soldado-en-red.md)
- [ ] B · [Vehículo en red](es/militar/vehiculo-en-red.md)
- [ ] B · [Ciberarma industrial](es/militar/ciberarma.md)
- [ ] B · [Motor de ciclo variable](es/militar/motor-de-ciclo-variable.md)

Entradas (C) pendientes: Prótesis avanzadas, Fármacos de síntesis dirigida, Clonación de un mamífero adulto, Terapia antirretroviral combinada, Genómica aplicada, Cirugía robótica, Terapia dirigida contra el cáncer, Soporte vital de combate, Respuesta rápida a brotes, Vacuna del papiloma humano, Exoma clínico, Organoides, Atención integrada, Erradicación de la peste bovina, Inmunoterapia de puntos de control, Evacuación con soporte en ruta, Terapias biológicas, Rehabilitación asistida, Secuenciación por nanoporos, Biopsia líquida, Agonistas de GLP-1, Semaglutida, Terapia CAR-T, Biomedicina computacional, Vacuna contra el ébola, Vacunas de ARN mensajero, Nirmatrelvir (Paxlovid), Sanidad preventiva de datos, Xenotrasplante de corazón de cerdo, Anticuerpos contra el amiloide, Primera terapia CRISPR aprobada, Vigilancia genómica de patógenos, Soporte vital prolongado, Configuración continua, Dron de vigilancia persistente, Estatorreactor de combustión supersónica, Guerra de la información, Munición guiada de artillería, Munición naval guiada, Campaña de precisión, Guerra urbana.

### Fase E136 · Era digital 13/14 · Guerra y defensa

71 artículos pendientes.


Entradas (C) pendientes: Control del mar en red, Dependencia orbital reconocida, Detección a distancia, Estabilización, Movilidad asistida, Fragata furtiva, Bomba guiada por GPS, Contramedidas no tripuladas, Misil de alta maniobrabilidad, Protección permeable ligera, Puente aéreo integrado, Ataque por el techo, Cohete guiado de saturación, Desembarco desde el horizonte, Protección activa, Sostenimiento expedicionario, Dron armado, Ataque en profundidad desde el mar, Munición de ataque directo, Propulsión independiente del aire, Catapulta electromagnética, Caza de baja observabilidad, Defensa en capas, Maniobra distribuida, Operaciones de bajo perfil, Operaciones en el ciberespacio, Producción de vacuna a escala, Vehículo resistente a minas, Gestión de firma completa, Asesoramiento y capacitación, Cañón de largo alcance, Detección biológica rápida, Disuasión integrada, Logística predictiva, Patrulla no tripulada, Propulsión híbrida, Defensa contra cohetes de corto alcance, Artillería de apoyo de largo alcance, Negación de área aérea, Resiliencia orbital, Detección multiestática, Dron táctico de bajo coste, Combate subterráneo, Ingeniería robotizada, Negación de área marítima, Plataforma de ataque de largo alcance, Contracarro de infantería ligera, Defensa activa en red, Fuego de precisión en profundidad, Misil antibuque de largo alcance, Misil de red, Munición merodeadora, Protección integrada, Protección multicapa, Rotor compuesto de alta velocidad, Planeador hipersónico, Barrido autónomo, Logística naval distribuida, Plataforma de respuesta en semanas, Asalto distribuido, Combate multidominio, Defensa contra saturación, Enjambre coordinado, Fuerzas integradas multidominio, Casco compuesto, Configuración sin cola, Equipo asistido, Propulsión silenciosa, Submarino no tripulado, Vehículo opcionalmente tripulado, Vigilancia ambiental continua.

### Fase E137 · Era digital 14/14 · Sociedad, cultura y música

41 artículos pendientes.

- [ ] B · [Administración informatizada](es/politica/administracion-informatizada.md)
- [ ] B · [Cadena de valor global](es/sociedad/cadena-de-valor-global.md)
- [ ] B · [Banca electrónica](es/sociedad/banca-electronica.md)
- [ ] B · [Fiscalidad internacional](es/sociedad/fiscalidad-internacional.md)
- [ ] B · [Administración digital](es/politica/administracion-digital.md)
- [ ] B · [Educación digital](es/sociedad/educacion-digital.md)
- [ ] B · [Influencia en redes](es/politica/influencia-en-redes.md)

Entradas (C) pendientes: Financiación regulada de partidos, Gestión de concentraciones masivas, Planificación indicativa, Comercio electrónico, Mercado electrónico, Política de innovación, Renta y transferencias, Reproductor digital portátil, Comunicación política segmentada, Movilización selectiva, Protección de datos personales, Influencia en foros multilaterales, Reservas críticas, Música en streaming, Orden público con medios técnicos, Comercio digital, Corredores logísticos, Negociación algorítmica, Red internacional de investigación, Audio por objetos, Pagos instantáneos, Participación digital, Servicios digitales, Autonomía estratégica, Comunicación política automatizada, Derechos digitales, Resiliencia civil, Cadena de suministro segura, Fiscalidad de datos, Influencia automatizada, Influencia exterior en red, Comercio resiliente, Administración basada en datos, Gestión de crisis internas.
