#!/usr/bin/env python3
"""Importa el árbol tecnológico de Blue Marble Crisis a tecnologias/40-bmc-*.tt, cosido con el árbol propio.

    python tools/importar_bmc.py RUTA/A/BlueMarbleCrisis/game/data/tech/tech_tree.json

Qué hace
  · Trae las líneas de desarrollo (generaciones), las aplicaciones y las acciones de gobierno. No trae las
    «mejoras» (seguridad, custodia, rendimiento…), que son variantes de juego, ni nada posterior a este año.
  · Coloca cada familia como subámbito DENTRO del ámbito propio correspondiente (DOMAIN, FAMILY_DOMAIN);
    solo crea ámbitos para lo que no existía (defensa NBQ, industria, doctrinas, inteligencia, política).
  · FUSE: si un nodo del juego es el mismo avance que uno propio, no se duplica: se usa el propio, que además
    hereda los requisitos del juego (líneas «+ id | …»).
  · FAMILY_TECH: cada generación pide el avance técnico propio más reciente de su familia que sea posterior a
    la generación anterior (enlaces juego → propio).
  · FAMILY_USE: avances propios que pasan a pedir la última generación anterior de una familia (propio → juego).
Las fechas son las del juego (orientativas, con ~).
"""
import json, re, sys, datetime, collections
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
NEW = {'nbq': ('nbq', 'Defensa NBQ', '#8fb04f'), 'industria': ('industria', 'Industria', '#b8804f'),
       'doctrinas': ('doctrinas', 'Doctrinas militares', '#a08070'), 'inteligencia': ('inteligencia', 'Inteligencia y contrainteligencia', '#7f7fa0'),
       'politica': ('politica', 'Política y sociedad', '#a07f5f')}
DOMAIN = {'tierra': 'militar', 'mar': 'militar', 'aire': 'militar', 'espacio': 'espacio', 'nuclear': 'nuclear', 'nbq': 'nbq',
          'electronica': 'electronica', 'informatica': 'electronica', 'industria': 'industria', 'economia': 'sociedad',
          'sociedad': 'politica', 'medicina': 'medicina', 'doctrina_tierra': 'doctrinas', 'doctrina_mar': 'doctrinas',
          'doctrina_aire': 'doctrinas', 'doctrina_espacio': 'doctrinas', 'inteligencia': 'inteligencia',
          'contrainteligencia': 'inteligencia', 'politica': 'politica'}
FAMILY_DOMAIN = {'ind_energia': 'electricidad', 'ele_radio': 'electricidad', 'soc_sanidad': 'medicina', 'bio_biotecnologia': 'biologia',
                 'soc_medios': 'comunicacion', 'soc_urbanismo': 'construccion', 'soc_investigacion': 'sociedad', 'soc_educacion': 'sociedad',
                 'doc_ciber': 'doctrinas'}
ANCHOR = {'tierra': 'fusil-lebel', 'mar': 'casco-acero', 'aire': 'planeador', 'espacio': 'ecuacion-cohete', 'nuclear': 'fision', 'nbq': 'gas-cloro',
          'electronica': 'radiotelegrafia', 'informatica': 'tabuladora', 'industria': 'convertidor-bessemer', 'economia': 'banco-central',
          'sociedad': 'enciclopedia-diderot', 'medicina': 'antisepsia', 'doctrina_tierra': 'contramarcha', 'doctrina_mar': 'navio-linea',
          'doctrina_aire': 'globo', 'doctrina_espacio': 'ecuacion-cohete', 'inteligencia': 'telegrafo-electrico', 'contrainteligencia': 'telegrafo-electrico', 'politica': 'codigo-leyes'}

