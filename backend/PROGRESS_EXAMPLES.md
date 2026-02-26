# Exemples et Tests du Système de Progression

## Tests avec cURL

### 1. Obtenir la progression pour un utilisateur

```bash
curl -X GET "http://localhost:5000/api/progress/user/507f1f77bcf86cd799439011" \
  -H "Authorization: Bearer YOUR_TOKEN"
```

### 2. Obtenir la progression pour une ressource spécifique

```bash
curl -X GET "http://localhost:5000/api/progress/user/507f1f77bcf86cd799439011/resource/507f1f77bcf86cd799439012" \
  -H "Authorization: Bearer YOUR_TOKEN"
```

### 3. Mettre à jour la progression

```bash
curl -X PUT "http://localhost:5000/api/progress/user/507f1f77bcf86cd799439011/resource/507f1f77bcf86cd799439012" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "percentage": 50,
    "timeSpent": 600,
    "notes": "Ressource très utile"
  }'
```

### 4. Marquer une ressource comme complétée

```bash
curl -X POST "http://localhost:5000/api/progress/user/507f1f77bcf86cd799439011/resource/507f1f77bcf86cd799439012/complete" \
  -H "Authorization: Bearer YOUR_TOKEN"
```

### 5. Réinitialiser la progression

```bash
curl -X POST "http://localhost:5000/api/progress/user/507f1f77bcf86cd799439011/resource/507f1f77bcf86cd799439012/reset" \
  -H "Authorization: Bearer YOUR_TOKEN"
```

### 6. Obtenir la progression du chemin d'apprentissage

```bash
curl -X GET "http://localhost:5000/api/progress/user/507f1f77bcf86cd799439011/path/507f1f77bcf86cd799439013" \
  -H "Authorization: Bearer YOUR_TOKEN"
```

### 7. Supprimer une progression (Admin)

```bash
curl -X DELETE "http://localhost:5000/api/progress/user/507f1f77bcf86cd799439011/resource/507f1f77bcf86cd799439012" \
  -H "Authorization: Bearer YOUR_ADMIN_TOKEN"
```

## Tests avec Postman/Insomnia

### Collection de tests

1. **Créer une nouvelle collection**: "Progress Tracking"

2. **Créer les variables d'environnement**:
   - `base_url`: http://localhost:5000
   - `user_id`: 507f1f77bcf86cd799439011
   - `resource_id`: 507f1f77bcf86cd799439012
   - `path_id`: 507f1f77bcf86cd799439013
   - `token`: YOUR_JWT_TOKEN

3. **Créer les requêtes**:

#### Requête: Get User Progress
```
GET {{base_url}}/api/progress/user/{{user_id}}?status=in_progress&sortBy=lastAccessed
Authorization: Bearer {{token}}
```

#### Requête: Get Resource Progress
```
GET {{base_url}}/api/progress/user/{{user_id}}/resource/{{resource_id}}
Authorization: Bearer {{token}}
```

#### Requête: Update Progress
```
PUT {{base_url}}/api/progress/user/{{user_id}}/resource/{{resource_id}}
Authorization: Bearer {{token}}

{
  "percentage": 65,
  "timeSpent": 900,
  "notes": "Très bien expliqué"
}
```

#### Requête: Complete Resource
```
POST {{base_url}}/api/progress/user/{{user_id}}/resource/{{resource_id}}/complete
Authorization: Bearer {{token}}
```

#### Requête: Reset Progress
```
POST {{base_url}}/api/progress/user/{{user_id}}/resource/{{resource_id}}/reset
Authorization: Bearer {{token}}
```

#### Requête: Get Learning Path Progress
```
GET {{base_url}}/api/progress/user/{{user_id}}/path/{{path_id}}
Authorization: Bearer {{token}}
```

## Tests d'Intégration Frontend

### Hook React pour auto-tracking

