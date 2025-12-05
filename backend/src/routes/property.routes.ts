import { FastifyInstance, FastifyRequest, FastifyReply } from 'fastify';
import { PropertyService } from '../services/property.service';
import {
  createPropertySchema,
  updatePropertySchema,
  propertyParamsSchema
} from '../schemas/property.schema';

async function propertyRoutes(fastify: FastifyInstance) {
  fastify.get('/', async (request: FastifyRequest, reply: FastifyReply) => {
    try {
      const properties = PropertyService.getAllProperties();
      return reply.send(properties);
    } catch (error: any) {
      fastify.log.error(error);
      return reply.status(500).send({ error: error.message || 'Internal server error' });
    }
  });

  fastify.get(
    '/:id',
    async (
      request: FastifyRequest<{ Params: { id: string } }>,
      reply: FastifyReply
    ) => {
      try {
        const { id } = propertyParamsSchema.parse(request.params);
        const property = PropertyService.getPropertyById(id);

        if (!property) {
          return reply.status(404).send({ error: 'Property not found' });
        }

        return reply.send(property);
      } catch (error: any) {
        if (error.name === 'ZodError') {
          return reply.status(400).send({ error: 'Invalid ID format', details: error.errors });
        }
        fastify.log.error(error);
        return reply.status(500).send({ error: error.message || 'Internal server error' });
      }
    }
  );

  fastify.post(
    '/',
    async (
      request: FastifyRequest<{ Body: unknown }>,
      reply: FastifyReply
    ) => {
      try {
        const data = createPropertySchema.parse(request.body);
        const property = PropertyService.createProperty(data);
        return reply.status(201).send(property);
      } catch (error: any) {
        if (error.name === 'ZodError') {
          return reply.status(400).send({ 
            error: 'Validation error', 
            details: error.errors 
          });
        }
        fastify.log.error(error);
        return reply.status(500).send({ error: error.message || 'Internal server error' });
      }
    }
  );

  fastify.put(
    '/:id',
    async (
      request: FastifyRequest<{ Params: { id: string }; Body: unknown }>,
      reply: FastifyReply
    ) => {
      try {
        const { id } = propertyParamsSchema.parse(request.params);
        const data = updatePropertySchema.parse(request.body);
        const property = PropertyService.updateProperty(id, data);

        if (!property) {
          return reply.status(404).send({ error: 'Property not found' });
        }

        return reply.send(property);
      } catch (error: any) {
        if (error.name === 'ZodError') {
          return reply.status(400).send({ 
            error: 'Validation error', 
            details: error.errors 
          });
        }
        fastify.log.error(error);
        return reply.status(500).send({ error: error.message || 'Internal server error' });
      }
    }
  );

  fastify.delete(
    '/:id',
    async (
      request: FastifyRequest<{ Params: { id: string } }>,
      reply: FastifyReply
    ) => {
      try {
        const { id } = propertyParamsSchema.parse(request.params);
        const deleted = PropertyService.deleteProperty(id);

        if (!deleted) {
          return reply.status(404).send({ error: 'Property not found' });
        }

        return reply.status(204).send();
      } catch (error: any) {
        if (error.name === 'ZodError') {
          return reply.status(400).send({ error: 'Invalid ID format', details: error.errors });
        }
        fastify.log.error(error);
        return reply.status(500).send({ error: error.message || 'Internal server error' });
      }
    }
  );
}

export { propertyRoutes };

