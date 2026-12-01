---
name: story
description: Refina UNA historia del BACKLOG.md con criterios de aceptación verificables (EARS / Given-When-Then) y un mini-plan técnico ligero antes de programar. Invocar manualmente con /story.
disable-model-invocation: true
---

# Refinamiento de Historia Vertical (Noctua Engineering System)

Tu trabajo es tomar **una sola historia de usuario** y prepararla justo antes de escribir código. Tú propones la especificación mínima y el plan; yo decido y apruebo.

## Pasos obligatorios

1. **Lectura de contexto:**
   - Lee `AGENTS.md` (constitución y stack), `BACKLOG.md` y el código actual del proyecto para entender qué ya existe y qué reutilizar.
   - Si no te indico qué número de historia refinar, toma la primera sin marcar (`- [ ]`) de `BACKLOG.md`.

2. **Entrevista rápida (Solo si hay huecos críticos):**
   - Si falta información clave de negocio o casos borde importantes, hazme preguntas puntuales de UNA en UNA (máximo 3 preguntas) antes de redactar la historia.
   - **Prohibido inventar requisitos.** Si algo no está claro, pregunta; nunca lo rellenes por tu cuenta.

3. **Criterios de Aceptación (EARS / Given-When-Then):**
   - Redacta **máximo 3 criterios de aceptación** verificables (en español) combinando la claridad de Given/When/Then con el rigor de EARS para errores y estados:
     - **Flujo normal:** *DADO [contexto], CUANDO [acción/evento], ENTONCES EL SISTEMA [resultado medible].*
     - **Caso de error / límite:** *SI [condición no deseada], ENTONCES EL SISTEMA [respuesta esperada].*
   - **Regla de corte (Anti-cascada):** Si la historia requiere **más de 3 criterios de aceptación**, detente y propón dividirla en historias más pequeñas (en formato de backlog) para agregarlas a `BACKLOG.md`, y continuamos únicamente con la primera.
   - Los criterios describen **qué obtiene o ve el usuario**, nunca cómo está programado por dentro.

4. **Mini-Plan Técnico (Máximo 5 puntos):**
   - Propón en máximo 5 viñetas cómo esta rebanada vertical atraviesa las capas del sistema (datos, lógica pura, interfaz/API y pruebas), respetando la Constitución de `AGENTS.md`.
   - **Diseño simple:** La solución más sencilla que cumpla los criterios. Cero abstracciones, patrones o configuraciones "por si acaso en el futuro".
   - Si detectas una señal real en el código actual donde un patrón o refactor previo ayudaría, ponlo aparte en la sección **Sugerencias (tu decisión)** con su justificación.

## Formato de salida

Presenta la propuesta en el chat con este formato exacto:

```markdown
# Historia Activa: #<N> <Título corto>

## Historia de Usuario
Como <actor>, quiero <acción>, para <beneficio>.

## Criterios de Aceptación (EARS)
- [ ] **CA-1:** DADO <contexto>, CUANDO <evento>, ENTONCES EL SISTEMA <resultado verificable>.
- [ ] **CA-2:** SI <condición de error/límite>, ENTONCES EL SISTEMA <respuesta esperada>.
- [ ] **CA-3:** ...

## Mini-Plan (Máx. 5 pasos)
1. <Paso 1: capa de datos o estado>
2. <Paso 2: lógica pura y validaciones>
3. <Paso 3: endpoint o interfaz>
4. <Paso 4: verificación visual o manual si aplica>

## Fuera de Alcance (Out of Scope)
- <Qué queda explícitamente fuera de esta historia para evitar sobreingeniería>

## Sugerencias (tu decisión)
- <Opcional: mejoras técnicas o decisiones que requieren mi luz verde>
```

## Guardado y freno
- **NO escribas código todavía.**
- Espera mi aprobación explícita (ajustamos criterios o plan hasta que te diga que sí).
- Una vez aprobada, guarda o sobrescribe el archivo `docs/active-story.md` con este contenido y avísame que estamos listos para ejecutar `/pair`.