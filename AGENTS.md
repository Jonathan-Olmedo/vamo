# Guía del repositorio

## Estructura del proyecto y organización de módulos

Este sitio usa Next.js 16, App Router, React 19, TypeScript y Tailwind CSS 4. Las rutas están en `app/`; `app/page.tsx` compone la página principal y `app/privacy-policy/` define la página de privacidad. Los componentes reutilizables están en `components/`, las secciones en `components/sections/` y la localización en `components/i18n/`. Coloca utilidades compartidas en `lib/` y recursos estáticos en `public/images/`; referencia estos últimos como `/images/vamo-logo.png`.

## Comandos de desarrollo, compilación y pruebas

- `npm ci`: instala las versiones exactas definidas en `package-lock.json`.
- `npm run dev`: inicia el servidor de desarrollo con Turbopack en `http://localhost:3000`.
- `npm run build`: genera la compilación de producción y detecta errores de integración de Next.js y TypeScript.
- `npm start`: sirve la compilación de producción.
- `npx tsc --noEmit`: ejecuta la comprobación estricta de tipos sin generar archivos.
- `npm run lint`: está configurado, pero Next.js 16 ya no admite `next lint`; actualiza la configuración antes de depender de este comando.

## Estilo de código y convenciones de nombres

Usa sangría de dos espacios, punto y coma y comillas dobles. Nombra componentes y archivos con PascalCase (`CookieConsent.tsx`), hooks con el prefijo `use` (`useT.ts`) y utilidades con camelCase. Prefiere exportaciones con nombre y el alias `@/` para importaciones desde la raíz. Define estilos con Tailwind o `app/globals.css`; conserva el diseño adaptable y las etiquetas accesibles. Refleja los cambios de texto en `components/i18n/en.ts`, `es.ts` y `pt.ts`.

## Pautas para pruebas

No hay una suite automatizada ni un umbral de cobertura, aunque Playwright está instalado. Para cada cambio, ejecuta `npx tsc --noEmit` y `npm run build`; después revisa las rutas afectadas en tamaños móvil y escritorio. Al añadir pruebas de Playwright, guárdalas en `tests/` con el patrón `*.spec.ts`. Prioriza navegación, cambio de idioma, formularios de contacto y consentimiento de cookies.

## Commits y solicitudes de cambio

El historial de Git no está disponible en esta copia. Usa asuntos breves en imperativo y Conventional Commits, por ejemplo: `fix: conservar rechazo de HubSpot`. Mantén cada commit enfocado. Las solicitudes de cambio deben explicar el efecto visible, indicar las validaciones, enlazar incidencias e incluir capturas para cambios visuales. Destaca cualquier modificación de analítica, consentimiento o traducciones.

## Seguridad y configuración

No incluyas credenciales ni secretos de analítica. Conserva el control de consentimiento de HubSpot en `app/layout.tsx` y `components/hubspot.ts`. Documenta en la solicitud de cambio cualquier script externo o variable de entorno nueva.
