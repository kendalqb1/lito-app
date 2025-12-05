# DrainCalc Pro - Progressive Web App (PWA)

## ¡Tu aplicación ya está configurada como PWA!

Esta aplicación ha sido configurada como una Progressive Web App (PWA), lo que significa que puede:

- ✅ Instalarse en dispositivos móviles y escritorio
- ✅ Funcionar sin conexión (offline)
- ✅ Recibir actualizaciones automáticas
- ✅ Comportarse como una aplicación nativa
- ✅ Cachear recursos para carga rápida

## Tecnologías Utilizadas

- **vite-plugin-pwa**: Plugin de Vite para generar automáticamente el service worker y manifest
- **Workbox**: Framework de Google para estrategias de caché avanzadas

## Configuración Actual

### Service Worker
- Estrategia: Network First con fallback a caché
- Actualización: Automática
- Limpieza: Se eliminan cachés antiguos automáticamente

### Manifest
- Nombre: DrainCalc Pro
- Tema: Verde (#10b981)
- Orientación: Cualquiera (portrait/landscape)
- Idioma: Español

### Caché
- Recursos estáticos: JS, CSS, HTML, imágenes, fuentes
- Google Fonts: Cache First (válido por 1 año)
- Actualizaciones: Automáticas al recargar la app

## Cómo Generar el Icono 512x512

**IMPORTANTE:** Actualmente solo tienes el icono de 192x192. Para una PWA completa, necesitas generar el icono de 512x512.

### Opción 1: Usar el generador HTML incluido
1. Abre el archivo `generate-icons.html` en tu navegador
2. Haz clic en "Generar Icono 512x512"
3. Guarda el archivo descargado en `public/icons/icon-512x512.png`

### Opción 2: Usar herramientas online
1. Ve a https://realfavicongenerator.net/ o similar
2. Sube `public/icons/icon.svg`
3. Descarga el icono de 512x512
4. Guárdalo en `public/icons/icon-512x512.png`

### Opción 3: Usar ImageMagick (si lo tienes instalado)
```bash
magick convert -resize 512x512 public/icons/icon.svg public/icons/icon-512x512.png
```

## Cómo Probar la PWA

### En Desarrollo
```bash
npm run dev
```
La PWA está habilitada en modo desarrollo gracias a `devOptions.enabled: true`

### En Producción
```bash
npm run build
npm run preview
```

### Probar la Instalación

#### En Chrome/Edge:
1. Abre la app en el navegador
2. Busca el ícono de "Instalar" en la barra de direcciones
3. Haz clic en "Instalar"

#### En dispositivos móviles:
1. Abre la app en Chrome/Safari
2. En el menú, selecciona "Agregar a pantalla de inicio"
3. La app se instalará como una aplicación nativa

### Verificar Service Worker
1. Abre DevTools (F12)
2. Ve a la pestaña "Application" (Chrome) o "Storage" (Firefox)
3. En el menú lateral, busca "Service Workers"
4. Deberías ver el service worker activo

### Verificar Manifest
1. En DevTools > Application > Manifest
2. Verifica que todos los datos estén correctos
3. Los iconos deben aparecer listados

### Verificar Caché
1. En DevTools > Application > Cache Storage
2. Deberías ver varios cachés:
   - `draincalc-precache-...` (recursos precargados)
   - `google-fonts-cache` (fuentes de Google)
   - `gstatic-fonts-cache` (archivos de fuentes)

## Funcionamiento Offline

La app puede funcionar sin conexión gracias a:

1. **Precaché**: Todos los recursos estáticos se guardan en instalación
2. **Runtime Caching**: Los recursos se cachean conforme se usan
3. **Fallback**: Si no hay conexión, se sirven desde caché

## Despliegue

Al desplegar tu app (Vercel, Netlify, etc.), los archivos generados son:

- `dist/manifest.webmanifest`: Manifest de la PWA
- `dist/sw.js`: Service Worker
- `dist/workbox-*.js`: Runtime de Workbox
- `dist/registerSW.js`: Script de registro del SW

Estos archivos se generan automáticamente en cada build.

## Actualizaciones

Cuando subas una nueva versión:

1. El service worker detectará cambios automáticamente
2. Descargará los nuevos recursos en segundo plano
3. Al recargar la app, se actualizará a la nueva versión

El proceso es completamente automático gracias a `registerType: 'autoUpdate'`.

## Solución de Problemas

### La app no se puede instalar
- Verifica que el icono 512x512 exista
- Revisa la consola en busca de errores
- Asegúrate de estar usando HTTPS (o localhost)

### Los cambios no se reflejan
- Haz "hard refresh" (Ctrl + Shift + R)
- En DevTools > Application > Service Workers, haz clic en "Unregister"
- Recarga la página

### El service worker no se registra
- Revisa la consola del navegador
- Verifica que no haya errores en la build
- Asegúrate de que los archivos SW existen en `dist/`

## Recursos Adicionales

- [Documentación Vite PWA](https://vite-pwa-org.netlify.app/)
- [Workbox](https://developers.google.com/web/tools/workbox)
- [PWA Checklist](https://web.dev/pwa-checklist/)

## Próximos Pasos Recomendados

1. ✅ Generar el icono 512x512
2. Probar la instalación en diferentes dispositivos
3. Verificar el funcionamiento offline
4. Considerar añadir notificaciones push (opcional)
5. Implementar estrategias de caché más avanzadas según necesites

---

¡Tu app está lista para ser una PWA completamente funcional! 🚀
