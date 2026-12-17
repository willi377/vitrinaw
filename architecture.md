# Arquitectura y dirección visual

## Producto
Marce Marketplace es una tienda social de productos nuevos y usados, con una vista pública orientada al descubrimiento y un panel de vendedor centrado en control total del inventario y la conversación.

## Dirección visual: Neón de Mercado
La estética combina escaparate digital, dark mode editorial y acentos eléctricos. La paleta violeta/cian comunica energía y descubrimiento, mientras el fondo casi negro mantiene el foco en las fotografías.

- **Movimiento:** marketplace neón / brutalismo suave de interfaz.
- **Principios:** fotos protagonistas, contraste alto, información escaneable, microinteracciones con propósito.
- **Layout:** encabezado compacto, hero asimétrico, carruseles horizontales y tarjetas en mosaico responsivo; el dashboard cambia a navegación lateral.
- **Firma visual:** bordes con glow violeta, badges de estado en cápsula y paneles con gradientes radiales.
- **Interacción:** cada acción tiene feedback inmediato: guardar rebota, filtros transforman el grid, estados se reflejan en el inventario y los mensajes muestran presencia.
- **Animación:** entradas staggered, hover con elevación y zoom mínimo de imagen, barra de progreso para rebajas, transiciones de 180–300 ms; evitar animación decorativa que compita con el precio.
- **Tipografía:** Plus Jakarta Sans; títulos compactos en 800, textos funcionales en 500–600.
- **Esencia:** el escaparate de confianza para encontrar piezas con historia y cerrar la compra conversando directamente con su vendedor. Personalidad: vibrante, cercana, ágil.
- **Voz:** directa y optimista. Ejemplos: “Encuentra algo que te represente.” / “¿Te interesa? Hablemos.”
- **Marca:** wordmark “marce” en minúsculas con una estrella de cuatro puntas sustituyendo el punto de la “i” imaginaria; el símbolo vive como spark en botones y favicons.
- **Color propio:** #8B5CF6, violeta Marce; se usa en CTAs, estados activos y halos de interacción.

## Arquitectura técnica
Frontend React + Vite + Tailwind, iconografía Lucide y estado de demo local para permitir interacción inmediata. El proyecto mantiene Express/tRPC/Drizzle habilitados para conectar autenticación, catálogo, favoritos, chats y roles de vendedor en la siguiente iteración. `public/manus-routes.json` declara las rutas navegables.
