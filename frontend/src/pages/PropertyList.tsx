import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Property } from '../types/property.types';
import { propertyApi } from '../services/api.service';
import PropertyCard from '../components/PropertyCard';
import './PropertyList.css';

function PropertyList() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadProperties();
  }, []);

  const loadProperties = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await propertyApi.getAll();
      setProperties(data);
    } catch (err: any) {
      const errorMessage = err?.response?.data?.error || err?.message || 'Erreur lors du chargement des biens';
      setError(`Erreur: ${errorMessage}. Vérifiez que le backend est démarré sur http://localhost:3000`);
      console.error('Erreur détaillée:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Êtes-vous sûr de vouloir supprimer ce bien ?')) {
      return;
    }

    try {
      await propertyApi.delete(id);
      setProperties(properties.filter(p => p.id !== id));
    } catch (err) {
      setError('Erreur lors de la suppression');
      console.error(err);
    }
  };

  if (loading) {
    return <div className="loading">Chargement...</div>;
  }

  if (error) {
    return <div className="error">{error}</div>;
  }

  return (
    <div className="property-list">
      <div className="property-list-header">
        <h1>Liste des biens immobiliers</h1>
        <Link to="/property/new" className="btn btn-create">
          + Ajouter un bien
        </Link>
      </div>

      {properties.length === 0 ? (
        <div className="empty-state">
          <p>Aucun bien disponible</p>
          <Link to="/property/new" className="btn btn-primary">
            Ajouter le premier bien
          </Link>
        </div>
      ) : (
        <div className="property-grid">
          {properties.map(property => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      )}
    </div>
  );
}

export default PropertyList;

