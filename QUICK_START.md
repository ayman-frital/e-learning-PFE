# 🚀 QUICK START - E-Learning Project

## ⚡ 5 Minutes Setup

### Prerequisites
- Node.js 16+
- MongoDB (local ou Atlas)
- npm

### Step 1: Backend Setup
```bash
cd backend
npm install
```

**Créer/Mettre à jour `.env`:**
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/elearning-db
JWT_SECRET=your_secure_secret_key_here
NODE_ENV=development
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_password
CLIENT_URL=http://localhost:5173
```

**Lancer le backend:**
```bash
npm run dev
# ✅ Server running on port 5000
```

### Step 2: Frontend Setup
```bash
cd frontend
npm install
```

**Créer/Mettre à jour `.env`:**
```
VITE_API_BASE_URL=http://localhost:5000/api
VITE_SOCKET_URL=http://localhost:5000
VITE_APP_NAME=NeoLearn
VITE_DEBUG=true
```

**Lancer le frontend:**
```bash
npm run dev
# ✅ Local: http://localhost:5173
```

### Step 3: Vérifier MongoDB
```bash
# Local MongoDB
mongod

# Ou utiliser MongoDB Atlas
# Modifier MONGO_URI dans .env
```

---

## 🧪 Test Rapide

### Test 1: Créer un Admin
1. Aller à `http://localhost:5173`
2. **Signup** avec email/password
3. **Dans MongoDB directement:**
   ```javascript
   // Ouvrir MongoDB Compass ou mongosh
   use elearning-db
   db.users.updateOne(
     { email: "votre_email@test.com" },
     { $set: { isAdmin: true } }
   )
   ```

### Test 2: Login
1. Cliquer **Login**
2. Entrer vos credentials

### Test 3: Créer Learning Path (Admin)
1. Aller à **Admin Dashboard**
2. Créer Learning Path:
   - Category: "web-development"
   - Subcategory: "frontend"
   - Description: "Learn React"
   - Technologies: ["React", "JavaScript"]

### Test 4: Créer Module
1. Cliquer sur le path créé
2. **Add Module:**
   - Title: "React Basics"
   - Description: "Introduction to React"

### Test 5: Créer Leçon Avec Vidéo
1. Cliquer sur le module
2. **Add Lesson:**
   - Title: "What is React?"
   - Content: "React is..."
   - VideoUrl: `https://www.youtube.com/embed/YOUR_VIDEO_ID` (ou URL vidéo)
   - Duration: 10

### Test 6: Regarder la Vidéo
1. Aller à **Learning Paths** (user view)
2. Cliquer sur le path
3. Cliquer sur le module
4. Cliquer sur la leçon
5. **✅ La vidéo s'affiche avec le VideoPlayer**

---

## 🎯 Flux Complet

```
┌─────────────────────────────────────────────┐
│           UTILISATEUR NORMAL                 │
└─────────────────────────────────────────────┘
           ↓
   http://localhost:5173
           ↓
   ┌─ Learning Paths Page
   │  GET /api/users/learning-paths
   │  Affiche tous les paths
           ↓
   ├─ Click Learning Path
   │  → /path/:pathId
           ↓
   ├─ ViewModules Page
   │  GET /api/path/:pathId/modules
   │  Affiche tous les modules
           ↓
   ├─ Click Module
   │  → /modules/:moduleId/lessons
           ↓
   ├─ ViewLessons Page
   │  GET /api/modules/:moduleId/lessons
   │  Affiche toutes les leçons
           ↓
   ├─ Click Lesson
   │  → /lessons/:lessonId
           ↓
   └─ LessonPlayer Page
      GET /api/lessons/:lessonId
      Affiche la vidéo ✅


┌─────────────────────────────────────────────┐
│          ADMINISTRATEUR                      │
└─────────────────────────────────────────────┘
      ↓
   Admin Dashboard
      ↓
   ├─ Create Learning Paths
   │  POST /api/learning-paths
      ↓
   ├─ Create Modules
   │  POST /api/path/:pathId/modules
      ↓
   ├─ Create Lessons
   │  POST /api/modules/:moduleId/lessons
      ↓
   ├─ Edit/Delete (PUT/DELETE)
      ↓
   ├─ Reorder (POST reorder)
      ↓
   └─ All CRUD Operations ✅
```

---

## 📊 API Endpoints Clés

