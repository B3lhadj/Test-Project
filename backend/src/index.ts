import Fastify from 'fastify';
import cors from '@fastify/cors';
import { propertyRoutes } from './routes/property.routes';

const fastify = Fastify({
  logger: true
});

async function build() {
  await fastify.register(cors, {
    origin: true
  });

  await fastify.register(propertyRoutes, { prefix: '/api/properties' });

  return fastify;
}

async function start() {
  try {
    const app = await build();
    await app.listen({ port: 3000, host: '0.0.0.0' });
    console.log('Server running on http://localhost:3000');
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
}

start();

