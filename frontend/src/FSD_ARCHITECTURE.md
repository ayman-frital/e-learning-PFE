# FSD Architecture - Feature Sliced Design

## 📋 Overview

Cette architecture suit le pattern **Feature Sliced Design (FSD)**, qui organise le code par features plutôt que par type de fichier. Cette approche favorise:

- ✅ **Scalabilité**: Ajouter de nouvelles features sans affecter l'existant
- ✅ **Maintenabilité**: Chaque feature est autosuffisante
- ✅ **Testabilité**: Tests isolés par feature
- ✅ **Collaboration**: Équipes travaillant sur des features indépendantes
- ✅ **DDD (Domain-Driven Design)**: Code organisé par domaine métier

## 🏗️ Structure des Répertoires

```
src/
├── app/                          # Core application setup
│   ├── router/                   # Routes globales
│   ├── store/                    # Redux/Zustand store configuration
│   ├── providers/                # Context providers, theme, etc.
│   ├── layouts/                  # Layouts globaux (Main, Admin, Auth)
│   └── App.jsx                   # Root component
│
├── shared/                       # Code réutilisable cross-app
│   ├── components/               # Réutilisables simples (ErrorBoundary, LoadingBoundary)
│   ├── ui/                       # Atomic components (Button, Card, Input)
│   ├── hooks/                    # Custom hooks réutilisables
│   ├── utils/                    # Utilitaires universels
│   ├── types/                    # Types TypeScript globaux
│   └── lib/                      # Wrappers autour de libraires externes
│
├── entities/                     # Pure domain models (pas de logique métier)
│   ├── user/                     # User domain
│   │   ├── model.ts              # Types & constants
│   │   ├── api.ts                # Fetch data
│   │   └── index.ts              # Public API
│   ├── course/
│   ├── enrollment/
│   ├── review/
│   └── community/
│
├── features/                     # Business logic & user actions
│   ├── auth/                     # Authentication feature
│   │   ├── model/                # Redux slices, state logic
│   │   ├── ui/                   # Components (LoginForm, SignupForm)
│   │   ├── api/                  # API calls specific to auth
│   │   └── index.ts              # Public API
│   ├── enroll-course/
│   ├── create-course/
│   ├── submit-review/
│   ├── update-profile/
│   ├── community-management/
│   └── progress-tracking/
│
├── widgets/                      # Complex UI compositions
│   ├── sidebar/                  # Composed of multiple features & entities
│   ├── navbar/
│   ├── dashboard-header/
│   └── course-card-grid/
│
├── pages/                        # Route-level components
│   ├── home/                     # / route
│   ├── dashboard/                # /dashboard route
│   ├── course-details/          # /courses/:id route
│   ├── admin/                    # /admin/* routes
│   └── auth/                     # /auth/* routes
│
└── main.jsx                      # Entry point
```

## 🎯 Design Principles

### 1. **ENTITIES** - Pure Domain Models
- Contient les types de données métier
- AUCUNE logique métier
- AUCUNE dépendance sur features/widgets/pages
- Export: `model.ts`, `api.ts`, `index.ts`

**Exemple: `/entities/user/`**
```javascript
// model.ts
export interface User {
  id: string;
  email: string;
  username: string;
  role: 'student' | 'instructor' | 'admin';
}

// api.ts
export async function fetchUser(id: string): Promise<User> {
  // API call
}

// index.ts (public API)
export type { User };
export { fetchUser };
```

### 2. **FEATURES** - Business Logic
- Implémente les actions utilisateur
- Peut dépendre de **entities** et **shared**
- NE DOIT PAS dépendre d'autres features (sauf via public API)
- Structure interne: `model/`, `ui/`, `api/`, `index.ts`

**Exemple: `/features/auth/`**
```
features/auth/
├── model/
│   ├── authSlice.ts              # Redux slice
│   └── selectors.ts              # Redux selectors
├── ui/
│   ├── LoginForm.jsx             # UI component
│   └── SignupForm.jsx
├── api/
│   └── authApi.ts                # Auth-specific API
└── index.ts                      # Public API (exports only needed)
```

### 3. **WIDGETS** - Composed Components
- Combine multiple features & entities
- Peut dépendre de: **entities, features, shared**
- NE DOIT PAS exporter de logique métier (dispatch, state updates)
- Principalement pour la présentation

**Exemple: `/widgets/navbar/`**
```
widgets/navbar/
├── Navbar.jsx                    # Main component
├── NavbarLink.jsx                # Sub-component
└── index.ts                      # Export public API
```

### 4. **PAGES** - Route-Level Components
- Container pour les routes
- Combine widgets + features pour une page complète
- Peut contenir de la logique d'orchestration
- Une page = une route

**Exemple: `/pages/dashboard/`**
```
pages/dashboard/
├── Dashboard.jsx                 # Main page component
├── useDashboardData.js           # Page-specific logic
└── index.ts
```

### 5. **SHARED** - Reusable Exports
- Components atomiques (Button, Card, Input)
- Hooks génériques (useForm, useFetch)
- Utilitaires universels (formatDate, truncate)
- Types génériques
- AUCUNE dépendance métier

