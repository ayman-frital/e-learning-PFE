# Système de Suivi de Progression Utilisateur

## Vue d'ensemble

Un système complet de suivi de la progression des utilisateurs à travers les ressources d'apprentissage et les chemins d'apprentissage.

## Modèle de Données (ProgressModel)

### Schéma

```javascript
{
  user: ObjectId,              // Référence à l'utilisateur
  resource: ObjectId,          // Référence à la ressource
  status: String,              // 'not_started' | 'in_progress' | 'completed'
  percentage: Number,          // 0-100
  lastAccessed: Date,          // Dernière accès à la ressource
  completedAt: Date,           // Date de complétion (null si non complété)
  timeSpent: Number,           // Temps passé en secondes
  notes: String,               // Notes utilisateur (optionnel)
  timestamps: true             // createdAt, updatedAt
}
```

### Indices

- `{ user: 1, resource: 1 }` - Unique - Empêche les doublons
- `{ user: 1, status: 1 }` - Requêtes filtrées par utilisateur et statut
- `{ lastAccessed: -1 }` - Tri par accès récent

### Auto-Hooks (Pre-save)

1. **Auto-complétion**: Si `percentage === 100`, défaut `status` à `'completed'`
2. **Auto-démarrage**: Si `percentage > 0` et `status === 'not_started'`, défaut à `'in_progress'`
3. **Timestamp**: `lastAccessed` mis à jour automatiquement

## Routes API

### 1. Obtenir la progression de l'utilisateur

```
GET /api/progress/user/:userId
Query: ?status=in_progress&sortBy=lastAccessed
```

**Paramètres:**
- `status` (optionnel): `not_started`, `in_progress`, `completed`
- `sortBy` (optionnel): `lastAccessed` (défaut), `percentage`, `timeSpent`

**Réponse:**
```json
{
  "success": true,
  "data": {
    "progress": [
      {
        "_id": "...",
        "user": "...",
        "resource": { "title": "...", "_id": "..." },
        "status": "in_progress",
        "percentage": 45,
        "lastAccessed": "2026-02-18T10:30:00Z",
        "timeSpent": 1800,
        "completedAt": null
      }
    ],
    "stats": {
      "total": 10,
      "notStarted": 3,
      "inProgress": 5,
      "completed": 2,
      "averagePercentage": "42.50"
    }
  }
}
```

### 2. Obtenir la progression pour une ressource

```
GET /api/progress/user/:userId/resource/:resourceId
```

**Réponse:**
```json
{
  "success": true,
  "data": {
    "_id": "...",
    "percentage": 65,
    "status": "in_progress",
    "timeSpent": 2400,
    "lastAccessed": "2026-02-18T11:00:00Z"
  }
}
```

### 3. Mettre à jour la progression

```
PUT /api/progress/user/:userId/resource/:resourceId
```

**Body:**
```json
{
  "percentage": 75,
  "timeSpent": 300,
  "notes": "Ressource utile"
}
```

**Comportement:**
- Crée un enregistrement si n'existe pas
- Met à jour `lastAccessed` automatiquement
- Incrémente `timeSpent`
- Déclenchche les hooks auto-update

### 4. Marquer une ressource comme complétée

```
POST /api/progress/user/:userId/resource/:resourceId/complete
```

**Effet:**
- Définit `percentage` à 100
- Définit `status` à `'completed'`
- Défaut `completedAt` à maintenant

### 5. Réinitialiser la progression

```
POST /api/progress/user/:userId/resource/:resourceId/reset
```

**Effet:**
- `percentage` = 0
- `status` = `'not_started'`
- `completedAt` = null
- `timeSpent` = 0

### 6. Obtenir la progression du chemin d'apprentissage

```
GET /api/progress/user/:userId/path/:pathId
```

**Réponse:**
```json
{
  "success": true,
  "data": {
    "totalResources": 15,
    "completedResources": 8,
    "inProgressResources": 5,
    "averagePercentage": 62.5,
    "totalTimeSpent": 7200,
    "progressPercentage": 53
  }
}
```

### 7. Supprimer la progression (Admin)

```
DELETE /api/progress/user/:userId/resource/:resourceId
```

## Middlewares de Suivi Automatique

### 1. trackResourceAccess

Misé à jour automatiquement lorsqu'une ressource est consultée.

```javascript
import { trackResourceAccess } from '../middlewares/progressTracking.js';

// Utilisation:
router.get('/resources/:resourceId', authenticate, trackResourceAccess, (req, res) => {
  // req.userProgress contient la progression mise à jour
  res.json(req.userProgress);
});
```