# Nodo del juego -> avance propio (o nodo del juego) que es el mismo avance.
FUSE = {
 'tie_infanteria_g0': 'fusil-cerrojo', 'tie_infanteria_g1': 'fusil-semiautomatico', 'tie_infanteria_g2': 'fusil-asalto', 'app_fusil_asalto': 'ak-47',
 'tie_infanteria_g4': 'chaleco-antibalas', 'tie_atgm_g1': 'bazuca', 'tie_atgm_g2': 'misil-anticarro', 'tie_antiaerea_g2': 'misil-tierra-aire',
 'tie_canon_g0': 'canon-75', 'mar_submarino_g3': 'submarino-nuclear', 'app_submarino_ataque': 'submarino-nuclear', 'mar_submarino_g4': 'misil-submarino',
 'app_submarino_estrategico': 'misil-submarino', 'mar_aeronaval_g0': 'portaaviones', 'mar_sonar_g1': 'sonar', 'mar_artilleria_g0': 'dreadnought',
 'mar_casco_g0': 'casco-acero', 'air_caza_g0': 'caza', 'air_caza_g2': 'me-262', 'air_motor_g1': 'sobrealimentador', 'air_motor_g2': 'turborreactor',
 'air_motor_g3': 'turbofan', 'air_motor_g5': 'turbofan-alto-indice', 'air_aerodinamica_g0': 'avion', 'air_aerodinamica_g1': 'avion-metalico',
 'air_aerodinamica_g3': 'ala-flecha', 'air_aerodinamica_g4': 'ala-delta', 'air_aerodinamica_g6': 'mandos-electricos', 'air_aa_g2': 'misil-aire-aire',
 'air_as_g3': 'bomba-laser', 'air_as_g4': 'bomba-gps', 'air_furtividad_g2': 'avion-furtivo', 'air_helicoptero_g0': 'helicoptero',
 'air_helicoptero_g4': 'convertiplano', 'air_dron_g3': 'dron-armado', 'app_dron_armado': 'dron-armado', 'air_bombardero_g2': 'b-29',
 'air_hipersonico_g0': 'x-15', 'air_hipersonico_g2': 'misil-hipersonico', 'app_hipersonico': 'misil-hipersonico', 'coh_liquido_g0': 'motor-cohete-liquido',
 'coh_liquido_g2': 'motor-hidrogeno', 'coh_liquido_g5': 'cohete-reutilizable', 'coh_solido_g1': 'jato', 'esp_lanzador_g0': 'r7', 'esp_lanzador_g1': 'saturno-v',
 'esp_lanzador_g2': 'transbordador', 'esp_estacion_g0': 'vuelo-tripulado', 'esp_estacion_g1': 'estacion-espacial', 'esp_estacion_g2': 'mir',
 'esp_estacion_g3': 'iss-ocupacion', 'esp_logistica_g0': 'acoplamiento-orbital', 'esp_comunicacion_g1': 'syncom', 'app_gps_militar': 'gps',
 'esp_observacion_g1': 'corona-recuperacion', 'app_satelite_espia': 'satelite-espia', 'int_fotografia_g4': 'satelite-espia', 'esp_dirigida_g0': 'laser',
 'ele_radar_g0': 'radar', 'ele_radio_g0': 'radiotelegrafia', 'ele_radio_g3': 'radioenlace-microondas', 'ele_computacion_g1': 'eniac',
 'ele_computacion_g2': 'computador-transistores', 'ele_computacion_g3': 'miniordenador', 'ele_computacion_g4': 'microprocesador',
 'ele_computacion_g5': 'ordenador-personal', 'ele_guiado_g1': 'navegacion-inercial', 'inf_redes_g1': 'arpanet', 'inf_criptografia_g0': 'maquina-enigma',
 'inf_criptografia_g1': 'bombe', 'app_criptoanalisis_maquina': 'bombe', 'int_criptoanalisis_g2': 'bombe', 'int_criptoanalisis_g3': 'colossus',
 'inf_criptografia_g2': 'des', 'inf_criptografia_g3': 'clave-publica', 'app_cifrado_publico': 'rsa', 'inf_criptografia_g4': 'criptografia-eliptica',
 'cin_cifrado_g1': 'maquina-enigma', 'cin_cifrado_g4': 'clave-publica', 'cin_cifrado_g5': 'criptografia-eliptica', 'inf_ciberdefensa_g1': 'cortafuegos',
 'inf_ciberataque_g3': 'ciberarma', 'app_ciber_infra': 'ciberarma', 'inf_ia_g0': 'sistemas-expertos', 'inf_ia_g1': 'retropropagacion',
 'inf_ia_g2': 'maquinas-vectores-soporte', 'inf_ia_g3': 'alexnet', 'inf_ia_g4': 'modelo-lenguaje', 'inf_datos_g0': 'tabuladora', 'inf_datos_g2': 'base-relacional',
 'ind_montaje_g1': 'cadena-montaje', 'ind_automatizacion_g2': 'control-numerico', 'ind_automatizacion_g3': 'robot-industrial',
 'ind_energia_g0': 'transmision-alterna', 'ind_energia_g1': 'red-interconectada', 'ind_energia_g5': 'ciclo-combinado', 'ind_extraccion_g1': 'perforacion-rotatoria',
 'ind_extraccion_g2': 'mineria-cielo-abierto', 'ind_extraccion_g3': 'sismica-reflexion', 'ind_extraccion_g4': 'plataforma-marina', 'ind_quimica_g1': 'craqueo-termico',
 'ind_siderurgia_g4': 'superaleaciones', 'nuc_reactor_g0': 'reactor-cp1', 'nuc_reactor_g2': 'central-nuclear', 'nuc_reactor_g5': 'reactor-modular',
 'nuc_enriquecimiento_g0': 'separacion-electromagnetica', 'nuc_enriquecimiento_g1': 'difusion-gaseosa', 'nuc_enriquecimiento_g2': 'centrifugadora-gas',
 'nuc_dispositivo_g0': 'bomba-fision', 'nuc_dispositivo_g2': 'bomba-termonuclear', 'nuc_dispositivo_g4': 'ojivas-multiples', 'app_mirv': 'ojivas-multiples',
 'nuc_naval_g0': 'reactor-naval', 'app_icbm': 'misil-intercontinental', 'app_misil_corto': 'v2', 'app_bomba_volante': 'misil-crucero',
 'nbq_agentes_g0': 'gas-cloro', 'nbq_agentes_g1': 'iperita', 'nbq_agentes_g2': 'agente-nervioso', 'soc_sanidad_g1': 'penicilina-industrial',
 'med_farmacos_g2': 'penicilina-industrial', 'soc_sanidad_g2': 'sistema-nacional-salud', 'soc_sanidad_g3': 'tomografia', 'soc_medios_g1': 'radiodifusion',
 'soc_medios_g3': 'television-satelite', 'soc_urbanismo_g0': 'alcantarillado-londres', 'bio_biotecnologia_g0': 'penicilina-industrial',
 'bio_biotecnologia_g1': 'adn-recombinante', 'bio_biotecnologia_g2': 'secuenciacion', 'bio_biotecnologia_g3': 'crispr', 'med_trauma_g2': 'banco-sangre',
 'med_trauma_g3': 'rcp', 'med_cirugia_g5': 'laparoscopia', 'med_cirugia_g6': 'cirugia-robotica', 'med_investigacion_g2': 'ensayo-aleatorizado',
 'tie_logistica_g3': 'contenedor', 'eco_infraestructura_g3': 'contenedor', 'eco_infraestructura_g2': 'autopista', 'eco_infraestructura_g4': 'alta-velocidad',
 # duplicados dentro del propio juego
 'app_portaaviones': 'mar_aeronaval_g1', 'app_reabastecimiento': 'air_transporte_g2', 'app_lanzador_barato': 'esp_lanzador_g3',
 'app_constelacion_leo': 'esp_comunicacion_g3', 'app_radar_horizonte': 'ele_radar_g4', 'app_confianza_cero': 'inf_ciberdefensa_g4', 'cin_redes_g4': 'inf_ciberdefensa_g4',
 'app_satelite_sigint': 'int_escucha_g5', 'app_dron_barato': 'air_dron_g4', 'app_enjambre': 'air_dron_g5', 'app_helicoptero_ataque': 'air_helicoptero_g2',
 'app_caza_furtivo': 'air_caza_g6', 'app_caza_superioridad': 'air_caza_g5', 'app_bombardero_furtivo': 'air_bombardero_g5', 'app_antiaerea_movil': 'tie_antiaerea_g3',
 'app_vci': 'tie_mecanizacion_g3', 'app_soldado_red': 'tie_infanteria_g5', 'app_lanzacohetes': 'tie_cohete_g1', 'app_alerta_temprana': 'esp_alerta_g0',
 'app_sar_orbital': 'esp_observacion_g4', 'app_laser_defensa': 'esp_dirigida_g3', 'app_segundo_golpe': 'doc_disuasion_g2', 'app_cazaminas': 'mar_minas_g3',
 'app_buque_asalto': 'mar_anfibio_g3', 'app_reabastecedor': 'mar_logistica_g2', 'app_kinetico_orbital': 'esp_orbital_g1', 'app_antisatelite': 'esp_orbital_g1',
 'app_produccion_masiva': 'ind_montaje_g2', 'app_estacion_escucha': 'int_escucha_g3', 'app_red_agentes': 'int_agentes_g3', 'app_centro_fusion': 'int_analisis_g5',
 'app_desinformacion': 'cin_engano_g4', 'app_sondeo_opinion': 'pol_propaganda_g5', 'app_administracion_digital': 'pol_administracion_g6',
 'app_osint_masiva': 'int_fuentes_abiertas_g5', 'app_fusion_datos': 'inf_mando_g4', 'app_ia_mando': 'inf_mando_g5', 'app_red_sensores': 'inf_mando_g3',
 'app_vacunacion_masiva': 'nbq_medica_g3', 'app_complejo_militar': 'soc_investigacion_g2', 'app_autonomia_estrategica': 'eco_industrial_g5',
 'app_reactor_compacto': 'nuc_reactor_g3', 'app_ciber_mando': 'doc_ciber_g2', 'app_sead': 'doc_air_g4', 'app_servicio_exterior': 'pol_diplomacia_g4',
 'app_servicio_orbital': 'esp_logistica_g3', 'app_defensa_activa': 'tie_blindaje_g5', 'act_campana_propaganda': 'act_propaganda',
 'app_misil_crucero': 'misil-crucero-moderno', 'soc_informacion_g3': 'pol_diplomacia_g3'}