### 6. **APP** - Application Setup
- Configuration globale
- Routing setup
- Store configuration
- Providers (Theme, Auth, etc.)
- Layouts globaux

## 📤 Import/Export Rules

### ✅ ALLOWED
```javascript
// ✅ Feature imports feature's public API
import { LoginForm } from '@/features/auth';
import { useAuth } from '@/features/auth';

// ✅ Widget imports entities & features
import { UserAvatar } from '@/entities/user';
import { useAuth } from '@/features/auth';

// ✅ Page imports widgets & features
import { Navbar } from '@/widgets/navbar';
import { DashboardHeader } from '@/widgets/dashboard-header';

// ✅ Anyone imports shared
import { Button, Card } from '@/shared/ui';
import { useForm } from '@/shared/hooks';
```

### ❌ FORBIDDEN
```javascript
// ❌ Direct internal imports (bypass public API)
import { authSlice } from '@/features/auth/model/authSlice';

// ❌ Feature imports feature (unless public API)
import { InternalComponent } from '@/features/auth/ui/InternalComponent';

// ❌ Feature imports widget
import { Navbar } from '@/widgets/navbar';

// ❌ Entity imports feature
import { useAuth } from '@/entities/user';

// ❌ Relative imports across slices
import Button from '../../../shared/ui/Button';
```

### ✅ CORRECT imports
```javascript
// Relative imports WITHIN same slice
import { useAuthLogic } from './model/hooks';

// Absolute imports ACROSS slices (using @alias)
import { Button } from '@/shared/ui';
```

## 📑 File Organization per Feature

### Feature with Complex Logic
```
features/create-course/
├── model/
│   ├── courseSlice.ts            # Redux state
│   ├── hooks/
│   │   ├── useCourseForm.ts       # Form logic
│   │   ├── useCourseValidation.ts
│   │   └── index.ts
│   └── index.ts                  # Export selectors & hooks
├── ui/
│   ├── CreateCourseForm.jsx
│   ├── CourseSteps.jsx
│   ├── CoursePreview.jsx
│   └── index.ts
├── api/
│   └── courseApi.ts              # API calls (POST /courses)
└── index.ts                      # Public exports
```

### Simple Feature
```
features/submit-review/
├── ui/
│   ├── ReviewForm.jsx
│   └── index.ts
├── api/
│   └── reviewApi.ts
└── index.ts
```

## 🔄 Data Flow Example

**User enrolls in a course:**

```
Page/Widget (Dashboard)
    ↓
Uses: <EnrollButton /> from features/enroll-course/ui
    ↓
EnrollButton Click
    ↓
Dispatches: enrollCourse() action from features/enroll-course/model
    ↓
Action calls: enrollCourseAPI() from features/enroll-course/api
    ↓
API calls Backend
    ↓
Redux state updated
    ↓
useCourseData hook from entities/course detects change
    ↓
Component re-renders
```

## 🎨 Type Safety

```typescript
// entities/course/model.ts
export interface Course {
  id: string;
  title: string;
  description: string;
  category: string;
}

// features/enroll-course/api/courseApi.ts
import type { Course } from '@/entities/course';

export async function fetchCourses(): Promise<Course[]> {
  // Type-safe from entities
}

// pages/dashboard/Dashboard.jsx  
import { useCourses } from '@/entities/course';

export function Dashboard() {
  const courses = useCourses(); // Type: Course[]
}
```

## 📦 Exporting from Slices

### Entity index.ts
```typescript
// entities/user/index.ts
export type { User, UserRole } from './model';
export { fetchUser, getUserById } from './api';
export { useUser } from './hooks'; // If has hooks
```

### Feature index.ts
```typescript
// features/auth/index.ts
export { LoginForm, SignupForm } from './ui';
export { useAuth, useAuthStatus } from './model';
export type { AuthState } from './model';
```

### Widget index.ts
```typescript
// widgets/navbar/index.ts
export { Navbar } from './Navbar';
export { NavbarMobile } from './NavbarMobile';
```

## 🚀 Best Practices

1. **Keep features small**: One feature = one user action
2. **Use public APIs**: Always export through index.ts
3. **Type everything**: Use TypeScript for type safety
4. **Test isolated**: Each layer has separated tests
5. **No cross-feature imports**: Use event system or shared state
6. **Colocation**: Keep related code close (model + ui + api)
7. **Clear naming**: Feature names should describe user action

## 🔗 Path Aliases (jsconfig.json)

```json
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["src/*"],
      "@shared/*": ["src/shared/*"],
      "@entities/*": ["src/entities/*"],
      "@features/*": ["src/features/*"],
      "@widgets/*": ["src/widgets/*"],
      "@pages/*": ["src/pages/*"],
      "@app/*": ["src/app/*"]
    }
  }
}
```

## 📊 Migration Checklist

- [ ] Move existing components to appropriate slices
- [ ] Create index.ts files with public APIs
- [ ] Update imports to use new structure
- [ ] Create TypeScript types in entities
- [ ] Organize Redux slices in features/model
- [ ] Set up absolute path aliases
- [ ] Document feature APIs
- [ ] Add ESLint rules to prevent cross-slice imports
