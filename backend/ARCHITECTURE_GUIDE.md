# Guide d'Architecture Modulaire du Backend

## Vue d'ensemble

Le backend a été restructuré selon une architecture modulaire pour améliorer la maintenabilité, la scalabilité et la testabilité.

## Structure des Répertoires

```
backend/
├── modules/
│   ├── auth/                    # Module d'authentification
│   │   ├── controllers/         # Logique de contrôle
│   │   ├── services/            # Logique métier
│   │   ├── routes/              # Définitions des routes
│   │   └── validators/          # Validations des entrées
│   │
│   ├── users/                   # Module de gestion des utilisateurs
│   │   ├── models/              # Schémas Mongoose
│   │   ├── services/            # Services métier
│   │   ├── controllers/         # Contrôleurs
│   │   ├── routes/              # Routes
│   │   └── validators/          # Validateurs
│   │
│   ├── courses/                 # Module des cours
│   │   ├── models/              # Modèles (Course, Module, Lesson, Certificate)
│   │   ├── services/            # Services (CourseService, etc.)
│   │   ├── controllers/         # Contrôleurs
│   │   ├── routes/              # Routes
│   │   └── validators/          # Validateurs
│   │
│   ├── categories/              # Module des catégories
│   ├── enrollments/             # Module des inscriptions
│   ├── reviews/                 # Module des avis/évaluations
│   ├── community/               # Module communautaire (posts, messages)
│   ├── progress/                # Module de suivi de progression
│   ├── learningPaths/           # Module des chemins d'apprentissage
│   └── notifications/           # Module de notifications
│
├── core/
│   ├── config/                  # Configuration (JWT, contexte)
│   ├── middlewares/             # Middlewares (auth, RBAC, audit, org)
│   ├── utils/                   # Utilitaires (logger, redis, etc.)
│   ├── database/                # Configuration BD (modèles systèmes)
│   └── mailer/                  # Service d'email
│
├── app.js                       # Configuration Express
├── server.js                    # Point d'entrée
└── package.json
```

## Structure d'un Module

Chaque module suit cette structure standard:

```
module/
├── controllers/
│   └── moduleController.js      # Logique du contrôle
├── services/
│   └── moduleService.js         # Logique métier
├── models/
│   └── moduleModel.js           # Schéma Mongoose
├── routes/
│   └── moduleRoutes.js          # Définitions des routes
├── validators/
│   └── moduleValidator.js       # Validations
└── index.js                     # Export du module
```

## Importations et Chemins

### Imports Core
```javascript
// Configuration
import { jwtConfig } from '../../core/config/jwtConfig.js';

// Middlewares
import { authMiddleware } from '../../core/middlewares/authMiddleware.js';

// Utilitaires
import { logger } from '../../core/utils/logger.js';
import { redisClient } from '../../core/utils/redisClient.js';

// Base de données
import { connectDB } from '../../core/database/db.js';
```

### Imports Inter-Modules
```javascript
// Depuis modules
import { UserService } from '../users/services/userService.js';
import { CourseService } from '../courses/services/courseService.js';
```

## Conventions de Nommage

- **Fichiers**: `camelCase.js` (e.g., `userController.js`, `courseService.js`)
- **Dossiers**: `camelCase` (e.g., `modules/users/`, `core/middlewares/`)
- **Modèles**: `PascalCase` + "Model" (e.g., `UserModel.js`, `CourseModel.js`)
- **Services**: `PascalCase` + "Service" (e.g., `UserService.js`)
- **Controllers**: `camelCase` + "Controller" (e.g., `userController.js`)
- **Routes**: `camelCase` + "Routes" (e.g., `userRoutes.js`)

## Guide de Migration des Fichiers

### Fichiers migrés vers `modules/`

#### Users
- `controllers/userController.js` → `modules/users/controllers/`
- `models/userModel.js` → `modules/users/models/`
- `routes/userRoutes.js` → `modules/users/routes/`

#### Courses
- `controllers/CourseController.js` → `modules/courses/controllers/`
- `controllers/Course.js` → `modules/courses/models/CourseModel.js`
- `controllers/CourseService.js` → `modules/courses/services/CourseService.js`
- `controllers/courseRoutes.js` → `modules/courses/routes/courseRoutes.js`
- `controllers/CourseModule.js` → `modules/courses/models/CourseModuleModel.js`
- `controllers/moduleController.js` → `modules/courses/controllers/moduleController.js`
- `routes/moduleRoutes.js` → `modules/courses/routes/moduleRoutes.js`
- `controllers/Lesson.js` → `modules/courses/models/LessonModel.js`
- `controllers/lessonController.js` → `modules/courses/controllers/lessonController.js`

