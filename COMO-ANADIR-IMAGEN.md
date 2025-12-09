# Cómo añadir la imagen de fondo del Grinch

## Paso 1: Guarda la imagen
1. Guarda la imagen del Grinch español que subiste
2. Renómbrala como: `grinch-background.jpg`
3. Copia la imagen a la carpeta: `/Users/umitgungor/Desktop/Factoria F5 IA-2025/Hackethons/greenchristmas/public/`

## Paso 2: Ya está configurado
El CSS ya está configurado para usar `grinch-background.jpg` como fondo de pantalla.

## Alternativa: Usar URL externa

Si prefieres subir la imagen a un servicio como Imgur:

1. Ve a https://imgur.com
2. Sube la imagen del Grinch
3. Copia la URL directa de la imagen
4. Edita `public/styles.css` línea ~8:
   ```css
   background-image: url('TU-URL-AQUI');
   ```

## Verificar

Una vez copiada la imagen, recarga el navegador y verás:
- La imagen del Grinch español como fondo
- Una capa oscura semitransparente encima
- El chat flotando sobre la imagen

¡Listo! 🎄😠🎸
