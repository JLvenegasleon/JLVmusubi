-- MUSUBI_V8_ACT_03
-- Amplía el catálogo de tareas sin eliminar registros existentes.

alter table public.tareas drop constraint if exists tareas_estado_check;
alter table public.tareas drop constraint if exists tareas_prioridad_check;

update public.tareas
set prioridad = 'Normal'
where prioridad = 'Media';

alter table public.tareas
  alter column prioridad set default 'Normal',
  add constraint tareas_estado_check
    check (estado = any (array[
      'Pendiente', 'En curso', 'En espera',
      'Suspendida', 'Completada', 'Cancelada'
    ])),
  add constraint tareas_prioridad_check
    check (prioridad = any (array[
      'Baja', 'Normal', 'Alta', 'Crítica'
    ]));
