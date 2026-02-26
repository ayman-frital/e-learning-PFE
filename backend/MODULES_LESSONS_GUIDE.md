# Système Module/Leçons pour los Learning Paths

## Vue d'ensemble

Structure hiérarchique complète pour les learning paths:
- **Learning Path** → **Modules** → **Lessons**

Avec CRUD complet, ordonnancement, et management des contenus.

---

## 📋 Modèles de Données

### Modèle Lesson

```javascript
{
  title: String,           // Requis, max 200 chars
  content: String,         // HTML/Markdown content
  videoUrl: String,        // URL vidéo (optionnel)
  duration: Number,        // Minutes
  order: Number,           // Position dans le module
  createdAt: Date,         // Auto
  updatedAt: Date          // Auto
}
```

**Indices:**
- `createdAt` - Tri par date

### Modèle Module

```javascript
{
  learningPath: ObjectId,  // Ref à LearningPath (Requis)
  title: String,           // Requis, max 200 chars
  description: String,     // Description du module
  order: Number,           // Position dans le chemin
  lessons: [ObjectId],     // Ref array à Lessons
  isPublished: Boolean,    // Défaut: false
  createdBy: ObjectId,     // Ref à User
  createdAt: Date,         // Auto
  updatedAt: Date          // Auto
}
```

**Indices:**
- `{ learningPath: 1, order: 1 }` - Récupération ordonnée
- `{ learningPath: 1, isPublished: 1 }` - Filtrage publié
- `createdAt` - Tri par date

**Pre-hooks:**
- Auto-delete lessons quand module supprimé
- Auto-update `updatedAt`

---

## 🔄 Endpoints API

### MODULES

#### 1. Créer un module
```
POST /api/path/:pathId/modules
Authorization: Bearer TOKEN (Admin)
```

**Body:**
```json
{
  "title": "Fondamentaux de JavaScript",
  "description": "Les bases de JS",
  "order": 0,
  "lessons": []
}
```

**Réponse (201):**
```json
{
  "success": true,
  "message": "Module created successfully",
  "data": {
    "_id": "...",
    "learningPath": "...",
    "title": "Fondamentaux de JavaScript",
    "order": 0,
    "lessons": [],
    "isPublished": false
  }
}
```

#### 2. Récupérer tous les modules d'un chemin
```
GET /api/path/:pathId/modules
Authorization: Bearer TOKEN
```

**Réponse (200):**
```json
{
  "success": true,
  "data": {
    "learningPath": {...},
    "modules": [
      {
        "_id": "...",
        "title": "Module 1",
        "order": 0,
        "lessons": [...],
        "totalLessons": 5
      }
    ],
    "totalModules": 1,
    "totalLessons": 15
  }
}
```

#### 3. Récupérer un module spécifique
```
GET /api/modules/:moduleId
Authorization: Bearer TOKEN
```

#### 4. Mettre à jour un module
```
PUT /api/modules/:moduleId
Authorization: Bearer TOKEN (Admin)
```

**Body:**
```json
{
  "title": "Nouveau titre",
  "description": "Nouvelle description",
  "isPublished": true
}
```

#### 5. Supprimer un module
```
DELETE /api/modules/:moduleId
Authorization: Bearer TOKEN (Admin)
```

**Effet:** Supprime le module ET toutes ses leçons

#### 6. Réordonner les modules
```
POST /api/path/:pathId/modules/reorder
Authorization: Bearer TOKEN (Admin)
```

**Body:**
```json
{
  "moduleOrder": [
    { "moduleId": "id1", "order": 0 },
    { "moduleId": "id2", "order": 1 },
    { "moduleId": "id3", "order": 2 }
  ]
}
```

---

### LESSONS

#### 1. Créer une leçon dans un module
```
POST /api/modules/:moduleId/lessons
Authorization: Bearer TOKEN (Admin)
```

**Body:**
```json
{
  "title": "Introduction à JS",
  "content": "<h1>Contenu HTML</h1>",
  "videoUrl": "https://youtube.com/watch?v=...",
  "duration": 15
}
```

**Réponse (201):**
```json
{
  "success": true,
  "message": "Lesson created successfully",
  "data": {
    "_id": "...",
    "title": "Introduction à JS",
    "content": "...",
    "videoUrl": "...",
    "duration": 15,
    "order": 0
  }
}
```

#### 2. Récupérer toutes les leçons d'un module
```
GET /api/modules/:moduleId/lessons
Authorization: Bearer TOKEN
```

**Réponse (200):**
```json
{
  "success": true,
  "data": {
    "module": {
      "_id": "...",
      "title": "Fondamentaux",
      "learningPath": {...}
    },
    "lessons": [...],
    "totalLessons": 5,
    "totalDuration": 75
  }
}
```

#### 3. Récupérer une leçon spécifique
```
GET /api/lessons/:lessonId
Authorization: Bearer TOKEN
```

#### 4. Mettre à jour une leçon
```
PUT /api/lessons/:lessonId
Authorization: Bearer TOKEN (Admin)
```

**Body:**
```json
{
  "title": "Nouveau titre",
  "content": "Nouveaucontenu",
  "duration": 20
}
```

#### 5. Supprimer une leçon
```
DELETE /api/lessons/:lessonId
Authorization: Bearer TOKEN (Admin)
```

