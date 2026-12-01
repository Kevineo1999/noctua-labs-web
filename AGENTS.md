# AGENTS.md — Noctua Labs Web

## Contexto y Objetivo
Landing page minimalista en modo oscuro para **Noctua Labs**, consultoría de QA, enfocada en presentar servicios, demostrar calidad técnica y convertir leads (Calendly, WhatsApp y formulario).
Incluye un fondo espacial con partículas, una constelación de búho basada en el logo que evoluciona con el scroll y un modo interactivo de "escaneo de bugs" al hacer clic en el búho.

## Stack y Comandos
- **Stack:** Astro, TypeScript, Tailwind CSS, Canvas 2D nativo, Playwright (E2E). Despliegue objetivo: Vercel / Cloudflare Pages.
- **Dev:** `npm run dev`
- **Build & Typecheck:** `npm run build` y `npx astro check`
- **Tests E2E:** `npx playwright test`

## Constitución (Reglas Innegociables)
1. **Identidad Visual:** Respetar estrictamente los colores, superficies y tipografías (`Archivo`, `IBM Plex Sans`, `IBM Plex Mono`) definidos en `BRAND_TOKENS.md`.
2. **Separación Lógica/UI:** Mantener la matemática de partículas, coordenadas de la constelación y estado de animaciones en módulos `.ts` puros, desacoplados de los componentes `.astro`.
3. **Política de Dependencias:** Cero librerías pesadas de 3D/animación (ej. Three.js); usar Canvas 2D nativo y CSS. Toda dependencia nueva requiere justificación explícita.
4. **Idioma:** Todo el código, variables, comentarios técnicos y commits en **inglés**; toda la interfaz, copy y etiquetas visibles al usuario en **español**.
5. **Accesibilidad y Rendimiento:** Respetar `prefers-reduced-motion` en partículas/animaciones y mantener el envío de JS al mínimo (arquitectura Astro).
6. **Regla de QA:** Ninguna funcionalidad o sección se considera terminada sin `astro check`, `build` y las pruebas E2E de Playwright en verde.

## Estado Actual
Historias #1 a #10 completadas (landing completa: setup base, tokens, Navbar responsivo móvil/escritorio, Hero, fondo espacial Canvas 2D con 4,000 estrellas y galaxias, constelación interactiva del búho con escaneo QA, Servicios con miniconsola QA, Metodología, Caso Anele Repostería, Sobre nosotros con modal del Manifiesto, Contacto, accesibilidad por teclado y `prefers-reduced-motion`). Backlog completado al 100%.
