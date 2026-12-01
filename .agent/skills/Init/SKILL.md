---
name: init
description: Inicializa un proyecto nuevo o existente creando su AGENTS.md con contexto, stack y constitución de ingeniería. Invocar manualmente con /init.
disable-model-invocation: true
---

# Inicialización de Proyecto (Noctua Engineering System)

Tu objetivo es establecer los cimientos técnicos y las reglas innegociables del proyecto en un único archivo `AGENTS.md` en la raíz, evitando la sobreingeniería desde el día cero.

## Flujo de trabajo

1. **Exploración silenciosa:**
   - Revisa si ya existen archivos en el directorio actual (código, `package.json`, `requirements.txt`, `README.md`, etc.).
   - Si el proyecto ya tiene código, analiza su estructura real antes de preguntar nada.

2. **Entrevista corta (Máximo 4 preguntas, una a la vez):**
   - Si falta contexto, hazme preguntas puntuales de UNA en UNA sobre:
     1. Propósito del proyecto y quién lo usará.
     2. Stack técnico deseado o confirmado (lenguaje, framework, base de datos, runner de tests).
     3. Decisiones arquitectónicas caras de cambiar después (ej. autenticación, manejo de fechas/zonas horarias, estructura de datos crítica).
     4. Cualquier restricción explícita (ej. sin dependencias externas, despliegue específico, idioma).

3. **Propuesta de `AGENTS.md`:**
   - Con mis respuestas, redáctame una propuesta de `AGENTS.md` (máximo 45 líneas en total) con estas 4 secciones exactas:
     - **Contexto y Objetivo:** 2 líneas claras sobre qué es el sistema.
     - **Stack y Comandos:** Lenguajes, frameworks y los comandos exactos para levantar el entorno, correr linters y ejecutar tests.
     - **Constitución (Reglas Innegociables):** 5 a 6 reglas cortas y verificables (ej. separación de lógica pura e interfaz, política estricta de dependencias nuevas, manejo de datos del usuario, idioma del código vs. UI, y regla de QA: *ninguna funcionalidad está terminada sin pruebas en verde*).
     - **Estado Actual:** Qué está construido hasta hoy (para proyectos nuevos: *"Proyecto recién inicializado, pendiente de `/backlog`"*).

4. **Confirmación:**
   - Muéstrame el contenido propuesto y **espera mi aprobación explícita** antes de crear o sobrescribir `AGENTS.md` en el disco.