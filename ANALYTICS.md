# Analíticas (Cuby) y SEO

## Activar
1. Crea el sitio en https://analytics.cuby.site y copia el identificador.
2. Define `VITE_CUBY_SITE_ID` (ver `.env.example`) y ejecuta `npm run build`.

`/admin` no carga el script, para no mezclar tu actividad con la de tus clientes.

## Eventos
El panel muestra los 8 eventos más frecuentes, así que son exactamente 8.

| Evento | Se registra cuando | Qué te responde |
| --- | --- | --- |
| `agregar-bolsito` | Se agrega un producto (`data-cuby`) | ¿Interesan los productos sueltos? |
| `reserva-caja` | El servidor acepta una reserva de caja | Ventas de cajitas |
| `reserva-productos` | El servidor acepta una reserva de productos | Ventas sueltas |
| `pedido-bajo-minimo` | Tocan "Reservar" sin llegar a $3.00 | ¿El mínimo te cuesta pedidos? |
| `busqueda-sin-resultados` | Una búsqueda no encuentra nada | ¿Qué buscan y no vendes? |
| `vio-agotado` | Abren una ficha agotada | ¿Qué conviene reponer? |
| `reserva-fallida` | El envío de la reserva da error | Ventas perdidas por stock o fallos |
| `clic-instagram` | Clic en Instagram (`data-cuby`) | ¿La web te lleva seguidores? |

## Lo que ya te dicen las páginas vistas (no hace falta evento)
- `/caja/...` y `/producto/...`: qué se mira más.
- `/reservar/caja/...`: qué caja intentan reservar (compara con `reserva-caja`).
- `/cajas/buscar/...` y `/productos/buscar/...`: qué escriben en el buscador.
- Referidos: de dónde llegan (Instagram, WhatsApp, Google).

## Preguntas útiles cada semana
- Conversión de cajas: `reserva-caja` ÷ visitas a `/reservar/caja/*`.
- Del bolsito a la reserva: `reserva-productos` frente a `agregar-bolsito`.

Los filtros por tipo de caja no se miden a propósito: desplazarían del panel a eventos más importantes.

## Códigos de reserva
El código PS-XXXXXX da acceso al pedido, así que ya no viaja en la URL: la página es siempre `/pedido`.
Los enlaces antiguos `/pedido/PS-XXXXXX` siguen funcionando (`index.html` los limpia antes de cargar Cuby).

## Vistas previas y hosting
`npm run build` crea `dist/<ruta>/index.html` para cada página, caja y producto. El hosting debe servir ese
archivo si existe y `index.html` en el resto. En Nginx: `try_files $uri $uri/index.html /index.html;`

Las cajas o productos nuevos, y los cambios de precio o foto, se reflejan en las vistas previas al volver a hacer el build.
