# Frontend Modules & Lessons - Documentation

## ✅ Implémentation Complète

### 📁 Fichiers Créés

#### Services API
- `frontend/src/services/moduleService.js` - Appels API pour modules
- `frontend/src/services/lessonService.js` - Appels API pour lessons

#### Composants
- `frontend/src/components/VideoPlayer.jsx` - Lecteur vidéo avec contrôles

#### Pages Utilisateur
- `frontend/src/pages/user/ViewModules.jsx` - Afficher les modules d'un learning path
- `frontend/src/pages/user/ViewLessons.jsx` - Afficher les lessons d'un module
- `frontend/src/pages/user/LessonPlayer.jsx` - Lecteur de lesson avec vidéo

#### Pages Admin
- `frontend/src/pages/admin/AdminModules.jsx` - CRUD modules (admin)
- `frontend/src/pages/admin/AdminLessons.jsx` - CRUD lessons (admin)

#### Mises à Jour
- `frontend/src/App.jsx` - Routes ajoutées
- `frontend/src/pages/user/LearningPaths.jsx` - Boutons modules ajoutés

---

## 🔄 Flux de Navigation

### Pour les Utilisateurs
```
Home
  ↓
LearningPaths (toutes les learning paths)
  ↓
ViewModules (/learning-paths/:pathId/modules) - modules d'un path
  ↓
ViewLessons (/modules/:moduleId/lessons) - lessons d'un module
  ↓
LessonPlayer (/lessons/:lessonId) - lecteur vidéo de la lesson
```

### Pour les Admins
```
AdminDashboard
  ↓
AllPaths (liste des learning paths)
  ↓
AdminModules (/admin/learning-paths/:pathId/modules) - gestion modules
  ↓
AdminLessons (/admin/modules/:moduleId/lessons) - gestion lessons
```

---

## 🎮 Componants & Fonctionnalités

### VideoPlayer.jsx
Lecteur vidéo avec:
- ✅ Play/Pause
- ✅ Barre de progression
- ✅ Contrôle volume
- ✅ Fullscreen
- ✅ Affichage temps
- ✅ Affichage titre

**Usage**:
```jsx
<VideoPlayer 
  videoUrl="https://example.com/video.mp4"
  title="Lesson Title"
  autoPlay={false}
  onClose={() => {}}
/>
```

### ViewModules.jsx
Affiche tous les modules d'une learning path avec:
- ✅ Liste des modules
- ✅ Nombre de lessons par module
- ✅ Status (Published/Draft)
- ✅ Navigation vers lessons

### ViewLessons.jsx
Affiche toutes les lessons d'un module avec:
- ✅ Liste des lessons
- ✅ Durée en minutes
- ✅ Thumbnails vidéo
- ✅ Navigation vers lecteur

### LessonPlayer.jsx
Lecteur de lesson avec:
- ✅ Vidéo player intégré
- ✅ Contenu/description
- ✅ Métadonnées (durée, ordre)
- ✅ Bouton télécharger
- ✅ Bouton partager
- ✅ Retour arrière

### AdminModules.jsx
Gestion des modules avec:
- ✅ Créer module
- ✅ Modifier module
- ✅ Supprimer module
- ✅ Voir nombre de lessons
- ✅ Pagination inline

### AdminLessons.jsx
Gestion des lessons avec:
- ✅ Créer lesson
- ✅ Modifier lesson (title, content, videoUrl, durée)
- ✅ Supprimer lesson
- ✅ Voir status "Has video"
- ✅ Pagination inline

---

## 📡 Services API

### moduleService.js
```javascript
// Récupérer modules d'un path
moduleService.getModulesByPath(pathId)

// Récupérer un module par ID
moduleService.getModuleById(moduleId)

// Créer un module
moduleService.createModule(pathId, { title, description, order, isPublished })

// Modifier un module
moduleService.updateModule(moduleId, { title, description, order, isPublished })

// Supprimer un module
moduleService.deleteModule(moduleId)

// Réorganiser les modules
moduleService.reorderModules(pathId, moduleOrder)
```

### lessonService.js
```javascript
// Récupérer lessons d'un module
lessonService.getLessonsByModule(moduleId)

// Récupérer une lesson par ID
lessonService.getLessonById(lessonId)

// Créer une lesson
lessonService.createLesson(moduleId, { title, content, videoUrl, duration, order })

// Modifier une lesson
lessonService.updateLesson(lessonId, { title, content, videoUrl, duration, order })

// Supprimer une lesson
lessonService.deleteLesson(lessonId)

// Réorganiser les lessons
lessonService.reorderLessons(moduleId, lessonOrder)

// Récupérer lessons en batch
lessonService.getLessonsByModules(moduleIds)
```

---

## 🔐 Authentification & Autorisation

- ✅ Toutes les routes requièrent authentification
- ✅ Pages admin requièrent `isAdmin` role
- ✅ Redirection automatique vers login si pas authentifié
- ✅ Usage de Redux `auth` slice pour vérifier isAuthenticated & isAdmin

---

## 📱 Routes

### User Routes
- `GET /learning-paths` - Voir tous les learning paths
- `GET /learning-paths/:pathId/modules` - Voir modules d'un path (ViewModules)
- `GET /modules/:moduleId/lessons` - Voir lessons d'un module (ViewLessons)
- `GET /lessons/:lessonId` - Lecteur de lesson (LessonPlayer)

### Admin Routes
- `GET /admin/learning-paths/:pathId/modules` - Gérer modules (AdminModules)
- `GET /admin/modules/:moduleId/lessons` - Gérer lessons (AdminLessons)

---

## 🧪 Test des Routes

### User Flow
```bash
1. Go to http://localhost:5173/learning-paths
2. Click "Modules" button on a learning path
3. See all modules → click on a module
4. See all lessons → click on a lesson
5. Watch video in LessonPlayer
```

### Admin Flow
```bash
1. Go to http://localhost:5173/admin
2. Navigate to learning path management
3. Click "Modules" to manage modules
4. Inside a module, click lessons management
5. Create/Edit/Delete modules and lessons
```

---

## 🎨 Styling

- ✅ Tailwind CSS (consistent avec le reste du projet)
- ✅ Icons Lucide React
- ✅ Responsive design (Mobile, Tablet, Desktop)
- ✅ Hover effects & transitions
- ✅ Loading states & animations
- ✅ Toast notifications (react-toastify)

---

## ⚙️ Dépendances

Déjà installées:
- `react` - UI library
- `react-router-dom` - Routing
- `axios` - HTTP client
- `lucide-react` - Icons
- `react-redux` - State management
- `react-toastify` - Notifications
- `tailwindcss` - CSS framework

---

## 🚀 Next Steps (Optional Enhancements)

- [ ] Redux slices pour modules/lessons (state management)
- [ ] Progress tracking UI (voir progression user)
- [ ] Favoris/Bookmarks
- [ ] Commentaires sur lessons
- [ ] Transcripts/Subtitles
- [ ] Certificats de complétion
- [ ] Recommendations engine
- [ ] Search & filtrage avancé
- [ ] Lazy loading vidéos
- [ ] Streaming CDN
- [ ] Offline viewing
- [ ] Mobile app native

---

## 📝 Notes

- Videos sont stockées avec URLs (externally hosted)
- Pas besoin d'uploader les vidéos dans le frontend
- All API calls incluent `withCredentials: true` pour les cookies
- Erreur handling avec toast notifications
- Loading states pour meilleur UX
- Back buttons pour navigation facile