# Nombres del juego que chocan con otro avance distinto.
NAME = {'mar_propulsion_g3': 'Turbina de gas naval', 'ele_guerra_electronica_g3': 'Supresión electrónica de defensas',
        'act_diplomacia_publica': 'Adoptar la diplomacia pública', 'act_escolarizacion': 'Implantar la escolarización obligatoria'}

FAMILY_ANCHOR = {'inf_simulacion': 'curvas-nivel'}  # requisito de arranque para familias cuya primera generación es antigua

FAMILY_TECH = {
 'ind_siderurgia': 'siemens-martin acero-aleado acero-inoxidable aleacion-7075 superaleaciones titanio-industrial fibra-carbono materiales-compuestos-avion metamateriales',
 'ind_quimica': 'haber-bosch-industrial craqueo-termico macromoleculas polietileno reformado-catalitico ziegler-natta catalisis-asimetrica quimica-clic',
 'ind_montaje': 'piezas-intercambiables cadena-montaje organizacion-cientifica control-numerico fabricacion-aditiva-metal impresion-fdm',
 'ind_automatizacion': 'servomecanismos rele control-numerico robot-industrial microprocesador alexnet',
 'ind_energia': 'transmision-alterna red-interconectada turbina-vapor presa-hoover central-nuclear ciclo-combinado aerogenerador-moderno celula-silicio bateria-red',
 'ind_extraccion': 'perforacion-rotatoria mineria-cielo-abierto sismica-reflexion plataforma-marina fracturacion-hidraulica tierras-raras-separacion',
 'ele_radio': 'radiotelegrafia triodo superheterodino frecuencia-modulada radioenlace-microondas transistor-silicio ofdm radio-definida-software',
 'ele_radar': 'radar magnetron klistron tubo-ondas-progresivas transistor-silicio arseniuro-galio nitruro-galio-potencia',
 'ele_computacion': 'tabuladora eniac computador-transistores circuito-integrado microprocesador ordenador-personal doble-nucleo computacion-nube gpu-centro-datos',
 'ele_sensores': 'vidrio-optico efecto-fotoelectrico iconoscopio ccd sensor-cmos', 'ele_guerra_electronica': 'radar magnetron transistor-silicio dsp radio-definida-software',
 'ele_guiado': 'giroscopo girocompas navegacion-inercial laser gps giroscopo-mems', 'inf_redes': 'conmutador-strowger conmutacion-paquetes arpanet internet web fibra-optica adsl',
 'inf_criptografia': 'maquina-enigma bombe des clave-publica rsa aes', 'inf_ciberdefensa': 'tiempo-compartido cortafuegos antivirus ssl https-generalizado',
 'inf_ciberataque': 'internet gusano-morris virus-informatico ciberarma', 'inf_ia': 'lisp sistemas-expertos retropropagacion maquinas-vectores-soporte alexnet transformer modelo-lenguaje',
 'inf_mando': 'radar computador-transistores arpanet internet gps', 'tie_infanteria': 'fusil-cerrojo fusil-semiautomatico fusil-asalto kevlar chaleco-antibalas gps',
 'tie_blindaje': 'acero-aleado acero-niquel soldadura-arco carga-hueca ceramica-tecnica-alumina kevlar', 'tie_canon': 'canon-75 acero-aleado carga-hueca carburo-tungsteno gps',
 'tie_cohete': 'cohete-polvora jato motor-cohete-liquido gps', 'tie_mecanizacion': 'tractor tanque motor-diesel turbocompresor gps',
 'tie_ingenieria': 'alambre-espino dinamita puente-colgante-acero hormigon-armado robot-industrial', 'tie_antiaerea': 'canon-75 radar espoleta-proximidad misil-tierra-aire defensa-antimisiles',
 'tie_logistica': 'ferrocarril-publico camion contenedor computador-transistores gps', 'mar_casco': 'casco-acero soldadura-arco acero-aleado fibra-carbono',
 'mar_propulsion': 'turbinia turbina-vapor buque-diesel turbina-gas motor-sin-escobillas', 'mar_sonar': 'sonar ecosonda transistor-silicio dsp',
 'mar_artilleria': 'dreadnought canon-rayado radar computador-transistores gps', 'mar_misil': 'misil-crucero v2 misil-crucero-moderno gps',
 'mar_submarino': 'submarino-electrico motor-diesel reactor-naval pila-combustible', 'mar_aeronaval': 'portaaviones avion turborreactor motor-induccion',
 'mar_minas': 'torpedo sonar robot-industrial', 'mar_anfibio': 'motor-diesel helicoptero aerodeslizador',
 'air_aerodinamica': 'avion tunel-viento capa-limite regla-area mandos-electricos materiales-compuestos-avion', 'air_motor': 'motor-rotativo sobrealimentador turborreactor turbofan turbofan-alto-indice superaleaciones',
 'air_aa': 'ametralladora misil-aire-aire radar transistor-silicio', 'air_as': 'tnt bomba-guiada bomba-laser bomba-gps', 'air_furtividad': 'radar ferritas avion-furtivo fibra-carbono',
 'air_helicoptero': 'autogiro helicoptero turbina-gas materiales-compuestos-avion', 'air_dron': 'radio-voz servomecanismos gps dron-cuadricoptero',
 'air_transporte': 'avion-metalico dc-3 turbohelice turbofan-alto-indice', 'coh_solido': 'cohete-polvora jato', 'coh_liquido': 'motor-cohete-liquido turbobomba motor-hidrogeno cohete-reutilizable',
 'esp_reentrada': 'v2 vuelo-tripulado', 'esp_observacion': 'pelicula-rollo sputnik ccd satelite-espia', 'esp_comunicacion': 'satelite-comunicaciones syncom laser megaconstelacion',
 'esp_navegacion': 'sputnik reloj-atomico gps', 'esp_alerta': 'radiacion-infrarroja sputnik', 'esp_estacion': 'vuelo-tripulado estacion-espacial mir estacion-internacional',
 'esp_orbital': 'sputnik radar', 'esp_dirigida': 'laser laser-co2 laser-excimero', 'nuc_reactor': 'reactor-cp1 central-nuclear reactor-agua-presion reactor-modular',
 'nuc_enriquecimiento': 'separacion-electromagnetica difusion-gaseosa centrifugadora-gas', 'nuc_dispositivo': 'bomba-fision lentes-explosivas diseno-teller-ulam bomba-termonuclear',
 'nuc_naval': 'reactor-naval submarino-nuclear', 'nuc_custodia': 'bomba-fision computador-transistores', 'nbq_deteccion': 'gas-cloro espectrometria-masas-organica pcr',
 'nbq_proteccion': 'gas-cloro vulcanizacion neopreno', 'nbq_medica': 'penicilina-industrial vacuna-arnm', 'nbq_agentes': 'gas-cloro iperita agente-nervioso',
 'soc_educacion': 'universidad imprenta radiodifusion internet', 'soc_sanidad': 'teoria-germinal penicilina-industrial tomografia secuenciacion',
 'soc_medios': 'rotativa radiodifusion television-electronica satelite-comunicaciones web redes-sociales', 'soc_movilizacion': 'ferrocarril-publico radiodifusion',
 'soc_servicios': 'cooperativa tablas-mortalidad computador-transistores', 'soc_derechos': 'imprenta radiodifusion internet',
 'med_cirugia': 'anestesia asepsia radiografia laparoscopia cirugia-robotica', 'med_farmacos': 'aspirina salvarsan penicilina-industrial estreptomicina anticuerpos-monoclonales',
 'med_evacuacion': 'ferrocarril-publico automovil helicoptero avion-metalico', 'med_epidemias': 'teoria-germinal vacuna-bcg oms erradicacion-viruela secuenciacion-masiva',
 'med_trauma': 'antisepsia grupos-sanguineos banco-sangre rcp', 'med_rehabilitacion': 'protesis-mioelectrica protesis-cadera', 'med_psiquiatria': 'clorpromazina benzodiacepinas fluoxetina',
 'med_investigacion': 'placa-petri ensayo-aleatorizado adn-recombinante genoma-humano alphafold', 'eco_banca': 'banca-deposito banco-central computador-transistores internet',
 'eco_fiscalidad': 'contabilidad-nacional computador-transistores', 'eco_comercio': 'contenedor internet', 'eco_capital': 'sociedad-acciones black-scholes computador-transistores internet',
 'eco_planificacion': 'contabilidad-nacional computador-transistores', 'eco_industrial': 'riqueza-naciones', 'doc_tie': 'fusil-cerrojo ametralladora tanque radio-voz gps',
 'doc_mar': 'dreadnought submarino-electrico portaaviones submarino-nuclear', 'doc_air': 'avion caza b-29 bomba-laser', 'doc_esp': 'satelite-espia gps',
 'doc_disuasion': 'bomba-termonuclear misil-intercontinental misil-submarino', 'doc_ciber': 'maquina-enigma internet', 'ele_optica': 'vidrio-optico prismaticos laser ccd',
 'ele_inteligencia': 'radiotelegrafia computador-transistores', 'inf_datos': 'tabuladora base-relacional mapreduce', 'inf_simulacion': 'computador-transistores sketchpad',
 'tie_especiales': 'avion paracaidas radio-voz gps', 'tie_atgm': 'fusil-cerrojo bazuca misil-anticarro', 'mar_logistica': 'barco-vapor buque-diesel contenedor',
 'mar_patrulla': 'hidroavion radar sonar', 'air_bombardero': 'avion-metalico b-29 turborreactor avion-furtivo', 'air_caza': 'caza spitfire-merlin me-262 turbofan mandos-electricos',
 'air_hipersonico': 'x-15 motor-cohete-liquido', 'esp_lanzador': 'r7 saturno-v transbordador cohete-reutilizable', 'esp_logistica': 'acoplamiento-orbital capsula-comercial',
 'nuc_verificacion': 'sismografo tratado-prohibicion-parcial teledeteccion', 'bio_biotecnologia': 'penicilina-industrial adn-recombinante secuenciacion crispr celula-sintetica',
 'soc_investigacion': 'sociedades-cientificas laboratorio-industrial premios-nobel', 'soc_informacion': 'rotativa radiodifusion television-electronica redes-sociales',
 'soc_urbanismo': 'alcantarillado-londres hormigon-armado metro-electrico sig', 'eco_infraestructura': 'ferrocarril-publico autopista contenedor alta-velocidad', 'eco_recursos': 'pozo-petroleo',
 'doc_contrainsurgencia': 'radio-voz helicoptero', 'int_criptoanalisis': 'maquina-enigma bombe colossus computador-transistores gpu-centro-datos',
 'int_escucha': 'telegrafo-electrico radiotelegrafia radioenlace-microondas satelite-comunicaciones internet', 'int_agentes': 'radio-voz', 'int_tapadera': 'imprenta computador-transistores',
 'int_fotografia': 'pelicula-rollo avion camara-35mm satelite-espia ccd', 'int_analisis': 'tabuladora computador-transistores mapreduce modelo-lenguaje', 'int_intrusion': 'arpanet internet',
 'int_fuentes_abiertas': 'rotativa radiodifusion web buscador', 'cin_cifrado': 'maquina-enigma des clave-publica criptografia-eliptica', 'cin_personal': 'tabuladora',
 'cin_deteccion': 'telefono radio-voz', 'cin_engano': 'rotativa radiodifusion redes-sociales', 'cin_redes': 'cortafuegos internet', 'pol_administracion': 'tabuladora computador-transistores internet',
 'pol_propaganda': 'rotativa radiodifusion television-electronica redes-sociales', 'pol_partidos': 'rotativa', 'pol_orden': 'telefono radio-voz', 'pol_diplomacia': 'telegrafo-electrico radiodifusion internet'}