#### 6. Réordonner les leçons
```
POST /api/modules/:moduleId/lessons/reorder
Authorization: Bearer TOKEN (Admin)
```

**Body:**
```json
{
  "lessonOrder": [
    { "lessonId": "id1", "order": 0 },
    { "lessonId": "id2", "order": 1 }
  ]
}
```

#### 7. Récupérer leçons par plusieurs modules (batch)
```
POST /api/lessons/batch
Authorization: Bearer TOKEN
```

**Body:**
```json
{
  "moduleIds": ["id1", "id2", "id3"]
}
```

**Réponse:**
```json
{
  "success": true,
  "data": [
    {
      "_id": "...",
      "title": "Module 1",
      "lessons": [...]
    }
  ]
}
```

---

## 🔒 Sécurité

| Opération | Permission |
|-----------|-----------|
| Lire modules/leçons | Authentifié |
| Créer modules/leçons | Admin |
| Mettre à jour modules/leçons | Admin |
| Supprimer modules/leçons | Admin |
| Réordonner modules/leçons | Admin |

✅ Validation complète avec express-validator
✅ Rate limiting appliqué
✅ Auto-cleanup quand module supprimé

---

## 📊 Cas d'Utilisation

### Créer un Learning Path Complet

```javascript
// 1. Créer learning path
POST /api/learning-paths
{
  "category": "Web Development",
  "subcategory": "JavaScript"
}
// → pathId = "123"

// 2. Créer modules
POST /api/path/123/modules
{ "title": "Fondamentaux", "order": 0 }
// → moduleId1 = "456"

POST /api/path/123/modules
{ "title": "Avancé", "order": 1 }
// → moduleId2 = "789"

// 3. Ajouter leçons au module 1
POST /api/modules/456/lessons
{ "title": "Variables", "duration": 10 }

POST /api/modules/456/lessons
{ "title": "Functions", "duration": 15 }

// 4. Récupérer structure complète
GET /api/path/123/modules
```

**Résultat:**
```json
{
  "modules": [
    {
      "title": "Fondamentaux",
      "order": 0,
      "lessons": [
        { "title": "Variables", "duration": 10 },
        { "title": "Functions", "duration": 15 }
      ]
    },
    {
      "title": "Avancé",
      "order": 1,
      "lessons": []
    }
  ]
}
```

---

## 🧪 Tests avec cURL

### Créer un module
```bash
curl -X POST "http://localhost:5000/api/path/PATH_ID/modules" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer TOKEN" \
  -d '{
    "title": "Fondamentaux",
    "description": "Les bases",
    "order": 0
  }'
```

### Créer une leçon
```bash
curl -X POST "http://localhost:5000/api/modules/MODULE_ID/lessons" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer TOKEN" \
  -d '{
    "title": "Introduction",
    "content": "<h1>Hello</h1>",
    "videoUrl": "https://youtube.com/...",
    "duration": 15
  }'
```

### Récupérer tous les modules
```bash
curl -X GET "http://localhost:5000/api/path/PATH_ID/modules" \
  -H "Authorization: Bearer TOKEN"
```

### Réordonner modules
```bash
curl -X POST "http://localhost:5000/api/path/PATH_ID/modules/reorder" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer TOKEN" \
  -d '{
    "moduleOrder": [
      { "moduleId": "id1", "order": 0 },
      { "moduleId": "id2", "order": 1 }
    ]
  }'
```

---

## 📈 Performance

- ✅ Indices MongoDB optimisés
- ✅ Lean queries pour RAM
- ✅ Population sélective
- ✅ Batch endpoint pour requêtes multiples
- ✅ Auto-cleanup des orphelins

---

## 🔗 Intégration avec Progress Tracking

Les leçons peuvent être trackées via le système Progress:

```
GET /api/progress/user/:userId/resource/:lessonId
PUT /api/progress/user/:userId/resource/:lessonId
POST /api/progress/user/:userId/resource/:lessonId/complete
```

---

## 📚 Fichiers

1. **`models/LessonModel.js`** - Schéma Lesson
2. **`models/ModuleModel.js`** - Schéma Module
3. **`controllers/lessonController.js`** - Logique Lesson (7 fonctions)
4. **`controllers/moduleController.js`** - Logique Module (6 fonctions)
5. **`routes/moduleRoutes.js`** - Routes CRUD
6. **`middlewares/moduleValidator.js`** - Validation

---

## 🚀 Démarrage

```bash
# Démarrer serveur
npm run dev

# Routes disponibles:
# POST   /api/path/:pathId/modules
# GET    /api/path/:pathId/modules
# GET    /api/modules/:moduleId
# PUT    /api/modules/:moduleId
# DELETE /api/modules/:moduleId
# POST   /api/path/:pathId/modules/reorder
#
# POST   /api/modules/:moduleId/lessons
# GET    /api/modules/:moduleId/lessons
# GET    /api/lessons/:lessonId
# PUT    /api/lessons/:lessonId
# DELETE /api/lessons/:lessonId
# POST   /api/modules/:moduleId/lessons/reorder
# POST   /api/lessons/batch
```

---

## ✨ Prochaines Améliorations

- [ ] Support des ressources (PDF, images)
- [ ] Quiz à la fin des leçons
- [ ] Certificats/Badges
- [ ] Prerequisites entre modules
- [ ] Difficulty levels
- [ ] Student feedback mechanism
- [ ] Analytics par leçon
