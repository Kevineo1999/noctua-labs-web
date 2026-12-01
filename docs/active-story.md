# Historia Activa: #10 Experiencia responsiva móvil, accesibilidad por teclado y cierre QA

## Historia de Usuario
Como visitante desde móvil o con preferencias de movimiento reducido, quiero navegar todas las secciones, controles interactivos y animaciones con diseño responsivo y suite E2E completa en verde, para asegurar una experiencia impecable en cualquier dispositivo.

## Criterios de Aceptación (EARS)
- [x] **CA-1:** DADO que el visitante abre el sitio desde una pantalla móvil estrecha (`375×812`), CUANDO recorre de arriba abajo todas las secciones (`Hero`, `Servicios`, `Metodología`, `Casos`, `Nosotros`, `Contacto`) y abre el modal, ENTONCES EL SISTEMA adapta el layout sin desbordamiento horizontal (`scrollWidth <= clientWidth`) y ofrece un menú móvil desplegable limpio en el Navbar.
- [x] **CA-2:** DADO un visitante que navega con teclado, CUANDO presiona `Tab` desde el inicio de la página o enfoca la constelación del búho y presiona `Enter`/`Espacio`, ENTONCES EL SISTEMA muestra un enlace rápido `"Saltar al contenido principal"` y ejecuta el escaneo QA del búho de forma accesible.
- [x] **CA-3:** SI el visitante tiene activa `prefers-reduced-motion: reduce`, ENTONCES EL SISTEMA desactiva el scroll suave animado (`scroll-behavior: auto`), mantiene el cielo estrellado estático y completa sin parpadeos las interacciones del búho y de la miniconsola QA.

## Mini-Plan (Máx. 5 pasos)
1. Ajustar `src/styles/global.css` con `scroll-behavior: smooth` condicionado a `@media (prefers-reduced-motion: no-preference)` y prevención de desbordamiento horizontal.
2. Incorporar en el Navbar de `src/pages/index.astro` un botón de menú móvil (`md:hidden`, `aria-expanded`) que despliega los 4 enlaces y se cierra automáticamente al elegir una sección, más el enlace accesible `"Saltar al contenido principal"`.
3. Revisar y pulir tamaños/paddings responsivos en móvil (`375px`) en el Hero, pestañas de la galería de Anele y modal del Manifiesto.
4. Crear `tests/responsive-a11y.spec.ts` validando viewport móvil (`375×812`) sin overflow horizontal, funcionamiento del menú móvil, activación por teclado del búho/skip-link y modo `prefers-reduced-motion: reduce` de punta a punta.
5. Ejecutar `npx astro check`, `npm run build` y toda la suite E2E de Playwright en verde para dejar las 10 historias cerradas al 100%.

## Fuera de Alcance (Out of Scope)
- Nuevas secciones de contenido o integraciones externas no contempladas en `BACKLOG.md`.

## Decisiones aprobadas
- Cierre automático del menú móvil desplegable al hacer clic en cualquiera de sus enlaces de navegación.