FAMILY_USE = {
 'ele_radar': 'radar-naval radar-meteorologico radar-control-aereo avion-furtivo defensa-antimisiles', 'ele_computacion': 'deep-blue watson titan-supercomputador fugaku',
 'ele_guiado': 'misil-intercontinental ojivas-multiples misil-crucero-moderno bomba-gps', 'ele_sensores': 'misil-aire-aire satelite-espia', 'inf_criptografia': 'pgp ssl bitcoin',
 'tie_mecanizacion': 'jeep', 'eco_banca': 'tarjeta-credito cajero-automatico comercio-electronico bitcoin', 'eco_capital': 'black-scholes', 'eco_planificacion': 'contabilidad-nacional',
 'soc_medios': 'redes-sociales video-en-linea', 'soc_investigacion': 'nasa congreso-dartmouth arpanet estacion-internacional genoma-humano gran-colisionador',
 'ind_montaje': 'jeep seat-600', 'ind_energia': 'bateria-red supercargador', 'med_trauma': 'uci', 'med_epidemias': 'oms erradicacion-viruela',
 'pol_administracion': 'sistema-nacional-salud', 'soc_servicios': 'sistema-nacional-salud', 'doc_disuasion': 'misil-submarino ojivas-multiples', 'esp_navegacion': 'gps',
 'esp_lanzador': 'megaconstelacion', 'esp_observacion': 'teledeteccion', 'esp_comunicacion': 'television-satelite', 'nuc_verificacion': 'no-proliferacion',
 'air_dron': 'dron-cuadricoptero', 'ele_radio': 'telefonia-1g', 'inf_ia': 'robotaxi alphafold', 'inf_datos': 'mapreduce', 'inf_simulacion': 'elementos-finitos',
 'inf_ciberdefensa': 'https-generalizado', 'mar_propulsion': 'superpetrolero', 'mar_casco': 'portacontenedores-celular', 'coh_solido': 'transbordador',
 'esp_reentrada': 'alunizaje capsula-comercial', 'med_investigacion': 'alphafold', 'eco_comercio': 'comercio-electronico'}


