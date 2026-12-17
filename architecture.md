# Arquitectura de Vitrinaw

## Producto
Vitrinaw es una vitrina de venta directa con un único propietario. La experiencia pública se centra en el catálogo y la confianza en la tienda oficial; la experiencia privada se centra en que Willi pueda operar productos, promociones, conversaciones y ventas sin pasos ambiguos.

## Flujos
La navegación pública tiene Inicio, Promociones, Categorías, Tienda oficial, Guardados, Mensajes y Mi cuenta. La administración se separa en un acceso “Administrar tienda” y tiene Resumen, Productos, Promociones, Mensajes, Ventas y Ajustes. El perfil de vendedor es singleton: `store_profile` representa a Vitrinaw y nunca se renderiza una lista de vendedores.

## Modelo de dominio
En el backend se prevén `store_profile` singleton, `products`, `product_images`, `categories`, `favorites`, `conversations`, `messages`, `notifications`, `reservations`, `sales`, `promotions` y `audit_log`. Una promoción contiene `productId`, `promoPrice`, `startsAt`, `endsAt`, `timezone`, `enabled` y `createdBy`. La promoción activa se calcula con `enabled && now >= startsAt && now < endsAt`; el cliente no decide si un precio está vigente.

Los estados de producto se controlan como transición: disponible → reservado → vendido, con retorno explícito de reservado → disponible y corrección administrativa auditada. Para una primera versión navegable se usa un estado local con la misma máquina conceptual, dejando la API tRPC/Drizzle preparada para persistencia.

## Diseño
El movimiento visual es “editorial commerce”: fondo grafito, superficies marfil y acentos coral/azul tinta. Las fotos, precios y fechas tienen prioridad sobre adornos. Las tarjetas son compactas pero no densas; los filtros son visibles; las promociones muestran tiempo restante y no solo porcentajes.

La interacción es explícita: cada CTA cambia de vista, abre una ficha o confirma una acción. Las animaciones se reservan para aparición de contenido, cambios de estado, contador y guardado. No se usan perfiles de vendedores secundarios ni métricas demo desconectadas de los productos.

## Implementación
React/Vite + Tailwind en frontend, Express/tRPC/Drizzle para backend, Manus OAuth para cuentas y almacenamiento gestionado para imágenes. Las rutas públicas y privadas quedan declaradas en `client/public/manus-routes.json`. Las acciones locales del prototipo imitan el contrato real de mutaciones para que el paso a persistencia no cambie el flujo de usuario.
