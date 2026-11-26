# CLAUDE.md — Portafolio de Santiago Arenas (`arenasantiago.dev`)

Memoria del proyecto: contexto para asistentes de código. Léela antes de proponer o hacer cambios, y actualízala cuando cambien el stack, la estructura o los pendientes.

_Última actualización: 2026-11-24._

## Qué es

Portafolio comercial y de ingeniería de Santiago Arenas (`arenasantiago.dev`), orientado a convertir dueños de negocios y clientes en proyectos reales (catálogos digitales, sistemas web a medida y automatización con IA), manteniendo evidencia técnica sólida.

- **Repo:** https://github.com/arenasantiago/mi-portafolio (rama `main`). Carpeta local: `arenasantiago-portafolio`.
- **Dominio objetivo:** `https://arenasantiago.dev` (Vercel + DNS en Hostinger).
- **Contacto centralizado:** `src/data/contact.js` (WhatsApp, correo, GitHub y LinkedIn).

## Stack

- React 19 en JavaScript (JSX)
- Vite 8 con `@vitejs/plugin-react`
- Tailwind CSS v4 con `@tailwindcss/vite` (tokens centralizados en `src/index.css` mediante `@theme`)
- Framer Motion 12 (animaciones) y `lucide-react` 1.x (iconos)
- ESLint 10 con configuración flat (`eslint.config.js`)

## Comandos

```bash
npm install       # instalar dependencias
npm run dev       # servidor de desarrollo
npm run build     # build de producción en dist/
npm run preview   # servir el build localmente
npm run lint      # ESLint
```

## Estructura

```text
index.html               HTML en español, canonical, JSON-LD (Person + ProfessionalService + WebSite), OpenGraph 1200x630 y Google Fonts
vercel.json              cabeceras de seguridad en producción
public/
  favicon.png            isotipo AS 192x192 para pestañas y resultados de Google Search
  apple-touch-icon.png   isotipo AS 180x180
  as-logo.png            isotipo AS 128x128 para navbar y footer
  og-arenasantiago.png   banner social 1200x630 sin marcas de agua
  foto-hdv.png           foto de perfil real del hero
  robots.txt             directivas de rastreo + ruta a sitemap.xml
  sitemap.xml            mapa XML canónico de arenasantiago.dev
src/
  main.jsx               createRoot + StrictMode; importa index.css
  App.jsx                header responsive + hero comercial + secciones principales
  index.css              Tailwind v4: @import y @theme con los tokens brand-*
  components/
    Services.jsx         #servicios: oferta comercial con CTA directo a WhatsApp
    Projects.jsx         #proyectos: grilla de casos reales y proyectos técnicos
    Stack.jsx            #stack: tecnologías organizadas por capa arquitectónica
    About.jsx            #sobre-mi: narrativa profesional y diferenciadores
    Contact.jsx          #contacto + footer arenasantiago.dev (WhatsApp, email y copiar correo)
  data/
    contact.js           datos de contacto y helper getWhatsAppUrl()
    services.js          3 líneas de servicios y mensajes de cotización
    projects.js          inventario de 7 proyectos ordenados por impacto
    stack.js             grupos del stack tecnológico
eslint.config.js
vite.config.js
```

## Sistema de diseño

Tema oscuro nórdico con acento morado. Tokens `brand-*` en `src/index.css`:

| Token | Valor | Uso |
|---|---|---|
| `brand-dark` | `#0A0A0A` | fondo principal |
| `brand-purple` | `#8B5CF6` | acento primario y CTAs |
| `brand-light` | `#E2E8F0` | texto principal |
| `brand-muted` | `#94A3B8` | texto secundario |

- **Tipografía:** `font-sans` = Inter (texto), `font-heading` = Montserrat (títulos), cargadas desde Google Fonts en `index.html`.
- **Convenciones:** datos en `src/data/`, componentes funcionales en `src/components/`, enlaces externos con `target="_blank" rel="noreferrer"`, navegación por anclas con `scroll-mt-20`.
- **Nota de iconos (`lucide-react` 1.x):** los iconos de marca fueron retirados en v1; GitHub usa `GitBranch`, LinkedIn usa `Link` y WhatsApp usa `MessageCircle`.

## Próximos pasos sugeridos

- Cuando `arepaslatroncal.com` quede en vivo (Sprint 2), actualizar `demo: 'https://arepaslatroncal.com'` en `src/data/projects.js`.
- Opcional: crear una imagen `og-banner.png` (1200×630) dedicada para enriquecer aún más la tarjeta al compartir `arenasantiago.dev` en WhatsApp y LinkedIn.