# F1a.4 · Antecedente anterior a 1900 (tecnologias/41-46) del que arranca cada familia del juego.
PRE1900 = {
 'doc_tie': 'mision-auftragstaktik', 'doc_mar': 'poder-naval-mahan jeune-ecole', 'doc_air': 'globos-sitio-paris', 'doc_montania': 'alpini',
 'doc_contrainsurgencia': 'small-wars', 'tie_logistica': 'ferrocarril-movilizacion', 'int_agentes': 'policia-fouche',
 'int_criptoanalisis': 'criptografia-militar-kerckhoffs', 'int_escucha': 'pinchazo-telegrafico', 'int_tapadera': 'salvoconducto',
 'int_fotografia': 'foto-aerea-globo palomas-fotografas', 'int_analisis': 'intelligence-branch', 'int_fuentes_abiertas': 'gacetas-extranjeras',
 'cin_cifrado': 'codigo-telegrafico', 'cin_personal': 'secreto-oficial', 'cin_deteccion': 'ojrana', 'cin_engano': 'canones-cuaqueros',
 'pol_administracion': 'funcion-publica-merito', 'pol_propaganda': 'oficina-prensa', 'pol_partidos': 'partido-masas',
 'pol_orden': 'identificacion-criminal', 'pol_diplomacia': 'conferencia-haya', 'soc_movilizacion': 'servicio-militar-obligatorio',
 'soc_servicios': 'seguro-enfermedad', 'soc_derechos': 'sufragio-femenino', 'soc_educacion': 'ley-educacion', 'soc_sanidad': 'ley-salud-publica',
 'soc_medios': 'agencia-noticias', 'soc_urbanismo': 'ensanche', 'eco_comercio': 'cobden-chevalier', 'eco_capital': 'bolsa-londres',
 'eco_industrial': 'arancel-proteccionista', 'eco_infraestructura': 'plan-freycinet', 'eco_fiscalidad': 'impuesto-renta-pitt',
 'ind_montaje': 'sistema-americano', 'med_cirugia': 'cirugia-antiseptica-guerra', 'med_evacuacion': 'sistema-letterman',
 'med_trauma': 'primeros-auxilios', 'med_epidemias': 'limon-armada', 'med_rehabilitacion': 'invalidos', 'med_psiquiatria': 'corazon-soldado',
}
for _f, _v in PRE1900.items(): FAMILY_TECH[_f] = (_v + ' ' + FAMILY_TECH.get(_f, '')).strip()

