# Vulcanización El Cumpita - Landing Page

Landing page profesional para **Vulcanización El Cumpita**, taller de vulcanización en **Pozo Almonte, Almonte, Huelva**.

## 🎨 Diseño

- **Estilo**: Formal, profesional y cercano
- **Colores**: Blanco con azul (#1a56db como color principal)
- **Tipografía**: Roboto y Montserrat (Google Fonts)
- **Tono**: Cercano, directo, sin tecnicismos innecesarios

## 🚀 Características

### Sistema de Contacto
Cuando un cliente llena el formulario de contacto, sucede lo siguiente:

1. **📧 Email (Formspree):** Los datos se envían directamente al email del negocio
2. **📱 WhatsApp:** Se abre automáticamente WhatsApp con todos los datos del cliente listos para enviar

### Qué ve el negocio cuando alguien envía el formulario:
- **Email** con todos los datos del cliente (nombre, email, teléfono, empresa, servicio, mensaje)
- **WhatsApp** con un mensaje pre-formateado con toda la información
- **Panel de Formspree** (opcional) donde puedes ver todos los envíos

### Secciones Incluidas
- **Header/Nav**: Navegación fija con menú responsive
- **Hero**: Sección principal con estadísticas animadas y CTAs
- **Quiénes Somos**: Información de la empresa con características destacadas
- **Qué Hacemos**: 6 servicios principales con detalles
- **Nuestro Proceso**: Timeline del flujo de trabajo
- **Contacto**: Formulario completo + información de contacto
- **Ubicación**: Mapa de Google + instrucciones para llegar
- **CTA**: Llamada a la acción
- **Footer**: Información completa con enlaces y redes sociales

### Funcionalidades
- ✅ Diseño 100% responsive (mobile-first)
- ✅ Menú hamburguesa para móviles
- ✅ Animaciones al hacer scroll
- ✅ Contadores animados en el hero
- ✅ Formulario de contacto con validación
- ✅ Botón flotante de WhatsApp
- ✅ Botón de volver arriba
- ✅ Navegación activa según la sección visible
- ✅ Scroll suave entre secciones
- ✅ Optimizado para rendimiento

## 📁 Estructura del Proyecto

```
web-vulcanizacion/
├── index.html          # Archivo HTML principal
├── css/
│   └── styles.css      # Estilos completos
├── js/
│   └── main.js         # JavaScript completo
└── README.md           # Este archivo
```

## 🎨 Tecnologías Utilizadas

- **HTML5**: Estructura semántica
- **CSS3**: Estilos con variables CSS, Grid, Flexbox
- **JavaScript Vanilla**: Sin dependencias externas
- **Font Awesome 6**: Iconos profesionales
- **Google Fonts**: Roboto y Montserrat

## 🛠️ Cómo Usar

### Opción 1: Abrir directamente
1. Simplemente abre el archivo `index.html` en tu navegador
2. Double-click en `index.html` o arrástralo al navegador

### Opción 2: Usar un servidor local (Recomendado)
```bash
# Con Python (Python 3)
python -m http.server 8000

# Con Node.js (http-server)
npx http-server

# Con PHP
php -S localhost:8000
```

Luego visita: `http://localhost:8000`

---

## ⚙️ CONFIGURAR EL FORMULARIO DE CONTACTO

### Paso 1: Formspree (Email) - ✅ YA CONFIGURADO

Tu código de Formspree ya está configurado: `xdapbqrd`

Los formularios envían directamente a tu email. Para verificar:
1. Ve a https://formspree.io
2. Inicia sesión con tu cuenta
3. Verifica que el formulario esté activo

### Paso 2: WhatsApp - ✅ YA CONFIGURADO

Tu número de WhatsApp ya está configurado: **+56 9 5994 5555**

Cuando alguien llena el formulario, se abre WhatsApp con el mensaje listo para enviar.

### Paso 3: Probar el formulario

1. Abre la página en tu navegador
2. Llena el formulario con datos de prueba
3. Click en "Enviar Mensaje"
4. Deberías ver:
   - ✅ Mensaje de éxito en la página
   - 📱 Una nueva pestaña de WhatsApp con los datos
   - 📧 Un email en tu bandeja de entrada (si Formspree está configurado)

---

## 📝 Personalización

### Cambiar Información de Contacto
Edita `index.html` y busca las siguientes secciones:
- Teléfono: Busca `+34 959 12 34 56` y reemplázalo con tu número
- Email: Busca `info@elcumpita.com`
- WhatsApp: Busca `wa.me/34959123456` y actualízalo
- Dirección: Busca `Pozo Almonte`

### Cambiar Colores
Edita `css/styles.css` y modifica las variables CSS al inicio:
```css
:root {
    --primary-color: #1a56db;      /* Color principal (azul) */
    --primary-dark: #1e40af;       /* Azul oscuro */
    --secondary-color: #1e293b;    /* Color secundario (gris oscuro) */
    --accent-color: #0ea5e9;       /* Color de acento (celeste) */
}
```

### Cambiar el Mapa
1. Ve a Google Maps
2. Busca tu ubicación
3. Click en "Compartir" → "Insertar un mapa"
4. Copia el URL del `src` del iframe
5. Reemplázalo en `index.html` en la sección `#location`

### Agregar Imágenes Reales
Reemplaza el placeholder en la sección "About" con una imagen real:
```html
<div class="about-image">
    <img src="images/tu-imagen.jpg" alt="Planta de vulcanización">
</div>
```

## 📱 Responsive Breakpoints

- **Desktop**: > 1024px
- **Tablet**: 768px - 1024px
- **Mobile**: < 768px
- **Small Mobile**: < 480px

## 🎯 SEO Básico

El sitio incluye:
- Meta descripción
- Etiquetas semánticas HTML5
- Atributos alt en imágenes
- URLs amigables (anchors)

## 🚀 Próximos Pasos (Opcional)

- [ ] Agregar un backend para el formulario (PHP, Node.js, etc.)
- [ ] Implementar Google Analytics
- [ ] Agregar imágenes reales de la empresa
- [ ] Crear páginas adicionales (blog, galería, etc.)
- [ ] Integrar con un CRM para leads
- [ ] Agregar testimonios de clientes
- [ ] Implementar chat en vivo

## 📄 Licencia

Este proyecto es de uso libre para fines personales y comerciales.

## 🤝 Soporte

Para dudas o consultas, contacta a través del formulario de la página.

---

**Desarrollado con ❤️ para Vulcanización El Cumpita - Pozo Almonte, Huelva**
