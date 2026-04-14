## Prompt Engineering (Frontend & Backend)

## Estrategia de Prompt Engineering

Durante el desarrollo del proyecto (frontend y backend), se utilizó un enfoque estructurado de prompt engineering para guiar la generación de código, arquitectura y buenas prácticas.

Los prompts fueron diseñados para:

- Definir claramente el contexto técnico
- Especificar restricciones (tecnologías, arquitectura)
- Obtener respuestas alineadas con estándares profesionales
- Simular acompañamiento tipo tech lead

## Prompt 1 — Setup inicial con buenas prácticas

Necesito crear una aplicación pequeña en React usando Next.js con TypeScript.

Requisitos:

- Usar estructura basada en Atomic Design (atoms, molecules, organisms, templates, pages)
- Implementar pruebas con Jest y React Testing Library
- Seguir la metodología TDD (primero test, luego implementación)
- Aplicar un flujo de Git profesional con ramas (main, integration, laboratory, feature/*)
- Mantener una estructura de carpetas limpia y escalable

La funcionalidad debe ser sencilla (por ejemplo, una lista de tareas), pero el enfoque debe estar en la arquitectura, testing y calidad de código.

## Prompt 2 — Aplicación estricta de TDD

Estoy implementando un componente en React con TypeScript.

Quiero seguir estrictamente TDD:

- Primero escribir un test que falle usando Jest y React Testing Library
- Luego implementar el código mínimo para que pase
- Finalmente refactorizar si es necesario

Ayúdame a estructurar tanto el test como la implementación para un componente reutilizable (por ejemplo, Button o Input), siguiendo principios de Atomic Design.

## Prompt 3 — Escalamiento a Atomic Design real

Ya tengo algunos componentes básicos creados en React.

Ayúdame a organizarlos usando Atomic Design:

- Atoms (elementos básicos)
- Molecules (composición de elementos)
- Organisms (secciones más complejas)

Además, explícame cómo deben conectarse correctamente y cómo mantener una buena separación de responsabilidades.

Usa un ejemplo real como TaskItem y TaskList.

## Conclusiones

Se realizaron todas las validaciones de funcionamiento de cada componente, funcionalidad y test, confirmando que cumpla con cada uno de los requisitos de arquitectura
para el desarrollo de la actividad.