def own_tree():
    year, reqs = {}, {}
    for p in sorted((ROOT / 'tecnologias').glob('*.tt')):
        if p.name.startswith('40-bmc-'): continue
        for raw in p.read_text(encoding='utf-8').splitlines():
            line = raw.strip()
            if not line or line[0] in '#@+': continue
            f = [x.strip() for x in line.split('|')]
            m = re.match(r'~?(-?\d+)', f[1]); year[f[0]] = int(m.group(1)); reqs[f[0]] = {r.strip() for r in f[4].split(',') if r.strip()}
    return year, reqs


def main():
    src = json.loads(Path(sys.argv[1]).read_text(encoding='utf-8')); now = datetime.date.today().year
    own_year, own_reqs = own_tree()
    keep = {n['id']: n for n in src if n['kind'] != 'mejora' and n['year'] <= now}
    texts = {}
    for raw in (ROOT / 'tools' / 'bmc_textos.txt').read_text(encoding='utf-8').splitlines():
        if raw.strip() and not raw.startswith('#'):
            f = [x.strip() for x in raw.split('|')]; texts[f[0]] = f[1]
            if len(f) > 2 and f[2] and f[0] in keep: keep[f[0]]['year'] = int(f[2])
    tid = lambda i: 'bmc-' + i.replace('_', '-').lower()
    def target(i):  # id final de un nodo del juego (fusionado o no)
        seen = set()
        while i in FUSE and i not in seen: seen.add(i); i = FUSE[i]
        return i if i in own_year else tid(i)
    year = dict(own_year)
    for n in keep.values():
        if n['id'] not in FUSE: year[tid(n['id'])] = n['year']
    for k in list(FUSE): assert FUSE[k] in own_year or FUSE[k] in keep, f'FUSE: {k} -> {FUSE[k]} no existe'
    tech = {f: [t for t in v.split() if t in own_year] for f, v in FAMILY_TECH.items()}
    missing = sorted({t for v in FAMILY_TECH.values() for t in v.split()} - set(own_year)); missing and print('aviso, ids propios inexistentes:', missing)
    fam_nodes = collections.defaultdict(list)
    for n in keep.values():
        if n['kind'] == 'linea': fam_nodes[n['family']].append(n)
    for v in fam_nodes.values(): v.sort(key=lambda n: n['generation'])
    prev_year = {n['id']: (v[i - 1]['year'] if i else -10**9) for v in fam_nodes.values() for i, n in enumerate(v)}

    def family_of(n):  # las aplicaciones van al carril de su requisito más reciente; las acciones, a «Medidas de gobierno»
        if n['kind'] == 'linea': return n['family'], n['familyName']
        if n['kind'] == 'accion': return 'medidas', 'Medidas de gobierno'
        lines = [keep[r] for r in n['prerequisites'] if r in keep and keep[r]['kind'] == 'linea']
        best = max(lines, key=lambda r: r['year']) if lines else None
        return (best['family'], best['familyName']) if best else ('aplicaciones', 'Aplicaciones')
    files = collections.OrderedDict(); plus = collections.defaultdict(set); stats = collections.Counter()
    for n in sorted(keep.values(), key=lambda n: n['year']):
        reqs = []
        for r in n['prerequisites']:
            if r not in keep: continue
            t = target(r)
            if year.get(t, 10**9) <= n['year'] and t not in reqs: reqs.append(t)
        if n['kind'] == 'linea':  # enlace técnico con el árbol propio
            cands = [t for t in tech.get(n['family'], []) if prev_year[n['id']] < own_year[t] <= n['year']]
            if cands:
                t = max(cands, key=lambda t: own_year[t])
                if t not in reqs: reqs.append(t); stats['juego→propio'] += 1
        if n['id'] in FUSE:  # el avance propio hereda los requisitos del juego
            t = target(n['id'])
            if t in own_year:
                same = {tid(r) for r in n['prerequisites'] if r in keep and keep[r]['family'] == n['family']} if n['kind'] == 'linea' else None
                for r in reqs:
                    if same is not None and r not in same: continue  # una generación fundida solo hereda su propia línea
                    if r not in own_year and year.get(r, 10**9) <= own_year[t]: plus[t].add(r)
            stats['fusionados'] += 1; continue
        cat = n['categories'][0]; fam, fname = family_of(n)
        fcat = fam_nodes[fam][0]['categories'][0] if fam in fam_nodes else cat  # el carril manda: la aplicación va al ámbito de su familia
        dom = 'politica' if n['kind'] == 'accion' else FAMILY_DOMAIN.get(fam, DOMAIN[fcat])
        if not reqs: reqs = [FAMILY_ANCHOR.get(n['family'], ANCHOR[cat])]; stats['anclados'] += 1
        text = texts.get(n['id'])
        if text: text += ' Fecha orientativa; línea tomada de Blue Marble Crisis.' if n['kind'] == 'linea' else ''
        else: stats['sin texto'] += 1
        if text: pass
        elif n['kind'] == 'linea': text = f"Generación {n['generation'] + 1} de la línea «{n['familyName']}». Fecha orientativa, tomada de Blue Marble Crisis."
        elif n['kind'] == 'aplicacion': text = 'Aplicación que combina varias líneas de desarrollo. Fecha orientativa, tomada de Blue Marble Crisis.'
        else: text = f"Medida de gobierno («{n['familyName']}»): no se descubre, se adopta. Fecha orientativa, tomada de Blue Marble Crisis."
        kind = 'I' if n['kind'] == 'linea' else 'S'
        files.setdefault(dom, collections.OrderedDict()).setdefault((fam.replace('_', '-'), fname), []).append(
            f"{tid(n['id'])} | ~{n['year']} | {kind} | {NAME.get(n['id'], n['name']).replace('|', '/').strip()} | {', '.join(reqs[:8])} | {text} |")
        stats[n['kind']] += 1
    for fam, ours in FAMILY_USE.items():  # avances propios que dependen de una línea del juego
        for o in ours.split():
            if o not in own_year: print('aviso, FAMILY_USE:', o); continue
            gens = [g for g in fam_nodes.get(fam, []) if g['year'] < own_year[o]]
            if not gens: continue
            t = target(gens[-1]['id'])
            if t != o and t not in own_reqs[o]: plus[o].add(t); stats['propio→juego'] += 1
    for old in (ROOT / 'tecnologias').glob('40-bmc-*.tt'): old.unlink()
    names = {d: v for d, v in NEW.items()}
    for dom, subs in files.items():
        head = f"@ {dom} | {names[dom][1]} | {names[dom][2]}" if dom in names else f"@ {dom} | (existente) | #888888"
        out = ['# Importado de Blue Marble Crisis con tools/importar_bmc.py. Fechas de juego, sin contrastar.', head]
        for (fam, fname), lines in subs.items(): out += [f'@@ {fam} | {fname}'] + lines
        (ROOT / 'tecnologias' / f'40-bmc-{dom}.tt').write_text('\n'.join(out) + '\n', encoding='utf-8', newline='\n')
    enl = ['# Requisitos añadidos a avances propios por la importación de Blue Marble Crisis.'] + [f"+ {o} | {', '.join(sorted(rs))}" for o, rs in sorted(plus.items())]
    (ROOT / 'tecnologias' / '40-bmc-enlaces.tt').write_text('\n'.join(enl) + '\n', encoding='utf-8', newline='\n')
    stats['enlaces +'] = sum(len(v) for v in plus.values())
    print(dict(stats), '·', len(files), 'ámbitos')


if __name__ == '__main__': main()
