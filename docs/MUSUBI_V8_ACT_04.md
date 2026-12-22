# ACT_04 — Familia (candidata)
Base: 734be01f3695949c8c15ab05878c339eee99b64d.

- Familia: ámbar #FBBF24, tarjetas compactas, navegación ficha madre / registros / consulta detallada, fechas de consulta dd-mm-aaaa, texto ajustado, diálogo amplio sin Guardar en consulta.
- Documentos: contador único por registro, visualización PDF/imagen desde Familia, copia local por navegador, desvinculación confirmada sin borrar OneDrive. Otros formatos: descarga. Adjuntar o vincular desde Editar / adjuntar.
- Los registros familiares previamente archivados vuelven a ser visibles sin migración masiva. Al editar y guardar un registro se limpia su estado archivado; se conserva el archivado de fichas madre y del módulo Documentos. No se ha comprobado el padrón real ni la existencia del archivo remoto.
- No hay migración SQL nueva. Se conserva la de ACT_03. Cambio compartido: habilitar recuperación OneDrive desde vista m8 y actualizar caché de aplicación. La copia local depende del almacenamiento del navegador.

## Carga manual
Crear rama desde ACT_03. Sustituir index.html, service-worker.js, README.md y agregar docs/MUSUBI_V8_ACT_04.md. No borrar archivos existentes. No fusionar hasta aprobar. La autenticación Microsoft existente requiere la URL registrada; una vista previa en otra URL no valida esa integración. Para prueba autenticada en producción, conservar respaldo ACT_03 y acordar publicación controlada/reversión.

## Validación JL
1. Abrir Familia: ámbar, tarjetas, vehículo, tres niveles, fechas y textos largos.
2. Buscar padrón en vehículo: verificar que registro y archivo existen; visualizar PDF. Si no aparece, revisar biblioteca OneDrive sin recargar el original.
3. Adjuntar un documento de prueba, esperar sincronización; verificar contador y visualización.
4. Guardar copia local, verificar botón bloqueado y abrir sin red; quitar copia local y verificar que el original permanece. Repetir en otro dispositivo.
5. Desvincular documento de prueba y confirmar que sigue en OneDrive; volver a vincularlo.
6. Verificar acceso a Tareas, Calendario, Documentos y Cocina sin cambios funcionales.

Verificación realizada: sintaxis JavaScript mediante Node; no se ejecutaron pruebas autenticadas ni se modificó GitHub/Supabase/OneDrive. No constituye liberación final.