```javascript
import { useEffect, useState } from 'react';

export function useProgressTracking(userId, resourceId) {
  const [progress, setProgress] = useState(null);
  const [loading, setLoading] = useState(false);
  const startTime = useRef(Date.now());

  useEffect(() => {
    // Charger la progression existante
    fetchProgress();

    // Nettoyer: envoyer le temps passé quand on quitte
    return () => {
      updateTimeSpent();
    };
  }, [userId, resourceId]);

  const fetchProgress = async () => {
    try {
      setLoading(true);
      const response = await fetch(
        `/api/progress/user/${userId}/resource/${resourceId}`,
        { headers: { 'Authorization': `Bearer ${token}` } }
      );
      const data = await response.json();
      setProgress(data.data);
    } catch (error) {
      console.error('Erreur:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateProgress = async (percentage) => {
    try {
      const response = await fetch(
        `/api/progress/user/${userId}/resource/${resourceId}`,
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify({ percentage })
        }
      );
      const data = await response.json();
      setProgress(data.data);
    } catch (error) {
      console.error('Erreur:', error);
    }
  };

  const completeResource = async () => {
    try {
      const response = await fetch(
        `/api/progress/user/${userId}/resource/${resourceId}/complete`,
        {
          method: 'POST',
          headers: { 'Authorization': `Bearer ${token}` }
        }
      );
      const data = await response.json();
      setProgress(data.data);
    } catch (error) {
      console.error('Erreur:', error);
    }
  };

  const updateTimeSpent = async () => {
    const timeSpent = Math.floor((Date.now() - startTime.current) / 1000);
    try {
      await fetch(`/api/progress/user/${userId}/resource/${resourceId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ timeSpent })
      });
    } catch (error) {
      console.error('Erreur:', error);
    }
  };

  return {
    progress,
    loading,
    updateProgress,
    completeResource
  };
}

// Utilisation
function ResourceViewer({ resourceId }) {
  const { user } = useAuth();
  const { progress, updateProgress, completeResource } = useProgressTracking(user._id, resourceId);

  if (!progress) return <Loading />;

  return (
    <div>
      <h1>Ressource</h1>
      <ProgressBar percentage={progress.percentage} />
      <p>Status: {progress.status}</p>
      
      <button onClick={() => updateProgress(50)}>
        Marquer 50%
      </button>
      
      <button onClick={completeResource}>
        Marquer complété
      </button>
    </div>
  );
}
```

## Tests de Performance

### Charger 1000 enregistrements de progression

```javascript
// Script Node.js
import mongoose from 'mongoose';
import Progress from './models/ProgressModel.js';

async function seedProgress() {
  const userIds = ['uid1', 'uid2', 'uid3']; // Sample IDs
  const resourceIds = Array.from({ length: 100 }, (_, i) => `rid${i}`);
  
  const progressData = userIds.flatMap(userId =>
    resourceIds.map(resourceId => ({
      user: mongoose.Types.ObjectId(userId),
      resource: mongoose.Types.ObjectId(resourceId),
      status: ['not_started', 'in_progress', 'completed'][Math.floor(Math.random() * 3)],
      percentage: Math.floor(Math.random() * 101),
      timeSpent: Math.floor(Math.random() * 7200),
      lastAccessed: new Date(Date.now() - Math.random() * 86400000)
    }))
  );

  await Progress.insertMany(progressData);
  console.log('✅ Progression seed completed');
}

seedProgress().catch(console.error);
```

### Mesurer les performances

```bash
# Avec Node.js
time node seedProgress.js

# Query time
curl -w "@curl-format.txt" -o /dev/null -s "http://localhost:5000/api/progress/user/uid1"
```

## Scénarios de Test

### Scénario 1: Utilisateur complète une ressource

1. User accède à la ressource → `percentage: 5%`, `status: 'in_progress'`
2. User lire contenu (30 min) → `percentage: 70%`, `timeSpent: 1800s`
3. User complète → `percentage: 100%`, `status: 'completed'`

### Scénario 2: Chemin d'apprentissage complet

1. Charger statistiques du chemin
2. Voir les ressources complétées/en cours
3. Voir le progrès global

### Scénario 3: Multi-utilisateurs

1. 10 utilisateurs accèdent à 50 ressources
2. Vérifier que les progressions sont isolées
3. Vérifier les statistiques d'agrégation

## Debugging

### Logs suggérés

```javascript
// Dans progressController.js
console.log('[PROGRESS]', {
  userId: req.params.userId,
  resourceId: req.params.resourceId,
  action: 'update',
  percentage: req.body.percentage,
  timestamp: new Date()
});
```

### Vérifier les données en MongoDB

```javascript
use elearning;
db.progresses.find({ status: 'completed' }).count();
db.progresses.aggregate([
  { $group: { _id: null, avgPercentage: { $avg: '$percentage' } } }
]);
```

## Troubleshooting

| Problème | Solution |
|----------|----------|
| 403 Unauthorized | Vérifier le token JWT et les permissions |
| 404 No progress found | Créer une progression d'abord avec PUT |
| Percentage invalide | Vérifier que percentage est entre 0 et 100 |
| timeSpent non mis à jour | Vérifier que timeSpent est en secondes (nombre positif) |
| Aggregation échoue | Vérifier les IDs MongoDB dans resourceData.learningPath |

