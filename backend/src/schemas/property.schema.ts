import { z } from 'zod';

export const createPropertySchema = z.object({
  title: z.string().min(1, 'Le titre est requis'),
  city: z.string().min(1, 'La ville est requise'),
  price: z.number().positive('Le prix doit être positif'),
  surface: z.number().positive('La surface doit être positive'),
  description: z.string().optional(),
  type: z.enum(['sale', 'rent']).optional()
});

export const updatePropertySchema = createPropertySchema.partial();

export const propertyParamsSchema = z.object({
  id: z.string().min(1, 'ID requis')
});

export type CreatePropertyDto = z.infer<typeof createPropertySchema>;
export type UpdatePropertyDto = z.infer<typeof updatePropertySchema>;
export type PropertyParams = z.infer<typeof propertyParamsSchema>;

