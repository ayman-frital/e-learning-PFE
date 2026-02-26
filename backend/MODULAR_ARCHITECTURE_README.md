# Architecture Modulaire - Backend e-learning

## 📋 Vue d'Ensemble

Le backend a été migré vers une **architecture modulaire moderne** qui offre:

- ✅ **Scalabilité**: Modules indépendants et facilement extensibles
- ✅ **Maintenabilité**: Code organisé et facile à naviguer
- ✅ **Testabilité**: Services séparés et logic métier isolée
- ✅ **Séparation des préoccupations**: Models, Services, Controllers, Routes clairement séparés
- ✅ **Réutilisabilité**: Utilitaires centralisés dans `core/`

## 🏗️ Structure

```
backend/
├── modules/                 # Modules métier (fonctionnalités)
│   ├── auth/               # Authentification (développement requis)
│   ├── users/              # Gestion des utilisateurs
│   ├── courses/            # Cours, modules, leçons, certificats
│   ├── categories/         # Catégories de cours
│   ├── enrollments/        # Inscriptions aux cours
│   ├── reviews/            # Avis/Évaluations de cours
│   ├── community/          # Communauté (posts, messages)
│   ├── progress/           # Suivi de la progression
│   ├── learningPaths/      # Chemins d'apprentissage
│   └── notifications/      # Notifications (email, etc.)
│
├── core/                   # Utilitaires partagés
│   ├── config/            # Configuration globale
│   ├── middlewares/       # Middlewares Express
│   ├── utils/             # Utilitaires (logger, cache, etc.)
│   └── database/          # Configuration BD
│
├── scripts/               # Scripts utilitaires
├── app.js                # Configuration Express
├── server.js             # Point d'entrée
└── package.json
```

## 🚀 Étapes de Migration Complète

### Étape 1: Vérifier la Structure

```bash
# Vérifier que la structure a bien été créée
ls -la backend/modules/
ls -la backend/core/
```

### Étape 2: Mettre à Jour app.js (CRITIQUE)

**Localisation**: `backend/app.js`

**Action**: Remplacer tous les imports de routes pour utiliser le nouvel orchestrateur.

**Avant**:
```javascript
import userRoutes from "./routes/userRoutes.js";
import courseRoutes from "./routes/courseRoutes.js";
import categoryRoutes from "./routes/categoryRoutes.js";
// ...
```

**Après**:
```javascript
import {
  userRoutes,
  courseRoutes,
  categoryRoutes,
  enrollmentRoutes,
  reviewRoutes,
  communityRoutes,
  progressRoutes,
  learningPathsRoutes
} from './modules/index.js';

import {
  authMiddleware,
  rbacMiddleware,
} from './core/index.js';

// Enregistrement des routes
app.use('/api/users', authMiddleware, userRoutes);
app.use('/api/courses', courseRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/enrollments', authMiddleware, enrollmentRoutes);
app.use('/api/reviews', authMiddleware, reviewRoutes);
app.use('/api/community', authMiddleware, communityRoutes);
app.use('/api/progress', authMiddleware, progressRoutes);
app.use('/api/learning-paths', authMiddleware, learningPathsRoutes);
```

### Étape 3: Vérifier les Imports (CRITIQUE)

**Script à exécuter**:
```bash
node backend/scripts/check-imports.js
```

Cela trouvera tous les imports brisés. Vous devez les corriger avant de tester.

**Fichiers à prioritariser**:
- ✓ `modules/users/controllers/userController.js`
- ✓ `modules/courses/controllers/CourseController.js`
- ✓ `modules/courses/services/CourseService.js`
- ✓ `modules/enrollments/controllers/EnrollmentController.js`
- ✓ Tous les autres contrôleurs et services

### Étape 4: Mettre à Jour les Imports

**Exemple de correction d'imports** (dans `modules/users/controllers/userController.js`):

**Avant**:
```javascript
import User from "../models/userModel.js";
import { authMiddleware } from "../config/authMiddleware.js";
import { logger } from "../config/logger.js";
import { redisClient } from "../config/redisClient.js";
```

**Après**:
```javascript
import User from "../models/userModel.js";
import { authMiddleware } from "../../../core/middlewares/authMiddleware.js";
import { logger } from "../../../core/utils/logger.js";
import { cacheService } from "../../../core/utils/redisClient.js";
```

## 📦 Organisation des Modules

### Structure Standard d'un Module

