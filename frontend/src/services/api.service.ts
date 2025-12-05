import axios from 'axios';
import { Property, CreatePropertyDto, UpdatePropertyDto } from '../types/property.types';

const isDevelopment = import.meta.env.DEV;
const baseURL = isDevelopment 
  ? 'http://localhost:3000/api/properties'
  : '/api/properties';

const api = axios.create({
  baseURL,
  headers: {
    'Content-Type': 'application/json'
  },
  timeout: 10000
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.code === 'ECONNREFUSED' || error.message.includes('Network Error')) {
      error.message = 'Impossible de se connecter au serveur. Vérifiez que le backend est démarré sur http://localhost:3000';
    }
    return Promise.reject(error);
  }
);

export const propertyApi = {
  getAll: async (): Promise<Property[]> => {
    const response = await api.get<Property[]>('/');
    return response.data;
  },

  getById: async (id: string): Promise<Property> => {
    const response = await api.get<Property>(`/${id}`);
    return response.data;
  },

  create: async (data: CreatePropertyDto): Promise<Property> => {
    const response = await api.post<Property>('/', data);
    return response.data;
  },

  update: async (id: string, data: UpdatePropertyDto): Promise<Property> => {
    const response = await api.put<Property>(`/${id}`, data);
    return response.data;
  },

  delete: async (id: string): Promise<void> => {
    await api.delete(`/${id}`);
  }
};

