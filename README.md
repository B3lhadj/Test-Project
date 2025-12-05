# Application Immobilière - React + Fastify

Application immobilière complète avec architecture scalable, backend Fastify et frontend React.

## Architecture

### Backend (Fastify)

Structure multi-couches pour une scalabilité optimale :

```
backend/
├── src/
│   ├── index.ts              # Point d'entrée
│   ├── routes/               # Routes API
│   │   └── property.routes.ts
│   ├── services/             # Logique métier
│   │   └── property.service.ts
│   ├── models/               # Modèles de données
│   │   └── property.model.ts
│   └── schemas/              # Validation Zod
│       └── property.schema.ts
```

**Choix d'architecture :**
- Séparation claire des responsabilités (routes/services/models)
- Validation avec Zod pour la sécurité et le typage
- TypeScript strict pour la robustesse
- Structure modulaire facilement extensible

### Frontend (React)

Organisation par fonctionnalités :

```
frontend/
├── src/
│   ├── components/           # Composants réutilisables
│   │   ├── PropertyCard.tsx
│   │   └── PropertyCard.css
│   ├── pages/                # Pages/écrans
│   │   ├── PropertyList.tsx
│   │   ├── PropertyDetail.tsx
│   │   └── PropertyForm.tsx
│   ├── services/             # Appels API
│   │   └── api.service.ts
│   ├── types/                # Types TypeScript
│   │   └── property.types.ts
│   ├── App.tsx
│   └── main.tsx
```

**Choix d'architecture :**
- Composants isolés et réutilisables
- Services API centralisés
- Types partagés pour la cohérence
- Routing avec React Router

## Installation et lancement

### Prérequis

- Node.js (version 18 ou supérieure)
- npm

### Backend

```bash
cd backend
npm install
npm run dev
```

Le serveur démarre sur `http://localhost:3000`

### Frontend

Dans un autre terminal :

```bash
cd frontend
npm install
npm run dev
```

L'application démarre sur `http://localhost:5173`

**Note** : Les deux serveurs doivent être démarrés simultanément pour que l'application fonctionne correctement.

## Fonctionnalités

### Backend API

- `GET /api/properties` - Liste tous les biens
- `GET /api/properties/:id` - Détail d'un bien
- `POST /api/properties` - Créer un bien
- `PUT /api/properties/:id` - Modifier un bien
- `DELETE /api/properties/:id` - Supprimer un bien

### Frontend

1. **Liste des biens** - Affichage en cards avec titre, ville, prix, surface
2. **Détail d'un bien** - Affichage complet avec toutes les informations
3. **Création/Édition** - Formulaire validé avec gestion d'erreurs

## Technologies utilisées

- **Backend**: Fastify, TypeScript, Zod
- **Frontend**: React, TypeScript, React Router, Vite, Axios
- **Validation**: Zod (backend)
- **Styling**: CSS moderne avec animations et responsive

## Évolutions possibles

Si j'avais plus de temps, j'ajouterais :

1. **Gestion d'état avancée** : Zustand ou React Query pour le cache et la synchronisation
2. **Filtres et recherche** : Filtrage par ville, prix, type, surface
3. **Pagination** : Pour gérer de grandes listes de biens
4. **Authentification** : Système d'authentification JWT
5. **Upload d'images** : Gestion de photos pour les biens
6. **Tests** : Tests unitaires et d'intégration
7. **Base de données** : Migration vers PostgreSQL avec Prisma
8. **Cache** : Redis pour améliorer les performances
9. **Documentation API** : Swagger/OpenAPI
10. **CI/CD** : Pipeline de déploiement automatisé

## Points forts de l'architecture

- **Scalabilité** : Structure modulaire permettant d'ajouter facilement de nouvelles fonctionnalités
- **Maintenabilité** : Code propre, typé et bien organisé
- **Sécurité** : Validation stricte des données avec Zod
- **Performance** : Architecture légère et optimisée
- **Évolutivité** : Prêt à accueillir de nouvelles features sans refactoring majeur

