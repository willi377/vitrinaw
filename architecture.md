# Arquitectura de Vitrinaw

## Producto
Vitrinaw es una vitrina de venta directa con un único propietario. La experiencia pública se centra en el catálogo y la confianza en la tienda oficial; la experiencia privada se centra en que Willi pueda operar productos, promociones, conversaciones y ventas sin pasos ambiguos.

## Flujos
La navegación pública tiene Inicio, Promociones, Categorías, Tienda oficial, Guardados, Mensajes y Mi cuenta. La administración se separa en un acceso “Administrar tienda” y tiene Resumen, Productos, Promociones, Mensajes, Ventas y Ajustes. El perfil de vendedor es singleton: `store_profile` representa a Vitrinaw y nunca se renderiza una lista de vendedores.

Todas las vistas secundarias tienen un botón de volver funcional. La ficha de producto abre una galería con 3–4 fotos del mismo artículo, miniaturas, imagen principal, condición, precio, promoción y disponibilidad. La primera foto sirve como portada; las demás muestran laterales, partes traseras, detalles y defectos para generar confianza.

## Promociones
Una promoción contiene `productId`, `promoPrice`, `startsAt`, `endsAt`, `timezone`, `enabled` y `createdBy`. La promoción activa se calcula con `enabled && now >= startsAt && now < endsAt`; el cliente no decide si un precio está vigente. La sección pública usa una franja animada de ofertas, contador y estado; el panel permite programar, editar, pausar y finalizar.

## Galerías y 10.000+ fotos
Las fotos no se guardan en Git ni dentro de una fila gigante de producto. Se separan en `product_images` con `productId`, `storageKey`, `sortOrder`, `width`, `height`, `mimeType`, `altText`, `isCover`, `createdAt` y `deletedAt`. Los archivos viven en almacenamiento de objetos público con claves inmutables y sufijo aleatorio; el catálogo recibe solo portada y miniaturas, y el detalle solicita la galería del producto. Se usa carga diferida, `srcset`/miniaturas, paginación por cursor para inventario y virtualización en el administrador. Así subir 10.000 fotos no hace lenta la portada ni exige cargar todas las imágenes al inicio.

El flujo de subida profesional valida tipo y tamaño en servidor, solicita una URL presignada, sube directamente al storage, registra la imagen en base de datos y conserva orden/portada. Las fotos públicas usan `/manus-storage/public/...`; las sensibles quedarían bajo `private/` y nunca se renderizan directamente.

## Acceso de propietario
El botón “Administrar tienda” inicia Manus OAuth cuando no hay sesión. El backend debe validar `webdev_app_session` y comprobar el rol `admin` del usuario propietario; el frontend solo refleja ese resultado. Una persona no autenticada puede explorar, pero no editar productos, galerías, promociones o ventas.

## Modelo de dominio
En backend se prevén `store_profile` singleton, `products`, `product_images`, `categories`, `favorites`, `conversations`, `messages`, `notifications`, `reservations`, `sales` y `audit_log`. Los estados se controlan como transición: disponible → reservado → vendido, con retorno explícito de reservado → disponible y corrección administrativa auditada.

## Diseño glassmórfico editorial
El movimiento visual es glassmorfismo cálido: superficies translúcidas marfil, blur, reflejos azul tinta y coral, bordes suaves y sombras profundas. Las promociones tienen un carrusel/franja con brillo, contador y movimiento lento de fondo; la animación no debe ocultar precio ni fecha. Todas las acciones muestran feedback, estado vacío y vuelta clara.

## Marca y voz
El lema de Vitrinaw es: **“Baratos, buenos y confiables.”** La voz es directa, honesta y cercana. El mensaje debe transmitir que el ahorro no significa mala calidad y que el cliente puede hablar directamente con el propietario.

## Implementación
React/Vite + Tailwind en frontend, Express/tRPC/Drizzle para backend, Manus OAuth para cuentas, almacenamiento gestionado para imágenes y base de datos para catálogo, promociones, guardados y conversaciones. Las rutas públicas y privadas quedan declaradas en `client/public/manus-routes.json`. El prototipo actual imita el contrato real de mutaciones y galería; la siguiente capa conecta esas mutaciones a persistencia y storage.
