# Requisitos de Vitrinaw

Vitrinaw es una tienda de un solo vendedor. El único perfil público es la tienda oficial de Willi; no existen perfiles de terceros ni tarjetas de vendedores diferentes.

La interfaz debe usar glassmorfismo bonito y profesional: superficies translúcidas, blur, reflejos, bordes suaves, sombras elegantes y animaciones útiles. El lema visible de la marca será: **“Baratos, buenos y confiables.”**

La página pública debe permitir descubrir productos, buscar, filtrar, ver promociones, entrar al perfil oficial de la tienda, guardar productos, abrir mensajes y consultar la cuenta. En cada página secundaria debe existir un botón de volver que funcione y devuelva al contexto anterior o a la tienda.

Cada producto debe aceptar una galería de 3 o 4 fotos como mínimo, para mostrar frente, reverso, laterales y detalles. El administrador debe poder subir, ordenar, elegir portada, reemplazar y eliminar fotos. El diseño debe soportar más de 10.000 fotos usando almacenamiento de objetos, miniaturas, carga diferida y paginación; nunca debe cargar toda la biblioteca al abrir la página.

El botón “Administrar tienda” debe llevar al acceso seguro del propietario. Si no hay sesión, debe iniciar el flujo Manus OAuth; solo el usuario con rol administrativo puede abrir el panel. El panel debe incluir resumen, productos, galerías, promociones, mensajes, ventas y ajustes.

Las promociones deben permitir seleccionar cualquier producto, fijar precio promocional, fecha y hora de inicio, fecha y hora final, activarlas/pausarlas y ver estado activa/programada/finalizada. La sección pública de promociones debe ser llamativa, animada, legible y mostrar contador o fecha de finalización.

El catálogo debe manejar estados disponible, reservado y vendido; la ficha debe cambiar sus acciones según el estado. Las acciones principales deben tener feedback visible, estados de carga/error/vacío y confirmación para cambios sensibles.
