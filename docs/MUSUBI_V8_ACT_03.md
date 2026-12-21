# MUSUBI_V8_ACT_03

Actualización candidata preparada el 21-12-2026 sobre `MUSUBI_V8_ACT_02`.

## Alcance implementado

- Vista **Tareas - Lista** mediante tarjetas visuales adaptables.
- Filtros por ámbito, estado, prioridad, vencimiento y texto.
- Formulario de tarea más amplio, legible y adaptable.
- Estados: Pendiente, En curso, En espera, Suspendida, Completada y Cancelada.
- Prioridades: Baja, Normal, Alta y Crítica.
- Vencida se calcula a partir de la fecha; no se almacena como estado.
- Subtareas de un solo nivel, con progreso y fecha opcional propia.
- Adjuntos vinculados desde OneDrive y contador visible en la tarea.
- Calendario con selector Todo / Eventos / Tareas e identificación por símbolo.
- Alertas visuales internas para tareas vencidas.
- Pronóstico de siete días acompañado por iconos de condición meteorológica.
- Service Worker y control de versión actualizados a ACT_03.

## Decisiones de alcance

- WhatsApp no forma parte de esta actualización.
- No se habilitan usuarios adicionales.
- La carpeta canónica para adjuntos es `JLV MUSUBI DOCS/Tareas`.
- Las subtareas no admiten un segundo nivel.

## Verificaciones realizadas

- Los seis scripts embebidos pasan validación de sintaxis JavaScript.
- `service-worker.js` pasa validación de sintaxis.
- Las restricciones de Supabase fueron ampliadas y verificadas.
- Las tres tareas existentes permanecen presentes; `Media` fue normalizada a `Normal`.
- No aparecieron avisos de seguridad nuevos en Supabase.

## Validación posterior a la publicación

- Prueba autenticada y física en notebook, tablet y celular.
- Confirmar diseño, facilidad de uso y funcionamiento real de adjuntos.
- Confirmar aceptación funcional o registrar ajustes en una nueva rama.
