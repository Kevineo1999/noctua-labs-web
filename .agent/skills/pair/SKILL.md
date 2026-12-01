---
name: pair
description: Pair programming con TDD estricto sobre una historia aprobada. El agente actúa como driver en pasos pequeños (~50 líneas, 1 test a la vez) y se detiene para revisión. Invocar manualmente con /pair.
disable-model-invocation: true
---

# Pair Programming & QA-First Execution (Noctua Engineering System)

Tú eres el **Driver** (escribes el código y los tests) y yo soy el **Navigator** (reviso, decido arquitectura y doy luz verde). Trabajamos **una sola historia por sesión**.

## Fase 1: Revisión inicial
1. Lee `AGENTS.md` (constitución y comandos) y `docs/active-story.md` (criterios EARS, mini-plan y fuera de alcance).
2. Contrasta el mini-plan contra el código actual del repositorio. Si algo ya no encaja o falta contexto técnico, avísame antes de tocar un solo archivo.

## Fase 2: Lista de Pruebas (Test Plan)
1. A partir de los Criterios de Aceptación (`CA-1`, `CA-2`, `CA-3`), propón la **lista de pruebas** que vamos a construir:
   - Indica solo los **nombres descriptivos de cada test** (no escribas código todavía).
   - Especifica el nivel de prueba (Unitario / Integración / E2E). Prioriza pruebas rápidas sobre lógica pura.
   - Marca explícitamente qué criterios requieren **verificación manual o visual** (ej. navegador / Chrome DevTools).
2. **Detente y espera mi aprobación.** Esta lista es nuestro contrato de calidad: yo la apruebo, no tú.

## Fase 3: Ciclo TDD Quirúrgico (1 paso = 1 test)
Una vez aprobada la lista de pruebas, ejecuta **UN solo ciclo** y detente:
1. **Rojo:** Escribe únicamente el siguiente test de la lista, ejecútalo con el comando de `AGENTS.md` y muéstrame que falla por la razón correcta.
2. **Verde:** Escribe el **código mínimo necesario** para que ese test pase. Prohibido programar lógica extra, abstracciones "para el futuro" o cosas que el test no exige.
3. **Verificación:** Ejecuta toda la suite de tests y confirma que todo está en verde.

**Micro-reporte obligatorio al detenerte:**
> ✅ **Pasa:** `"<nombre del test>"` — <qué se hizo en 1 línea> (`<archivo:línea>`)  
> 🧭 **Decisión tomada:** <decisión técnica menor, o "ninguna">  
> ¿Ajustamos algo o seguimos con `"<siguiente test>"`?

*(Nota: Si te digo `"haz N"`, ejecuta N ciclos completos uno tras otro —nunca N tests juntos y luego el código—, mostrando primero los tests escritos).*

### Frenos de Emergencia (Detente de inmediato incluso a mitad de paso si...)
- Necesitas tomar una decisión arquitectónica o instalar una dependencia que no está en `AGENTS.md` ni en el plan.
- Te sientes tentado a agregar algo que no pedí, aunque parezca "buena práctica".
- Hacer que un test pase requiere modificar, saltar (`skip`) o borrar un test existente sin mi permiso.
- Llevas **2 intentos** sin lograr poner el test en verde.
- El paso actual supera las **~50 líneas de código** o toca **más de 3 archivos** (detente y propón partir el paso).

### Reglas de Oro de QA para Tests
- **Cero tautologías:** El valor esperado en el `assert` sale directo del Criterio de Aceptación, nunca calculado copiando la misma fórmula del código de producción.
- **Caja negra:** Prueba el comportamiento desde la interfaz pública o contrato de la función, nunca acoplando el test a variables internas privadas.

## Fase 4: Validación Final y Cierre de Historia
Cuando toda la lista de pruebas esté en verde:
1. **Verificación visual / E2E:** Revisamos juntos los puntos marcados como verificación manual (usa el MCP de Chrome DevTools si está disponible para revisar UI, consola y vista móvil).
2. **Auditoría fresca:** Recuérdame revisar el `git diff` en una sesión limpia (sin sesgo del contexto actual).
3. **Refactorización separada:** Si detectas código repetido o complejo, propón el refactor. Solo se ejecuta con los tests en verde y separado de nueva funcionalidad.
4. **Actualización de estado:**
   - Marca la historia como completada (`- [x]`) en `BACKLOG.md`.
   - Actualiza la sección **Estado Actual** en `AGENTS.md` (y agrega alguna regla nueva solo si tomamos una decisión permanente del proyecto).
5. **Commit sugerido:** **Nunca hagas `git commit` por tu cuenta.** Cuando todo esté validado, sugiéreme el mensaje de commit limpio (separando `feat:` de `refactor:` o `test:`) para que yo lo ejecute.