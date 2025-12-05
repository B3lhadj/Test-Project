import { Link } from 'react-router-dom';
import { Property } from '../types/property.types';
import './PropertyCard.css';

interface PropertyCardProps {
  property: Property;
}

function PropertyCard({ property }: PropertyCardProps) {
  const formatPrice = (price: number, type?: string) => {
    if (type === 'rent') {
      return `${price.toLocaleString('fr-FR')} €/mois`;
    }
    return `${price.toLocaleString('fr-FR')} €`;
  };

  return (
    <div className="property-card">
      <div className="property-card-header">
        <h3 className="property-card-title">{property.title}</h3>
        <span className="property-card-type">
          {property.type === 'rent' ? 'Location' : 'Vente'}
        </span>
      </div>
      
      <div className="property-card-body">
        <div className="property-card-info">
          <span className="property-card-city">📍 {property.city}</span>
          <span className="property-card-surface">📐 {property.surface} m²</span>
        </div>
        
        <div className="property-card-price">
          {formatPrice(property.price, property.type)}
        </div>
        
        {property.description && (
          <p className="property-card-description">{property.description}</p>
        )}
      </div>

      <div className="property-card-actions">
        <Link to={`/property/${property.id}`} className="btn btn-primary">
          Voir
        </Link>
        <Link to={`/property/${property.id}/edit`} className="btn btn-secondary">
          Modifier
        </Link>
      </div>
    </div>
  );
}

export default PropertyCard;

