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

## Principios UX aplicados
La experiencia incorpora los principios solicitados como decisiones concretas de producto, no como decoración aislada:

1. **Ley de Tesler:** la complejidad queda dentro de la aplicación; el comprador tiene una ruta corta de producto → preguntar → enviar.
2. **Carga cognitiva:** la pantalla prioriza una acción principal, precio, estado y disponibilidad; la información secundaria aparece al abrir el detalle.
3. **Ley de proximidad:** precio, descuento, contador y estado viven juntos en cada tarjeta; las acciones de guardar y preguntar están agrupadas.
4. **Regla del pico y el final:** el detalle, la confirmación de mensaje y el cierre de una promoción tienen animación y feedback claro.
5. **Principio de Pareto:** la portada prioriza pieza destacada, promociones activas y productos disponibles, que concentran la intención de compra.
6. **Ley de similitud:** colores, formas e iconos consistentes distinguen disponible, reservado, vendido, oferta y acción primaria.
7. **Divulgación progresiva:** catálogo compacto → detalle con galería → conversación con producto asociado; el administrador ve opciones avanzadas solo en su panel.
8. **Efecto de estética y usabilidad:** el glassmorfismo azul, el contraste reforzado y el movimiento suave buscan que la belleza ayude a entender, no que compita con el producto.
9. **Efecto de posición serial:** la pieza destacada y la primera promoción reciben la mayor jerarquía; los elementos finales conservan acceso a tienda, mensajes y administración.
10. **Reconocer en vez de recordar:** etiquetas, miniaturas, estados, precios COP, iconos y botones explícitos evitan que el cliente tenga que memorizar información.
11. **Ley de Parkinson:** formularios de promoción compactos con valores iniciales razonables y fecha de inicio inmediata reducen el tiempo para publicar.
12. **Ley de región común:** tarjetas, conversaciones, formularios y bloques administrativos se agrupan dentro de superficies de vidrio claramente delimitadas.
13. **Efecto por defecto:** se abre Inicio, se selecciona “Todas”, se muestra la portada y la fecha de inicio queda preparada; el usuario solo cambia lo necesario.
14. **Paradoja del usuario activo:** el acceso rápido “¿Tienes una pregunta?” y las preguntas sugeridas mantienen visible la siguiente acción para usuarios que exploran activamente.
15. **Conexión uniforme:** navegación, volver, guardar, preguntar y administrar conservan la misma posición, iconografía, estados hover y lenguaje visual en toda la app.

## Marca y voz
El lema de Vitrinaw es: **“Baratos, buenos y confiables.”** La voz es directa, honesta y cercana. El mensaje debe transmitir que el ahorro no significa mala calidad y que el cliente puede hablar directamente con el propietario.

## Implementación
React/Vite + Tailwind en frontend, Express/tRPC/Drizzle para backend, Manus OAuth para cuentas, almacenamiento gestionado para imágenes y base de datos para catálogo, promociones, guardados y conversaciones. Las rutas públicas y privadas quedan declaradas en `client/public/manus-routes.json`. El prototipo actual imita el contrato real de mutaciones y galería; la siguiente capa conecta esas mutaciones a persistencia y storage.
