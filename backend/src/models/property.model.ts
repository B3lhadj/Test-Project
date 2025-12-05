export interface Property {
  id: string;
  title: string;
  city: string;
  price: number;
  surface: number;
  description?: string;
  type?: 'sale' | 'rent';
}

let properties: Property[] = [
  {
    id: '1',
    title: 'Appartement moderne centre-ville',
    city: 'Paris',
    price: 350000,
    surface: 65,
    description: 'Bel appartement rénové avec balcon',
    type: 'sale'
  },
  {
    id: '2',
    title: 'Maison avec jardin',
    city: 'Lyon',
    price: 1200,
    surface: 120,
    description: 'Maison familiale avec grand jardin',
    type: 'rent'
  },
  {
    id: '3',
    title: 'Studio étudiant',
    city: 'Marseille',
    price: 450,
    surface: 25,
    description: 'Studio meublé proche université',
    type: 'rent'
  }
];

export class PropertyModel {
  static findAll(): Property[] {
    return properties;
  }

  static findById(id: string): Property | undefined {
    return properties.find(p => p.id === id);
  }

  static create(property: Omit<Property, 'id'>): Property {
    const newProperty: Property = {
      ...property,
      id: Date.now().toString()
    };
    properties.push(newProperty);
    return newProperty;
  }

  static update(id: string, updates: Partial<Property>): Property | null {
    const index = properties.findIndex(p => p.id === id);
    if (index === -1) return null;
    
    properties[index] = { ...properties[index], ...updates };
    return properties[index];
  }

  static delete(id: string): boolean {
    const index = properties.findIndex(p => p.id === id);
    if (index === -1) return false;
    
    properties.splice(index, 1);
    return true;
  }
}

