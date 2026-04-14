## Prompt Engineering (Frontend & Backend)

## Estrategia de Prompt Engineering

Durante el desarrollo del proyecto (frontend y backend), se utilizó un enfoque estructurado de prompt engineering para guiar la generación de código, arquitectura y buenas prácticas.

Los prompts fueron diseñados para:

- Definir claramente el contexto técnico
- Especificar restricciones (tecnologías, arquitectura)
- Obtener respuestas alineadas con estándares profesionales
- Simular acompañamiento tipo tech lead

## Prompt 1 — Backend con arquitectura hexagonal

Necesito construir un backend simple usando Next.js (API routes) con TypeScript.

Requisitos:

- Seguir arquitectura hexagonal (domain, application, infrastructure, interfaces)
- Separar completamente la lógica de negocio de la capa de API
- Usar almacenamiento en memoria (sin base de datos)
- Exponer endpoints básicos tipo CRUD (por ejemplo, tareas)

Explícame la estructura de carpetas y guíame paso a paso implementando cada capa como en un entorno profesional.

## Prompt 2 — Documentación con OpenAPI

Tengo una API funcionando en Next.js.

Quiero documentarla usando OpenAPI (Swagger).

Requisitos:

- Generar especificación OpenAPI a partir de anotaciones en el código
- Documentar endpoints, request body y respuestas
- Exponer un endpoint /api/docs

Guíame paso a paso y muéstrame buenas prácticas para documentación de APIs.

## Prompt 3 — Integración Frontend ↔ Backend

Tengo un frontend en Next.js y un backend también en Next.js corriendo en diferentes puertos.

Ayúdame a conectarlos correctamente:

- Reemplazar el estado local por llamadas a la API (fetch)
- Manejar operaciones GET, POST y DELETE
- Configurar variables de entorno para la URL base del API
- Resolver problemas comunes como CORS

Explícamelo paso a paso como en un entorno real de producción.

## Conclusiones

Se realizaron todas las validaciones de funcionamiento de cada componente, funcionalidad y test, confirmando que cumpla con cada uno de los requisitos de arquitectura
para el desarrollo de la actividad.