#### Categories
- `controllers/categoryController.js` → `modules/categories/controllers/`
- `models/CategoryModel.js` → `modules/categories/models/`
- `routes/categoryRoutes.js` → `modules/categories/routes/`

#### Enrollments
- `controllers/EnrollmentController.js` → `modules/enrollments/controllers/`
- `controllers/Enrollment.js` → `modules/enrollments/models/EnrollmentModel.js`
- `controllers/EnrollmentService.js` → `modules/enrollments/services/EnrollmentService.js`
- `routes/enrollmentRoutes.js` → `modules/enrollments/routes/enrollmentRoutes.js`

#### Reviews
- `controllers/ReviewController.js` → `modules/reviews/controllers/`
- `controllers/Review.js` → `modules/reviews/models/ReviewModel.js`
- `controllers/ReviewService.js` → `modules/reviews/services/ReviewService.js`
- `routes/reviewRoutes.js` → `modules/reviews/routes/reviewRoutes.js`

#### Progress
- `controllers/progressController.js` → `modules/progress/controllers/`
- `models/ProgressModel.js` → `modules/progress/models/`
- `routes/progressRoutes.js` → `modules/progress/routes/progressRoutes.js`

#### Learning Paths
- `controllers/learningPathController.js` → `modules/learningPaths/controllers/`
- `models/learningPathModel.js` → `modules/learningPaths/models/`
- `routes/learningPathsRoutes.js` → `modules/learningPaths/routes/`

#### Community
- `models/CommunityModel.js` → `modules/community/models/`
- `routes/communityRoutes.js` → `modules/community/routes/`
- `models/PostModel.js` → `modules/community/models/`
- `models/MessageModel.js` → `modules/community/models/`

### Fichiers migrés vers `core/`

#### core/config/
- `config/context.js`
- `config/jwtConfig.js`

#### core/database/
- `config/db.js`
- `models/AuditLogModel.js`
- `models/RefreshTokenModel.js`

#### core/middlewares/
- `config/authMiddleware.js`
- `config/orgMiddleware.js`
- `config/rbacMiddleware.js`

#### core/utils/
- `config/logger.js`
- `config/redisClient.js`

## Mise à Jour des Imports Requis

Après migration, vous DEVEZ mettre à jour les chemins d'import dans tous les fichiers migrés.

### Exemple de mise à jour d'imports

**Avant** (ancien chemin):
```javascript
import User from "../models/userModel.js";
import { authMiddleware } from "../config/authMiddleware.js";
```

**Après** (nouveau chemin):
```javascript
import User from "../models/userModel.js";
import { authMiddleware } from "../../../core/middlewares/authMiddleware.js";
```

## Ajout de Services pour les Modules

Pour chaque module, créez un service qui encapsule la logique métier:

**Exemple: `modules/users/services/userService.js`**
```javascript
import User from '../models/userModel.js';

export class UserService {
  static async getUserById(id) {
    return await User.findById(id);
  }

  static async getAllUsers() {
    return await User.find();
  }

  static async createUser(userData) {
    const user = new User(userData);
    return await user.save();
  }

  // ... autres méthodes
}
```

## Étapes Suivantes

1. ✅ Structure de répertoires créée
2. ✅ Fichiers migrés aux emplacements appropriés
3. ⏳ **REQUIS**: Mettre à jour tous les imports dans les fichiers migrés
4. ⏳ Créer des fichiers `index.js` pour chaque module
5. ⏳ Mettre à jour `app.js` pour charger les routes des modules
6. ⏳ Créer des services métier pour chaque module
7. ⏳ Ajouter des validateurs dans chaque module
8. ⏳ Mettre à jour les tests

## Commandes Utiles

```bash
# Vérifier tous les imports brisés
grep -r "import.*from.*\.\." backend/modules/ --include="*.js"

# Trouver les fichiers qui importent depuis old paths
grep -r "from.*['\"]\.\..*config" backend/ --include="*.js"
```
