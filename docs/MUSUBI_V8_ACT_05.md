# MUSUBI V8 ACT_05 — Familia
Base: ACT_04. Candidata para validación funcional.

- Familia: fichas y registros archivados visibles; sin acciones Archivar/Restaurar ni filtro de archivados. No se modifica el archivado general de Documentos.
- Eliminación lógica con confirmación: conserva datos de respaldo; bloquea fichas con registros, adjuntos, renovaciones, cargas pendientes o eventos de calendario activos. No elimina archivos de OneDrive.
- Tarjetas con borde ámbar de 2 px; acciones horizontales con salto adaptable; consulta compacta con campos vacíos «Sin información».
- Acceso a conexión OneDrive desde edición familiar y actualización del catálogo al abrir si está conectado. Se mantiene refresco manual. Requiere prueba autenticada.
- Sin migraciones SQL. Estándares visuales se aplican a Familia en esta versión; otros módulos se revisarán progresivamente.

## Carga
Reemplazar index.html, service-worker.js y README.md; agregar docs/MUSUBI_V8_ACT_05.md. Conservar archivos anteriores y supabase/migrations.

## Validación
Comprobar fichas visibles, eliminar únicamente una ficha vacía de prueba, verificar padrón, probar conexión y catálogo desde edición, revisar consulta compacta y botones en notebook y móvil. Pruebas autenticadas y regresión pendientes. No se ha publicado desde el entorno de desarrollo.
