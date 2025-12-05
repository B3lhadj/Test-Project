import { Routes, Route, Link } from 'react-router-dom';
import PropertyList from './pages/PropertyList';
import PropertyDetail from './pages/PropertyDetail';
import PropertyForm from './pages/PropertyForm';
import './App.css';

function App() {
  return (
    <div className="app">
      <nav className="navbar">
        <Link to="/" className="nav-logo">
          Immobilier
        </Link>
        <Link to="/" className="nav-link">
          Liste des biens
        </Link>
      </nav>

      <main className="main-content">
        <Routes>
          <Route path="/" element={<PropertyList />} />
          <Route path="/property/:id" element={<PropertyDetail />} />
          <Route path="/property/new" element={<PropertyForm />} />
          <Route path="/property/:id/edit" element={<PropertyForm />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;

