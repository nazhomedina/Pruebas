# 🌟 Página Web Personal

Una página web personal moderna y responsive construida con HTML5, CSS3 y JavaScript vanilla. Perfecta para desarrolladores, diseñadores y profesionales que quieren mostrar su portafolio en línea.

## ✨ Características

- **Diseño Moderno**: Interfaz limpia y profesional con gradientes y animaciones suaves
- **Totalmente Responsive**: Funciona perfectamente en todos los dispositivos (móviles, tablets, escritorio)
- **Animaciones Suaves**: Efectos visuales atractivos al hacer scroll y hover
- **Menú Hamburguesa**: Navegación móvil intuitiva
- **Secciones Completas**:
  - Hero/Inicio con llamadas a la acción
  - Sobre Mí con información personal
  - Habilidades con barras de progreso animadas
  - Proyectos destacados con enlaces
  - Formulario de contacto funcional
  - Redes sociales integradas
- **Sin Dependencias**: 100% JavaScript vanilla (no frameworks necesarios)
- **Fácil de Personalizar**: Código bien organizado y comentado

## 🚀 Inicio Rápido

### Visualizar la Página

Simplemente abre el archivo `index.html` en tu navegador web favorito:

```bash
# Opción 1: Doble clic en el archivo index.html

# Opción 2: Desde la terminal
open index.html  # macOS
start index.html # Windows
xdg-open index.html # Linux
```

### Servidor Local (Recomendado)

Para una mejor experiencia de desarrollo, usa un servidor local:

```bash
# Si tienes Python instalado
python -m http.server 8000

# Si tienes Node.js instalado
npx http-server

# Si tienes PHP instalado
php -S localhost:8000
```

Luego visita `http://localhost:8000` en tu navegador.

## 🎨 Personalización

### 1. Información Personal

Edita el archivo `index.html` y reemplaza los siguientes elementos:

- **Nombre**: Busca `Tu Nombre` y reemplázalo con tu nombre
- **Título profesional**: Cambia `Desarrollador Web Full Stack` por tu título
- **Email**: Actualiza `tu@email.com` con tu email real
- **Teléfono**: Actualiza `+34 123 456 789` con tu número
- **Ubicación**: Cambia `Tu Ciudad, País` por tu ubicación
- **Enlaces sociales**: Actualiza las URLs de GitHub, LinkedIn, Twitter, etc.

### 2. Colores y Estilos

Edita el archivo `styles.css` y modifica las variables CSS al inicio del archivo:

```css
:root {
    --primary-color: #6366f1;      /* Color principal */
    --secondary-color: #8b5cf6;    /* Color secundario */
    --accent-color: #ec4899;       /* Color de acento */
    /* ... más variables ... */
}
```

### 3. Sección "Sobre Mí"

En `index.html`, busca la sección `<!-- About Section -->` y actualiza:

- Tu biografía y descripción
- Educación
- Estado laboral
- Añade tu foto reemplazando el placeholder con:

```html
<div class="about-image">
    <img src="tu-foto.jpg" alt="Tu Nombre" style="width: 300px; height: 300px; border-radius: 20px; object-fit: cover;">
</div>
```

### 4. Habilidades

Edita la sección `<!-- Skills Section -->` en `index.html`:

