# Requisitos de Vitrinaw

## Modelo del negocio
Vitrinaw es una tienda de un solo vendedor. El único perfil público de vendedor es el perfil oficial de Vitrinaw, administrado por Willi. No existen perfiles de terceros ni tarjetas con vendedores diferentes.

## Flujo público
La página de inicio debe permitir descubrir productos, buscar, filtrar por categoría/condición/precio/estado y entrar a un detalle real. El detalle muestra galería, descripción, condición, precio, promoción activa si existe, disponibilidad, políticas y acciones según estado: preguntar o solicitar reserva si está disponible, ver conversación si está reservado y aviso de vendido si ya se vendió.

El visitante puede ver el catálogo y el perfil oficial de la tienda. Puede guardar productos, pero al intentar sincronizar sus guardados debe registrarse o iniciar sesión. La cuenta de cliente contiene guardados, conversaciones, reservas y preferencias. Mensajes, guardados, estados y notificaciones no deben depender de toasts falsos.

## Promociones
El administrador puede seleccionar cualquier producto y crear una promoción con precio promocional, fecha y hora de inicio, fecha y hora de finalización, zona horaria, activación y nota interna. La promoción solo se muestra al público cuando está activa; antes aparece programada en el panel y después aparece finalizada. El precio efectivo debe calcularse desde sus fechas y el producto debe mostrar contador o fecha de finalización mientras está activo.

## Administración
Existe un área privada separada para el único propietario. Debe incluir resumen, productos, promociones, mensajes, ventas y ajustes. El propietario puede crear, editar, pausar, archivar, publicar, cambiar precio, subir fotos, cambiar condición, cambiar disponibilidad, marcar reservado/vendido y revisar conversaciones. Las acciones sensibles deben pedir confirmación y reflejarse en la interfaz.

## Calidad de producto
Todas las acciones principales deben ser clicables y llevar a un estado o vista visible. No usar métricas inventadas desconectadas del catálogo. Deben existir estados vacío, error, carga y confirmación, además de responsive mobile, teclado, Escape para cerrar modales y rutas declaradas.

## Marca
La aplicación se llama Vitrinaw. La identidad debe sentirse como una tienda editorial moderna, no como un marketplace multi-vendedor.