```
module/
├── controllers/        # Logique de contrôle HTTP
│   └── moduleController.js
├── services/          # Logique métier
│   └── moduleService.js
├── models/            # Schémas Mongoose
│   └── moduleModel.js
├── routes/            # Définitions des routes
│   └── moduleRoutes.js
├── validators/        # Validation des données
│   └── moduleValidator.js
└── index.js          # Exports du module
```

### Exemple: Structure du Module Users

```
modules/users/
├── controllers/
│   └── userController.js         # Endpoints HTTP
├── services/
│   └── userService.js            # Logique métier
├── models/
│   └── userModel.js              # Schéma User
├── routes/
│   └── userRoutes.js             # Routes Express
├── validators/
│   └── userValidator.js          # Validations
└── index.js                      # Exports
```

## 🔧 Créer un Nouveau Module

### Modèle de Module

```bash
# 1. Créer la structure
mkdir -p backend/modules/newmodule/{controllers,services,models,routes,validators}

# 2. Créer les fichiers de base
touch backend/modules/newmodule/controllers/newmoduleController.js
touch backend/modules/newmodule/services/newmoduleService.js
touch backend/modules/newmodule/models/newmoduleModel.js
touch backend/modules/newmodule/routes/newmoduleRoutes.js
touch backend/modules/newmodule/validators/newmoduleValidator.js
touch backend/modules/newmodule/index.js
```

### Exemple: newmoduleController.js

```javascript
import { NewModuleService } from '../services/newmoduleService.js';

export const createNewModule = async (req, res) => {
  try {
    const result = await NewModuleService.create(req.body);
    res.status(201).json({ success: true, data: result });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};

export const getNewModule = async (req, res) => {
  try {
    const result = await NewModuleService.getById(req.params.id);
    res.status(200).json({ success: true, data: result });
  } catch (error) {
    res.status(404).json({ success: false, error: error.message });
  }
};
```

## 🧪 Tests et Vérification

### Vérifier que les Routes Fonctionnent

```bash
# Démarrer le serveur
npm run dev

# Tester une route
curl http://localhost:PORT/api/users

# Vérifier les logs
```

### Exécuter les Tests

```bash
# Tests unitaires
npm test

# Tests avec couverture
npm run test:coverage

# Tests d'intégration
npm run test:integration
```

## 📝 Mise à Jour de server.js

Assurez-vous que `server.js` importe correctement `app.js`:

```javascript
import app from './app.js';
import { connectDB } from './core/index.js';

const PORT = process.env.PORT || 5000;

// Connecter la BD
connectDB();

// Démarrer le serveur
app.listen(PORT, () => {
  console.log(`Serveur en cours d'exécution sur le port ${PORT}`);
});
```

## 🔐 Configuration et Variables d'Environnement

Les fichiers de configuration sont maintenant dans `core/config/`:

```javascript
// .env
DATABASE_URL=mongodb://...
JWT_SECRET=your-secret-key
REDIS_URL=redis://...
MAIL_HOST=smtp.gmail.com
```

## 📚 Ressources

- [ARCHITECTURE_GUIDE.md](./ARCHITECTURE_GUIDE.md) - Guide détaillé de l'architecture
- [ROUTES_ORCHESTRATOR.md](./ROUTES_ORCHESTRATOR.md) - Orchestrateur de routes
- [MIGRATION_CHECKLIST.md](./MIGRATION_CHECKLIST.md) - Checklist de migration
- [modules/users/services/userService.example.js](./modules/users/services/userService.example.js) - Exemple de service

## ⚠️ Points Importants

1. **Mise à Jour des Imports**: C'est la tâche la plus critique. Tous les chemins doivent être corrects.

2. **Tests**: Avant de déployer, exécutez tous les tests pour vérifier que rien n'est cassé.

3. **Dépendances Circulaires**: Faites attention aux dépendances circulaires entre modules.

4. **Backward Compatibility**: L'API externe reste la même. Aucun changement de déploiement requis.

5. **Performance**: La nouvelle structure n'affecte pas les performances. C'est une réorganisation interne.

## 🤝 Support

Pour des questions:
1. Consultez les fichiers de documentation (ARCHITECTURE_GUIDE.md, etc.)
2. Examinez les exemples fournis
3. Vérifiez les modèles de modules existants

---

**Statut**: ✅ Structure créée | ⏳ Imports à corriger | ⏳ Tests à exécuter
