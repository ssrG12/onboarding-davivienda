import swaggerJsdoc from 'swagger-jsdoc';

export const specs = swaggerJsdoc({
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Tasks API',
      version: '1.0.0',
      description: 'Simple API for managing tasks',
    },
  },
  apis: ['./src/app/api/**/*.ts'], // 👈 donde leer comentarios
});