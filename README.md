# Anónimo Cocina & Bar — Sitio Web

Sitio web de una sola página para **Anónimo Cocina & Bar** (Barranquilla). Diseño en negro y champagne, animaciones de carga y scroll, menú completo interactivo, reseñas, mapa, botón de WhatsApp y un asistente virtual **Anónimo IA**.

## 📁 Estructura del proyecto

```
anonimo-web/
├── index.html          → Toda la estructura del sitio (una sola página)
├── css/
│   └── style.css       → Todos los estilos, animaciones y responsive
├── js/
│   ├── menu-data.js    → Los datos del menú y las reseñas (edítalos aquí)
│   └── script.js       → Interactividad: menú, loader, scroll, chat bot, etc.
└── assets/
    └── img/             → Fotografías extraídas de tu carta oficial
```

## ▶️ Cómo abrirlo en VS Code

1. Descomprime la carpeta `anonimo-web` donde quieras tenerla.
2. Ábrela en VS Code: `File → Open Folder…`
3. Instala la extensión **Live Server** (de Ritwick Dey) desde el marketplace de VS Code.
4. Clic derecho sobre `index.html` → **"Open with Live Server"**.
5. Se abrirá en tu navegador en `http://127.0.0.1:5500` (o similar) con recarga automática cada vez que guardes un cambio.

> No necesitas Node, servidores ni instalaciones adicionales — es HTML/CSS/JS puro, funciona en cualquier hosting (Netlify, Vercel, GitHub Pages, cPanel, etc.).

## ✏️ Cómo personalizar

### Cambiar textos, precios o platos del menú
Todo el menú vive en **`js/menu-data.js`** dentro de `MENU_DATA`. Cada categoría es un objeto con `items` (o `groups` para subcategorías como Bebidas/Licores). Edita nombre, precio (`price`) y descripción (`desc`) — los cambios se reflejan solos, no hay que tocar el HTML.

```js
{ name: "Ceviche Baranoa", price: "$37.000", desc: "Ceviche de chicharrón..." }
```

Márca un plato como destacado (badge dorado "Recomendado") agregando `featured: true`.

### Cambiar el número de WhatsApp
Busca y reemplaza esta URL en **`index.html`** (aparece en el botón flotante, el header, el hero y la sección de reservas) y en **`js/script.js`** (constante `WHATSAPP_URL`):

```
https://api.whatsapp.com/send?phone=573115476363&text=...
```

### Cambiar reseñas
Edita el arreglo `REVIEWS_DATA` en `js/menu-data.js`. Puedes reemplazarlas por reseñas reales copiadas de Google/Instagram cuando las tengas a mano (recomendado para máxima autenticidad).

### Cambiar fotos
Reemplaza los archivos dentro de `assets/img/` manteniendo el mismo nombre, o cambia las rutas `src="assets/img/..."` en `index.html`. Para mejor rendimiento, usa fotos en formato `.jpg` optimizadas (< 400kb).

### Cambiar colores
Todo el sistema de color está centralizado como variables CSS al inicio de `css/style.css`:

```css
:root{
  --black:  #0a0908;   /* fondo principal */
  --gold:   #cba876;   /* dorado / precios / acentos */
  --cream:  #f3ede1;   /* texto principal claro */
  --whatsapp: #2fae67; /* botón de WhatsApp */
}
```

### El mapa
El mapa usa un iframe de Google Maps embebido con la dirección (no requiere API key). Si quieres afinar la ubicación exacta, genera un nuevo link de "insertar mapa" desde Google Maps → Compartir → Insertar un mapa, y reemplaza el `src` del `<iframe>` en la sección `#reservas` de `index.html`.

## 🤖 Sobre "Anónimo IA"

Es un asistente conversacional que vive en el botón flotante dorado (esquina inferior derecha). Responde preguntas frecuentes sobre menú, horarios, ubicación, reservas, domicilios y coctelería usando reconocimiento de palabras clave — no requiere servidor ni costos de API.

Si más adelante quieres que responda con inteligencia artificial real (Claude/GPT) en vez de reglas fijas, se puede conectar a la API de Anthropic u OpenAI desde `js/script.js`, en la función `botReply()` — con gusto te ayudo a hacer esa integración cuando la necesites.

## 🚀 Publicar el sitio (opcional)

Cualquiera de estas opciones funciona sin configuración adicional, porque el sitio es 100% estático:

- **Netlify / Vercel**: arrastra la carpeta `anonimo-web` a su panel de despliegue.
- **GitHub Pages**: sube la carpeta a un repositorio y activa Pages en Settings.
- **Hosting tradicional (cPanel, etc.)**: sube todo el contenido de `anonimo-web/` a la carpeta `public_html`.

---

Hecho con dedicación para **Anónimo Cocina & Bar** — *Homenaje a la gastronomía Caribe.*