### Learning Paths
```
GET    /api/learning-paths              # Tous les paths (public)
GET    /api/learning-paths/:id          # Un path (protégé)
POST   /api/learning-paths              # Créer (admin)
PUT    /api/learning-paths/:id          # Modifier (admin)
DELETE /api/learning-paths/:id          # Supprimer (admin)
```

### Modules
```
GET    /api/path/:pathId/modules        # Modules d'un path
GET    /api/modules/:moduleId           # Un module
POST   /api/path/:pathId/modules        # Créer (admin)
PUT    /api/modules/:moduleId           # Modifier (admin)
DELETE /api/modules/:moduleId           # Supprimer (admin)
POST   /api/path/:pathId/modules/reorder # Réordonner (admin)
```

### Lessons
```
GET    /api/modules/:moduleId/lessons   # Lessons d'un module
GET    /api/lessons/:lessonId           # Une leçon
POST   /api/modules/:moduleId/lessons   # Créer (admin)
PUT    /api/lessons/:lessonId           # Modifier (admin)
DELETE /api/lessons/:lessonId           # Supprimer (admin)
POST   /api/modules/:moduleId/lessons/reorder # Réordonner (admin)
```

---

## 🔐 Authentication

### Login
```bash
POST /api/users/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}

# Response:
{
  "_id": "mongo_id",
  "username": "user",
  "email": "user@example.com",
  "isAdmin": false
}

# Cookie: jwt=TOKEN (httpOnly)
```

### Admin Check
```javascript
// Le middleware @requireAdmin vérifie:
if (!req.user.isAdmin) {
  return 403 "Access denied - Admin role required"
}
```

---

## 🎓 Ajouter Contenu: Tutoriel Complet

### 1. Créer un Learning Path
```bash
POST http://localhost:5000/api/learning-paths
Headers:
  Authorization: Bearer YOUR_TOKEN
  Content-Type: application/json

Body:
{
  "category": "web-development",
  "subcategory": "frontend",
  "description": "Master React and Modern Web Development",
  "technologies": [
    {
      "name": "React",
      "icon": "react-icon.png"
    },
    {
      "name": "JavaScript",
      "icon": "js-icon.png"
    }
  ]
}
```

### 2. Récupérer l'ID du Path
```bash
GET http://localhost:5000/api/learning-paths
# Response:
[
  {
    "_id": "PATH_ID_123",
    "category": "web-development",
    ...
  }
]
```

### 3. Créer un Module
```bash
POST http://localhost:5000/api/path/PATH_ID_123/modules
Headers:
  Authorization: Bearer YOUR_TOKEN
  Content-Type: application/json

Body:
{
  "title": "React Fundamentals",
  "description": "Learn the basics of React",
  "order": 0
}

# Response:
{
  "_id": "MODULE_ID_456",
  "learningPath": "PATH_ID_123",
  "title": "React Fundamentals",
  ...
}
```

### 4. Créer une Leçon
```bash
POST http://localhost:5000/api/modules/MODULE_ID_456/lessons
Headers:
  Authorization: Bearer YOUR_TOKEN
  Content-Type: application/json

Body:
{
  "title": "Introduction to React",
  "description": "What is React and why use it?",
  "content": "React is a JavaScript library for building user interfaces with components...",
  "videoUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
  "duration": 15
}

# Response:
{
  "_id": "LESSON_ID_789",
  "title": "Introduction to React",
  "videoUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
  ...
}
```

### 5. Afficher dans le Frontend
1. Aller à `http://localhost:5173`
2. Menu → **Learning Paths**
3. Cliquer sur "Master React and Modern Web Development"
4. Voir les modules
5. Cliquer sur "React Fundamentals"
6. Cliquer sur "Introduction to React"
7. **✅ Vidéo s'affiche automatiquement!**

---

## 🛠️ Troubleshooting

### "Admin role required"
**Problème:** 403 quand vous créez un path/module/lesson
**Solution:** Vérifier que `isAdmin: true` dans la DB
```javascript
db.users.findOne({email: "your@email.com"})
# Doit avoir: "isAdmin": true
```

### "Module not found"
**Problème:** Erreur 404 en créant une leçon
**Solution:** Vérifier que le module existe
```bash
GET http://localhost:5000/api/modules/MODULE_ID
# Doit retourner 200
```