**Comportement:**
- Crée un enregistrement si première visite (5% complétion initialement)
- Incrémente `percentage` de 2% à chaque visite (max 95%)
- Met à jour `lastAccessed`

### 2. trackTimeSpent

Suivi du temps passé sur une ressource.

```javascript
import { trackTimeSpent } from '../middlewares/progressTracking.js';

// Utilisation:
router.post('/resources/leave', authenticate, trackTimeSpent, (req, res) => {
  // req.body: { resourceId, timeSpent }
  res.json({ success: true });
});
```

### 3. autoIncrementProgress

Augmente manuellement la complétion.

```javascript
import { autoIncrementProgress } from '../middlewares/progressTracking.js';

// Utilisation - Progressive auto-increment
router.post('/progress/increment', authenticate, autoIncrementProgress, (req, res) => {
  // req.body: { resourceId, increment }
  // req.progressUpdate contient les new percentage/status
  res.json(req.progressUpdate);
});
```

## Exemple d'Intégration Complète

### Frontend (React)

```javascript
// Accès à une ressource
async function accessResource(resourceId) {
  try {
    // GET la ressource (trackResourceAccess middleware met à jour la progression)
    const response = await fetch(`/api/progress/user/${userId}/resource/${resourceId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ percentage: 25 })
    });
    
    const progress = await response.json();
    updateUIWithProgress(progress);
  } catch (error) {
    console.error('Erreur:', error);
  }
}

// Marquer comme complété
async function completeResource(resourceId) {
  const response = await fetch(`/api/progress/user/${userId}/resource/${resourceId}/complete`, {
    method: 'POST'
  });
  const data = await response.json();
  console.log('Ressource complétée:', data);
}

// Tracker le temps passé
function useResourceTracking(resourceId) {
  const [startTime] = useState(Date.now());
  
  useEffect(() => {
    return () => {
      // Au départ du composant
      const timeSpent = Math.floor((Date.now() - startTime) / 1000);
      fetch(`/api/progress/user/${userId}/time`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ resourceId, timeSpent })
      });
    };
  }, [resourceId, userId]);
}

// Dashboard
async function loadProgressDashboard() {
  const response = await fetch(`/api/progress/user/${userId}?status=in_progress&sortBy=lastAccessed`);
  const { data } = await response.json();
  
  console.log(`Total: ${data.stats.total}`);
  console.log(`En cours: ${data.stats.inProgress}`);
  console.log(`Complétés: ${data.stats.completed}`);
}
```

### Backend (Integration dans routes existantes)

```javascript
import { trackResourceAccess } from '../middlewares/progressTracking.js';

// Lors de la lecture d'une ressource
router.get('/:resourceId', authenticate, trackResourceAccess, async (req, res) => {
  const resource = await Resource.findById(req.params.resourceId);
  res.json({
    resource,
    currentProgress: req.userProgress
  });
});
```

## Sécurité

✅ **Authentification requise** - Toutes les routes nécessitent `authenticate`
✅ **Autorisation** - Les utilisateurs ne voient que leur propre progression
✅ **Validation** - Tous les paramètres validés avec express-validator
✅ **Admin uniquement** - Suppression limitée aux admins
✅ **Rate limiting** - Appliqué via `strictLimiter`

## Statistiques et Agrégations

### Progression globale par utilisateur

```javascript
const responses = await fetch(`/api/progress/user/${userId}`);
const { stats } = await responses.json();

{
  "total": 25,
  "notStarted": 5,
  "inProgress": 12,
  "completed": 8,
  "averagePercentage": 56.4
}
```

### Progression de chemin d'apprentissage

```javascript
const response = await fetch(`/api/progress/user/${userId}/path/${pathId}`);
const { progressPercentage, totalTimeSpent } = await response.json();
```

## Performance

- **Indices optimisés** pour requêtes rapides
- **Lean queries** pour réduire la consommation RAM
- **Agrégations pipelines** pour statistiques complexes
- **Async tracking** sans bloquer les réponses

## Futur

- [ ] CSV export de progression
- [ ] Notifications de complétion
- [ ] Badges et récompenses
- [ ] Comparaison social (leaderboards)
- [ ] Prédictibilité de complétion (ML)
- [ ] Plans d'étude personnalisés

## Fichiers

1. `models/ProgressModel.js` - Schéma MongoDB
2. `controllers/progressController.js` - Logique métier
3. `routes/progressRoutes.js` - Définition des routes
4. `middlewares/progressValidators.js` - Validation express-validator
5. `middlewares/progressTracking.js` - Middlewares automatiques
