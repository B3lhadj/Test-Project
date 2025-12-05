import { PropertyModel } from '../models/property.model';
import { Property } from '../models/property.model';
import { CreatePropertyDto, UpdatePropertyDto } from '../schemas/property.schema';

export class PropertyService {
  static getAllProperties(): Property[] {
    return PropertyModel.findAll();
  }

  static getPropertyById(id: string): Property | null {
    const property = PropertyModel.findById(id);
    return property || null;
  }

  static createProperty(data: CreatePropertyDto): Property {
    return PropertyModel.create(data);
  }

  static updateProperty(id: string, data: UpdatePropertyDto): Property | null {
    return PropertyModel.update(id, data);
  }

  static deleteProperty(id: string): boolean {
    return PropertyModel.delete(id);
  }
}