### "MongoDB connection failed"
**Problème:** "Error: connect ECONNREFUSED"
**Solution:** Démarrer MongoDB
```bash
# Local:
mongod

# Ou utiliser MongoDB Atlas:
# Mettre à jour MONGO_URI dans .env
```

### Vidéo ne s'affiche pas
**Problème:** Noir dans le VideoPlayer
**Solution:** Transformer l'URL YouTube
```javascript
// ❌ MAUVAIS:
https://www.youtube.com/watch?v=dQw4w9WgXcQ

// ✅ BON:
https://www.youtube.com/embed/dQw4w9WgXcQ
```

### CORS Error
**Problème:** "Access to XMLHttpRequest blocked"
**Solution:** Vérifier `CLIENT_URL` dans `.env` du backend
```
CLIENT_URL=http://localhost:5173
```

---

## 📦 Structure Importante

```
backend/
├── api/server.js           # Main server
├── config/db.js            # MongoDB connection
├── controllers/
│  ├── lessonController.js  # ✅ FIXED
│  ├── moduleController.js  # ✅ FIXED
│  └── userController.js    # ✅ FIXED
├── models/
│  ├── LessonModel.js       # ✅ ENHANCED
│  ├── ModuleModel.js
│  └── learningPathModel.js
└── routes/
   ├── learningPathsRoutes.js # ✅ Route GET all added
   └── moduleRoutes.js

frontend/
├── src/pages/user/
│  ├── LearningPaths.jsx    # ✅ FIXED
│  ├── ViewModules.jsx      # ✅ FIXED
│  ├── ViewLessons.jsx      # ✅ FIXED
│  └── LessonPlayer.jsx     # ✅ FIXED
├── src/services/
│  ├── lessonService.js     # ✅ FIXED
│  └── moduleService.js     # ✅ FIXED
└── src/components/
   └── VideoPlayer.jsx      # Affiche les vidéos
```

---

## 💡 Points Clés à Retenir

### ✅ DO's
- ✅ Utilisez les services (lessonService, moduleService)
- ✅ Vérifiez `isAdmin` avant les opérations admin
- ✅ Toujours déstructurer: `response.data.data || response.data`
- ✅ Utilisez les constants.js pour les URLs
- ✅ Retournez: `{ success: true/false, data: {...} }`

### ❌ DON'Ts
- ❌ N'appelez pas axios directement (sauf cas spécial)
- ❌ Ne supposez pas la structure API
- ❌ N'oubliez pas `withCredentials: true`
- ❌ Ne mettez pas les URLs en dur
- ❌ Ne modifiez pas l'auth sans middleware

---

## 📞 Contacting Backend from Frontend

### Example with Service
```javascript
// ✅ BON:
import lessonService from '../services/lessonService'

const lesson = await lessonService.getLessonById(lessonId)
```

### Example with Raw Axios (Advanced)
```javascript
// ⚠️ ADVANCED ONLY:
import axios from 'axios'
import { API_BASE_URL, ENDPOINTS } from '../config/constants'

const response = await axios.get(
  `${API_BASE_URL}${ENDPOINTS.LESSONS.GET_ONE(lessonId)}`,
  { withCredentials: true }
)
const lesson = response.data.data || response.data
```

---

## 🎮 Prochaines Étapes

### Phase 1: ✅ COMPLETE
- [x] Learning Paths
- [x] Modules
- [x] Lessons
- [x] Video Player
- [x] CRUD Admin

### Phase 2: TODO
- [ ] User Progress Tracking
- [ ] Quiz System
- [ ] Certificate Generation
- [ ] Community Comments
- [ ] Search & Filtering

### Phase 3: TODO
- [ ] Live Classes
- [ ] Assignment Submission
- [ ] Analytics Dashboard
- [ ] Notifications
- [ ] Mobile App

---

## 📚 Documentation Links

- [IMPLEMENTATION_FIXES_REPORT.md](./IMPLEMENTATION_FIXES_REPORT.md) - Rapport complet des fixes
- [CODE_CHANGES_DETAILED.md](./CODE_CHANGES_DETAILED.md) - Tous les codes modifiés
- [Backend README](./backend/README.md) - Documentation backend
- [Frontend README](./frontend/README.md) - Documentation frontend

---

## 🎉 Vous êtes Prêt!

L'application est **100% fonctionnelle** et prête pour :
- ✅ Développement
- ✅ Test utilisateur
- ✅ Déploiement en production
- ✅ Intégration continue

**Bon codage! 🚀**
