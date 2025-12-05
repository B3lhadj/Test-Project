export interface Property {
  id: string;
  title: string;
  city: string;
  price: number;
  surface: number;
  description?: string;
  type?: 'sale' | 'rent';
}

export interface CreatePropertyDto {
  title: string;
  city: string;
  price: number;
  surface: number;
  description?: string;
  type?: 'sale' | 'rent';
}

export interface UpdatePropertyDto extends Partial<CreatePropertyDto> {}

