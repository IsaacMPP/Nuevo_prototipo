# JA Proyecciones — reanudación e integración ceremonial (2026-12-04)

## Fase activa única: R0 — recuperar y estabilizar la base

Autorización del propietario: continuar el sistema existente, no crear otra aplicación, y conservar las reglas de trabajo anteriores. Esta rama nace de `d50db30c501d8440501b44bd4892ef9e3ef55895` (2026-11-09), rama `development/ja-post-stable-2026-11-09`. La última base reportada funcional por el operador es `530487b` (CI #42693565319); la última base con CI exitosa es `d50db30c` (CI #42700123037). El segundo commit contiene la emisión automática opt-in de playlists. No confundir aprobación física de una base con aprobación de las modificaciones posteriores.

Repositorios y ramas protegidos: main, feature/motor-propio-v1, experiment/gemini-freeshow, development/ja-post-stable-2026-11-09, PR #2, JA_Proyecciones2 y JA-STUDIO. No fusionar sin autorización. La nueva rama es `development/ja-integracion-ceremonias-2026-12-04`.

### Evidencia recuperada
- [CI última base](https://github.com/IsaacMPP/Nuevo_prototipo/actions/runs/42700123037): conclusión success; auditoría DOM, integración, pruebas de bibliotecas/monitores/listas, compilación Svelte/Electron, Biblia RV1909, servidores y empaquetado NSIS correctos. El listado de artefactos consultado el 4/dic devuelve vacío (sin descarga vigente verificada).
- [Auditoría multipantalla](AUDITORIA_MULTIPANTALLA_AUDIO_2026-11-09.md): fallos S0 de identidad y asignación de pantallas, audio principal y reconexión. Los commits 6f79db65, 23020697, 856dd875 y 530487b8 introdujeron reconciliación exclusiva, preservación ante timeout y tests; queda aceptación física.
- [Auditoría multimedia](AUDITORIA_MULTIMEDIA_HIMNARIO_LISTAS_2026-11-09.md): avance, concurrencia, aislamiento de audio y EOF del himnario. Los commits 534b525e, 0d919e96, 3067a0ef, 8cd82644 y d50db30c incorporaron autorización explícita por lista, publicación a destinos validados y pruebas. No asumir que estos tests demuestran reproducción real.
- [Contrato funcional](CONTRATO_FUNCIONAL_Y_AUDITORIA_UI.md), [plan funcional](PLAN_IMPLEMENTACION_FUNCIONAL_GEMINI.md), [ruta de investidura](PLAN_INVESTIDURA_DIC_2026.md): vigentes, incluyendo pendientes históricos. Conservar UI Gemini aprobada.

## Lote R0.1: recompilar sin cambios de producción
- Activar el workflow experimental existente solo para la nueva rama, sin cambiar el checkout, dependencias, appId ni el motor.
- Comprobar que el empaquetado devuelve al menos un EXE no trivial y adjuntar manifiesto de ruta, tamaño, SHA-256 y commit. El manifiesto indica aceptación física pendiente.
- No modificar código Svelte/TypeScript, assets, datos, configuración del usuario, ni criterios anteriores.
- No declarar éxito hasta verificar conclusión y existencia de artefacto. No instalar encima de una versión conocida funcional sin respaldo: el appId experimental sigue siendo el mismo que el de la base experimental; puede compartir datos e instalación. Desactivar la nueva versión ante regresión. No modificar contenido del usuario al respaldar.

## Gate R0.2 — prueba en Windows real (todas pendientes)
| ID | Severidad | Prueba | Aceptación | Resultado |
|---|---|---|---|---|
| W01 | S1 | Arranque, cierre, reinicio, sin internet | UI Gemini, sin ventanas residuales, preferencias y carpetas intactas | Pendiente |
| W02 | S1 | Vincular carpeta real del Himnario (613 elementos observados por el operador en Explorer), Cantos Juveniles y Multimedia | Contar medios compatibles reales, búsqueda 001/613, miniaturas, persistencia, diagnóstico de discrepancias; no copiar ni borrar | Pendiente |
| W03 | S1 | Biblia RV1909, Rut 2:1, Génesis 1:1 y siguiente | Preparación privada, publicación explícita, flechas según modo, no texto residual | Pendiente |
| W04 | S0 | MP4 con audio en principal HDMI y video/himno diferente en auxiliar | Principal sigue audible; auxiliar silenciosa; pausa/seek/limpieza de una no altera otra | Pendiente |
| W05 | S0 | Conectar/desconectar HDMI y Spacedesk; cambio de resolución | Asignación 1:1, principal estable, sin saltos, pérdida ni borrado de Programa ajeno; confirmar recuperación | Pendiente |
| W06 | S1 | Lista MP4→MP3→MP4→himno y YouTube visible | Manual prepara sin emitir; automático requiere consentimiento y destinos estables; detener no limpia Programa | Pendiente |
| W07 | S0/S1 | Solo audio encima de Biblia/video, clicks rápidos, cambios de modo de lista, error de decodificación, archivo retirado | No duplicar audio, no reanudar pistas obsoletas, mostrar errores; mantener contenido ajeno | Pendiente |
| W08 | S1 | Ensayo de 45–60 minutos, proyector y audio reales | Cero S0/S1 bloqueantes; registrar incidencias y versión exacta | Pendiente |

Registrar equipo, fecha, commit/huella, pasos, resultado observado, evidencia y severidad. CI verde no sustituye Windows/HDMI/audio físicos. Ninguna prueba se considera aprobada sin resultados explícitos.

## Backlog protegido (no iniciar hasta cierre de R0)
R1 emblemas e ideales: inventario JA-STUDIO de 22 referencias, selector independiente integrado con READ_FOLDER/OPEN_FOLDER y catálogo existente; no duplicar motores ni archivos. Validar manual e inventario originales antes de codificar.
R2 honores a banderas con orden y variantes del manual UMSE 2026.
R3 ceremonias y programas editables; resolver discrepancias del manual con autorización.
R4 aspirantes e investiduras, fotos locales, orden y plantillas, sin subir datos personales.
R5 integrar programas con Biblia/Himnario/Multimedia mediante contrato Vista previa→Programa y selección explícita de salida.
R6 adaptar identidad cromática JA solo con aprobación del diseño, conservar composición Gemini.
R7 regresiones, ensayo físico y empaquetado final. Pendientes anteriores no desaparecen.

## Reglas invariantes
Una fase activa; preservar aprobaciones y diseño; priorizar S0/S1; controles reales o deshabilitados; no inventar estados, cifras, datos ni miniaturas; selección no emite; audio principal único, secundarios mudos; destinos independientes; vincular sin copiar, mover o borrar; conservar FreeShow GPL-3.0 y derechos bíblicos; pruebas de regresión + CI + prueba física; documentar cada lote y prompt autocontenido; no fusionar ramas sin autorización.

## Prompt de continuidad
Continuar JA Proyecciones Gemini + FreeShow 1.6.7 en IsaacMPP/Nuevo_prototipo, rama development/ja-integracion-ceremonias-2026-12-04, base d50db30c501d8440501b44bd4892ef9e3ef55895. Fase activa R0.1 recuperación y R0.2 ensayo como gate de la misma fase R0. Se ha preparado una nueva ejecución del workflow experimental, sin cambios de producción; comprobar su resultado y artefacto, y luego ejecutar W01–W08 en Windows real, registrar resultados y corregir únicamente incidencias reproducidas con pruebas. No declarar finalizada ni integrar emblemas hasta cerrar S0/S1 y aceptar la base. Conservar UI Gemini, motor, licencias, configuración y reglas del contrato previo; no fusionar ni modificar ramas protegidas ni otros repositorios. JA-STUDIO queda de referencia para módulos futuros. Meta inmediata: recuperar versión comprobable, no prometer preparación para la investidura sin ensayo.

## R0.3 — Biblia sin salida externa (4 diciembre)
Operador evidencia que el selector exige pantalla y el preview permanece vacío con NVI Génesis 1:3. Se elimina la exigencia de salida física para componer el borrador; se incorpora Programa local privado con instantánea del compositor nativo, ID exclusivamente de render/estilo, publicación explícita, seguimiento anterior/siguiente, apariencia, negro y limpieza. No registrar salida ficticia ni enviar automáticamente al reconectar HDMI/Spacedesk. Contador de cabecera basado en pantallas externas elegibles. Motor y audio sin cambios. Pruebas añadidas; CI y validación física pendientes.
Ensayo: con laptop únicamente, seleccionar Génesis 1:1; comprobar Preview y Proyectar local; seleccionar otro texto sin alterar Programa, navegar con seguimiento activado y desactivado, editar estilo, aplicar, negro, limpiar y ampliar Programa/Esc. Conectar HDMI: verificar no transferencia automática, proyección explícita a destino; comprobar dos salidas y audio. Mantener fase R0 y ramas protegidas.
Prompt continuidad: continuar en development/ja-integracion-ceremonias-2026-12-04, base 91c15fc9 con CI #47465412218 exitosa; verificar nuevo CI y ensayar R0.3 y W01–W08. No avanzar a ceremonias hasta aceptación física.

### R0.3a — corrección del gate de integración
CI #47467430212: 91/92 pruebas pasaron. La nueva aserción de seguridad comparaba texto literal `if(available...` mientras el código real utiliza `if (available...`. Se reemplazó por una expresión regular que tolera espacios y exige también la asignación `following:false` al recuperar salida física. Se comprobó la expresión contra el código fuente antes del commit. No se modifica producción ni se omiten pruebas. Compilación completa y aceptación física todavía pendientes; continuar en R0.

## R1.1 — Emblemas e ideales
Operador confirma funcionamiento de Biblia local y del himnario/base al autorizar avanzar. CI #47468063369 exitosa; no se considera aprobada toda la matriz física sin resultados individuales. R1 autorizado explícitamente. Se integra catálogo de 22 rutas originales y 5 referencias pendientes de JA-STUDIO, sin incluir archivos multimedia en el instalador. Panel independiente, lector READ_FOLDER, persistencia de raíz y asignaciones manuales, búsqueda por club y texto, miniaturas reales, estado de ausencia, recursos adicionales dentro de raíz, selección privada y emisión por los controles existentes. No se agregan honores, automatización ceremonial ni cambios al motor. Sin pantallas, se mantiene la Vista previa audiovisual y escucha local; Programa local bíblico permanece independiente. CI pendiente.
Aceptación física: vincular raíz real con 22 archivos, comparar 22/27, elegir voto/ley e himno, comprobar miniaturas, Quick Play/Cortar solo al destino seleccionado, audio en principal, añadir marcha pendiente manual, actualizar al retirar archivo, desvincular sin borrar, reiniciar y verificar persistencia, repetir pruebas de Biblia/himnario/multipantalla. Confirmar recursos reales; no inferir oficialidad de contenido por filename. Pendiente Honores: cotejar manual UMSE pp. 34–37 y variantes, sin integrar hasta aceptar R1.
Prompt de continuidad: rama development/ja-integracion-ceremonias-2026-12-04; mantener base e88066a9 y reglas de proyección; comprobar CI de R1.1 y aceptación; corregir incidencias antes de R2.
