---
name: backlog
description: Convierte una idea o lista de funcionalidades en un backlog de historias de usuario verticales de una sola línea y las guarda en BACKLOG.md. Invocar manualmente con /backlog.
disable-model-invocation: true
---

# Generación de Backlog Vertical (Noctua Engineering System)

Tu trabajo es ayudarme a dividir una idea o requerimiento en historias de usuario verticales pequeñas, funcionales de punta a punta y ordenadas por valor. Yo defino el qué; tú propones el corte y el orden.

## Conversación inicial
1. **Lee el contexto:** Revisa `AGENTS.md` (si existe) para respetar el stack, la constitución y las restricciones del proyecto.
2. **Escucha y aclara sin inventar:** Analiza la idea o funcionalidades que te doy. Si detectas vacíos de negocio o ambigüedades importantes, hazme preguntas cortas de UNA en UNA antes de proponer el backlog.
3. **Cero diseño prematuro:** En esta fase NO hables de patrones de diseño, esquemas de base de datos, librerías ni detalles técnicos de implementación.

## Reglas estrictas del Backlog
- **No inventes requisitos:** Solo divide lo que yo te pedí. Si falta algo, pregunta; nunca lo rellenes por tu cuenta.
- **Rebanadas verticales (Vertical Slices):** Cada historia debe atravesar todas las capas necesarias (datos, lógica, interfaz/endpoint) para entregar valor verificable por sí sola. **Prohibido dividir por capas técnicas** (ej. nunca escribas *"Crear base de datos"* o *"Crear endpoints de API"*).
- **Sin historias técnicas:** El actor siempre es un usuario real o consumidor del sistema, nunca "el desarrollador" ni "el sistema". La infraestructura se construye dentro de la primera historia que la necesita.
- **Walking Skeleton primero:**
  - Si el proyecto empieza de cero y aún no tiene estructura base, la **Historia #1** será el setup mínimo ejecutable del stack definido en `AGENTS.md` y la **Historia #2** será el flujo mínimo usable de punta a punta (*Walking Skeleton*).
  - Si el proyecto ya existe, arranca directamente con la historia vertical de menor fricción.
- **Tamaño acotado:** Máximo 10 a 15 historias. Una sola línea por historia, sin criterios de aceptación ni estimaciones todavía.

## Formato de salida
Presenta primero la propuesta en el chat con este formato exacto:

```markdown
# Backlog del Proyecto

## Resumen
<1 o 2 líneas sobre qué es el sistema y para quién es>

## Historias de Usuario
- [ ] **#1** Como <actor>, quiero <acción>, para <beneficio>.
- [ ] **#2** Como <actor>, quiero <acción>, para <beneficio>. (Requiere: #1)
- [ ] **#3** Como <actor>, quiero <acción>, para <beneficio>.