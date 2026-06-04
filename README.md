# 🌐 Portafolio personal — diegoz.com

Portafolio personal en producción, construido con **Next.js 15**, **TypeScript** y **Supabase**.

🔗 [Ver sitio en vivo](https://www.diegoz.com/es)

---

## Stack

| Capa | Tecnología |
|------|-----------|
| Framework | Next.js 15 (App Router) |
| Lenguaje | TypeScript |
| Estilos | Tailwind CSS |
| Backend / DB | Supabase |
| i18n | next-intl (ES / EN) |
| Deploy | Vercel |

---

## Decisiones técnicas destacadas

- **App Router + layouts anidados** para separar secciones sin recargar la página
- **i18n con next-intl** — rutas `/es` y `/en` con traducciones por archivo JSON
- **Supabase** como backend ligero para el formulario de contacto
- **SEO completo** — Open Graph, Twitter Cards y metadatos por ruta

---

## Estructura del proyecto

```
app/          → Rutas y páginas (App Router)
components/   → Componentes reutilizables
i18n/         → Configuración de internacionalización
messages/     → Traducciones ES / EN
lib/          → Utilidades y cliente Supabase
public/       → Assets estáticos
supabase/     → Migraciones y schema de base de datos
```