- Añade o elimina habilidades según necesites
- Ajusta los porcentajes de las barras de progreso (atributo `style="width: XX%"`)
- Cambia los iconos usando [Font Awesome](https://fontawesome.com/icons)

### 5. Proyectos

Actualiza la sección `<!-- Projects Section -->`:

- Cambia los títulos, descripciones y etiquetas de los proyectos
- Actualiza los enlaces (GitHub, demo)
- Añade imágenes de tus proyectos:

```html
<div class="project-image">
    <img src="proyecto1.jpg" alt="Proyecto 1" style="width: 100%; height: 100%; object-fit: cover;">
</div>
```

### 6. Formulario de Contacto

El formulario actualmente muestra un mensaje de éxito. Para conectarlo a un backend:

1. Edita `script.js`
2. Busca `// Contact Form Handling`
3. Implementa tu lógica de envío (ejemplo con [Formspree](https://formspree.io/), [EmailJS](https://www.emailjs.com/), etc.)

Ejemplo con Formspree:

```html
<form class="contact-form" id="contact-form" action="https://formspree.io/f/tu-id" method="POST">
    <!-- ... campos del formulario ... -->
</form>
```

## 📁 Estructura de Archivos

```
.
├── index.html          # Estructura HTML principal
├── styles.css          # Estilos y diseño
├── script.js           # Funcionalidad interactiva
└── README.md           # Este archivo
```

## 🌐 Despliegue

### GitHub Pages (Gratis)

1. Crea un repositorio en GitHub
2. Sube los archivos
3. Ve a Settings > Pages
4. Selecciona la rama `main` como fuente
5. Tu sitio estará en `https://tu-usuario.github.io/nombre-repo`

### Netlify (Gratis)

1. Crea una cuenta en [Netlify](https://www.netlify.com/)
2. Arrastra y suelta la carpeta del proyecto
3. Tu sitio estará publicado en minutos

### Vercel (Gratis)

1. Crea una cuenta en [Vercel](https://vercel.com/)
2. Importa tu repositorio de GitHub
3. Deploy automático con cada push

### Otros Servicios

- **Surge.sh**: `npm install -g surge && surge`
- **Render**: Conecta tu repositorio GitHub
- **Firebase Hosting**: `firebase deploy`

## 🎯 Mejoras Futuras

Algunas ideas para expandir tu página web:

- [ ] Modo oscuro/claro (theme switcher)
- [ ] Blog integrado
- [ ] Sección de testimonios
- [ ] Galería de imágenes con lightbox
- [ ] Integración con APIs (GitHub, Medium, etc.)
- [ ] Sistema de comentarios
- [ ] Análisis con Google Analytics
- [ ] Optimización SEO avanzada
- [ ] PWA (Progressive Web App)
- [ ] Internacionalización (i18n)

## 🛠️ Tecnologías Utilizadas

- **HTML5**: Estructura semántica
- **CSS3**: Diseño y animaciones
  - Flexbox y Grid
  - CSS Variables
  - Animaciones y transiciones
- **JavaScript (ES6+)**: Interactividad
  - Intersection Observer API
  - Smooth scrolling
  - Manejo de eventos
- **Font Awesome**: Iconos

## 📱 Compatibilidad

- ✅ Chrome (últimas 2 versiones)
- ✅ Firefox (últimas 2 versiones)
- ✅ Safari (últimas 2 versiones)
- ✅ Edge (últimas 2 versiones)
- ✅ Móviles (iOS Safari, Chrome Mobile)

## 📄 Licencia

Este proyecto es de código abierto. Siéntete libre de usarlo, modificarlo y distribuirlo para tus propios proyectos personales o comerciales.

## 🤝 Contribuciones

Si encuentras algún bug o tienes sugerencias de mejora, no dudes en crear un issue o pull request.

## 💡 Consejos

1. **Imágenes**: Optimiza tus imágenes antes de subirlas (usa [TinyPNG](https://tinypng.com/))
2. **Performance**: Revisa el rendimiento con Lighthouse
3. **SEO**: Añade meta tags apropiados en el `<head>`
4. **Accesibilidad**: Asegúrate de que todos los enlaces tengan texto descriptivo
5. **Backup**: Guarda copias de tu código regularmente

## 📞 Soporte

Si necesitas ayuda con la personalización:

1. Revisa la documentación de [HTML](https://developer.mozilla.org/es/docs/Web/HTML), [CSS](https://developer.mozilla.org/es/docs/Web/CSS) y [JavaScript](https://developer.mozilla.org/es/docs/Web/JavaScript)
2. Busca tutoriales en YouTube
3. Pregunta en comunidades como Stack Overflow

---

**¡Buena suerte con tu página web personal!** 🚀

Si este proyecto te fue útil, considera darle una ⭐ en GitHub.
