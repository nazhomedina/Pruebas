# agenciasdebranding.com

Directorio de agencias de branding en México. Permite encontrar, comparar y contactar agencias por ubicación, especialidad y presupuesto.

## Stack

- **Frontend**: HTML5, CSS3, JavaScript vanilla (sin frameworks)
- **Backend**: Supabase (PostgreSQL, Auth, Storage, API REST)
- **Editor de blog**: Quill.js (WYSIWYG)
- **Tipografía**: Inter (Google Fonts)

## Funcionalidades

- Directorio con filtros por estado, especialidad y presupuesto
- Perfiles individuales de agencia con portafolio y reseñas
- Blog con editor WYSIWYG integrado en el admin
- Sistema de claim de perfiles para dueños de agencias
- Paquetes de promoción (Básico, Premium, Elite)
- Panel admin para gestionar todo el contenido
- SEO optimizado con JSON-LD structured data

## Configuración

1. Crea un proyecto en [Supabase](https://supabase.com)
2. Ejecuta el SQL del archivo `js/supabase-config.js` en el SQL Editor de Supabase
3. Reemplaza `SUPABASE_URL` y `SUPABASE_ANON_KEY` en `js/supabase-config.js`
4. Despliega los archivos en cualquier hosting estático (Vercel, Netlify, etc.)

## Estructura

```
index.html          - Landing page
directorio.html     - Listado de agencias con filtros
agencia.html        - Perfil individual de agencia
blog.html           - Listado de posts
post.html           - Post individual
contacto.html       - Página de contacto
login.html          - Login/registro
admin/              - Panel de administración
panel/              - Panel del dueño de agencia
css/                - Hojas de estilo
js/                 - JavaScript modules
assets/             - Logo y placeholders
```
