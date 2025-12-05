import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Property } from '../types/property.types';
import { propertyApi } from '../services/api.service';
import './PropertyDetail.css';

function PropertyDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [property, setProperty] = useState<Property | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (id) {
      loadProperty(id);
    }
  }, [id]);

  const loadProperty = async (propertyId: string) => {
    try {
      setLoading(true);
      setError(null);
      const data = await propertyApi.getById(propertyId);
      setProperty(data);
    } catch (err) {
      setError('Bien non trouvé');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!property || !window.confirm('Êtes-vous sûr de vouloir supprimer ce bien ?')) {
      return;
    }

    try {
      await propertyApi.delete(property.id);
      navigate('/');
    } catch (err) {
      setError('Erreur lors de la suppression');
      console.error(err);
    }
  };

  if (loading) {
    return <div className="loading">Chargement...</div>;
  }

  if (error || !property) {
    return (
      <div className="error-container">
        <div className="error">{error || 'Bien non trouvé'}</div>
        <Link to="/" className="btn btn-primary">
          Retour à la liste
        </Link>
      </div>
    );
  }

  const formatPrice = (price: number, type?: string) => {
    if (type === 'rent') {
      return `${price.toLocaleString('fr-FR')} €/mois`;
    }
    return `${price.toLocaleString('fr-FR')} €`;
  };

  return (
    <div className="property-detail">
      <Link to="/" className="back-link">← Retour à la liste</Link>

      <div className="property-detail-card">
        <div className="property-detail-header">
          <div>
            <h1>{property.title}</h1>
            <div className="property-detail-meta">
              <span className="property-type">
                {property.type === 'rent' ? 'Location' : 'Vente'}
              </span>
              <span className="property-city">📍 {property.city}</span>
            </div>
          </div>
          <div className="property-detail-price">
            {formatPrice(property.price, property.type)}
          </div>
        </div>

        <div className="property-detail-body">
          <div className="property-detail-info">
            <div className="info-item">
              <span className="info-label">Surface</span>
              <span className="info-value">{property.surface} m²</span>
            </div>
            <div className="info-item">
              <span className="info-label">Ville</span>
              <span className="info-value">{property.city}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Type</span>
              <span className="info-value">
                {property.type === 'rent' ? 'Location' : 'Vente'}
              </span>
            </div>
          </div>

          {property.description && (
            <div className="property-detail-description">
              <h3>Description</h3>
              <p>{property.description}</p>
            </div>
          )}
        </div>

        <div className="property-detail-actions">
          <Link to={`/property/${property.id}/edit`} className="btn btn-primary">
            Modifier
          </Link>
          <button onClick={handleDelete} className="btn btn-danger">
            Supprimer
          </button>
        </div>
      </div>
    </div>
  );
}

export default PropertyDetail;

