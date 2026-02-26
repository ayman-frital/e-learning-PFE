# FSD Migration Guide - Step by Step

## 📋 Overview 

Ce guide vous aidera à migrer le codebase vers l'architecture FSD (Feature Sliced Design).

## 🎯 Phase 1: Setup Initial (Complété)

- ✅ Répertoires créés
- ✅ Fichiers index.ts créés
- ⏳ Maintenant: Migrer les fichiers existants

## 🚀 Phase 2: Migration des Fichiers

### Étape 1: Components → Shared UI

**Fichiers atomiques (réutilisables):**

De: `frontend/src/components/atoms/`
À: `frontend/src/shared/ui/`

```
Button.jsx          → shared/ui/Button.jsx
Card.jsx            → shared/ui/Card.jsx
Typography.jsx      → shared/ui/Typography.jsx
LoadingSpinner.jsx  → shared/components/LoadingSpinner.jsx
ErrorBoundary.jsx   → shared/components/ErrorBoundary.jsx
```

**Commande:**
```bash
# Move Button, Card, Typography to shared/ui
Move-Item frontend/src/components/atoms/Button.jsx frontend/src/shared/ui/
Move-Item frontend/src/components/atoms/Card.jsx frontend/src/shared/ui/
Move-Item frontend/src/components/atoms/Typography.jsx frontend/src/shared/ui/

# Move utilities to shared/components
Move-Item frontend/src/components/LoadingSpinner.jsx frontend/src/shared/components/
Move-Item frontend/src/components/ErrorBoundary.jsx frontend/src/shared/components/
```

### Étape 2: Widgets → Widgets Layer

**Large components (compositions):**

De: `frontend/src/components/`
À: `frontend/src/widgets/`

```
Navbar.jsx          → widgets/navbar/Navbar.jsx
Sidebar.jsx         → widgets/sidebar/Sidebar.jsx
AdminSidebar.jsx    → widgets/sidebar/AdminSidebar.jsx
ProgressBar.jsx     → features/progress-tracking/ui/ProgressBar.jsx
Statistics.jsx      → features/progress-tracking/ui/Statistics.jsx
VideoPlayer.jsx     → features/progress-tracking/ui/VideoPlayer.jsx
LearningHistory.jsx → features/progress-tracking/ui/LearningHistory.jsx
```

### Étape 3: Pages Components → Pages Layer

De: `frontend/src/pages/`
À: `frontend/src/pages/[page-name]/`

```
auth/
├── Login.jsx            → pages/auth/Login/Login.jsx
├── Signup.jsx           → pages/auth/Signup/Signup.jsx
├── ForgotPassword.jsx   → pages/auth/ForgotPassword/ForgotPassword.jsx
└── ResetPassword.jsx    → pages/auth/ResetPassword/ResetPassword.jsx

admin/
├── AdminDashboard.jsx   → pages/admin/AdminDashboard/AdminDashboard.jsx
├── AdminCategories.jsx  → pages/admin/AdminCategories/AdminCategories.jsx
├── AdminCourses.jsx     → pages/admin/AdminCourses/AdminCourses.jsx
├── AdminUsers.jsx       → pages/admin/AdminUsers/AdminUsers.jsx
└── AdminModules.jsx     → pages/admin/AdminModules/AdminModules.jsx

user/
├── Resources.jsx        → pages/dashboard/Resources/Resources.jsx
├── Communities.jsx      → pages/dashboard/Communities/Communities.jsx
├── UserDashboard.jsx    → pages/dashboard/UserDashboard/UserDashboard.jsx
└── LearningPaths.jsx    → pages/dashboard/LearningPaths/LearningPaths.jsx

course-details/
├── LessonPlayer.jsx     → pages/course-details/LessonPlayer/LessonPlayer.jsx
└── Paths.jsx            → pages/course-details/Paths/Paths.jsx

home/
└── Home.jsx             → pages/home/Home.jsx
```

### Étape 4: Services → Features (API + Hooks)

De: `frontend/src/services/`
À: `frontend/src/features/[feature]/api/` et `/model/`

```
authService.js              → features/auth/api/authApi.ts
courseService.js            → features/create-course/api/courseApi.ts
enrollmentService.js        → features/enroll-course/api/enrollmentApi.ts
reviewService.js            → features/submit-review/api/reviewApi.ts
userService.js              → features/update-profile/api/userApi.ts
progressService.js          → features/progress-tracking/api/progressApi.ts
learningPathService.js      → entities/course/api.ts
moduleService.js            → entities/course/api.ts
lessonService.js            → entities/course/api.ts
categoryService.js          → entities/course/api.ts
communityService.js         → entities/community/api.ts
postsService.js             → features/community-management/api/postsApi.ts
certificateService.js       → features/progress-tracking/api/certificateApi.ts
```

### Étape 5: Redux → Features Model

De: `frontend/src/toolkit/features/`
À: `frontend/src/features/[feature]/model/`

```
toolkit/features/auth/      → features/auth/model/
toolkit/features/courses/   → features/create-course/model/ + entities/course/
toolkit/features/lessons/   → entities/course/ + features/progress-tracking/model/
toolkit/features/progress/  → features/progress-tracking/model/
```

### Étape 6: Hooks → Shared ou Features

De: `frontend/src/hooks/`
À: `frontend/src/shared/hooks/` ou `features/[feature]/model/hooks/`

```
# Hooks réutilisables universels → shared
useForm.js                  → shared/hooks/useForm.ts
useFetch.js                 → shared/hooks/useFetch.ts

# Hooks liés à features → features
useLessonProgress.js        → features/progress-tracking/model/hooks/useLessonProgress.ts
useAuthenticatedAxios.js    → features/auth/model/hooks/useAuthenticatedAxios.ts
```

### Étape 7: Utils → Shared Utils

De: `frontend/src/utils/`
À: `frontend/src/shared/utils/`

```
errorHandler.js             → shared/utils/errorHandler.ts
formatters.js               → shared/utils/formatters.ts
validators.js               → shared/utils/validators.ts
httpClient.js               → shared/lib/httpClient.ts
```

## 📝 Update Imports

### Avant (Old)
```javascript
import Button from '../../../components/atoms/Button';
import { useAuth } from '../../../toolkit/features/auth/authSlice';
import { formatDate } from '../../../utils/formatters';
import Navbar from '../../../components/Navbar';
```

### Après (FSD)
```javascript
import { Button } from '@/shared/ui';
import { useAuth } from '@/features/auth';
import { formatDate } from '@/shared/utils';
import { Navbar } from '@/widgets/navbar';
```

## 🔧 jsconfig.json Configuration

Ajouter path aliases:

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

## ✅ Checklist de Migration

### Phase 1: Setup ✅
- [x] Créer répertoires FSD
- [x] Créer fichiers index.ts

### Phase 2: Migrate (In Progress)
- [ ] Migrer shared/ui components
- [ ] Migrer shared/components
- [ ] Migrer widgets
- [ ] Migrer pages
- [ ] Migrer features API
- [ ] Migrer features model (Redux)
- [ ] Migrer entities
- [ ] Migrer hooks
- [ ] Migrer utils

### Phase 3: Update Imports
- [ ] Update App.jsx routes
- [ ] Update component imports
- [ ] Update service imports
- [ ] Update Redux imports
- [ ] Test all routes

### Phase 4: Cleanup
- [ ] Delete old directories
- [ ] Delete old index files
- [ ] Verify build succeeds
- [ ] Run test suite

## 🎯 Priority Order

**High Priority (Do First):**
1. Migrate shared/ui (Button, Card, Typography)
2. Migrate shared/components (ErrorBoundary)
3. Migrate entities (types, api)
4. Update App.jsx to use new paths

**Medium Priority:**
5. Migrate features index files
6. Migrate Redux slices
7. Migrate service files to API files

**Low Priority:**
8. Migrate smaller utilities
9. Cleanup old files
10. Documentation updates

## 🚨 Common Pitfalls

❌ **DON'T:**
- Import internal files: `import from '@/features/auth/model/authSlice'`
- Mix old and new paths: some imports new, some imports old
- Create cross-feature imports without public API

✅ **DO:**
- Always use public API: `import from '@/features/auth'`
- Import from index.ts files
- Create intermediate steps - don't refactor everything at once

## 🔍 Verification Steps

After migration, verify:

```bash
# Check for old paths still being used
grep -r "src/components" src/*.jsx
grep -r "src/toolkit" src/*.jsx
grep -r "src/services" src/*.jsx

# Check build succeeds
npm run build

# Run tests
npm test

# Check for unused imports
# (Use ESLint unused imports rule)
```

## 📊 Migration Status

Track progress:

```
Shared/UI:              [ ]  5/5 components
Shared/Components:      [ ]  2/2 components
Widgets:                [ ]  4/10 components
Pages:                  [ ]  15/20+ pages
Features:               [ ]  7/7 features
Entities:               [ ]  5/5 entities
App Setup:              [ ]  Done
Imports Updated:        [ ]  100%
Old Files Deleted:      [ ]  Done
```

## 🤝 Questions & Troubleshooting

### Q: Can I have circular dependencies between features?
**A:** No. Use shared state (Redux) or public events instead.

### Q: Should I create models for simplefeat ures?
**A:** Only if they have state. Simple features can be just UI + API.

### Q: How do I handle shared state across features?
**A:** Via Redux in `/app/store`. Use selectors from `/features/*/model`.

### Q: When should I create a feature vs component?
**A:** Feature = user action. Component = UI building block.

## 📚 Resources

- [FSD Documentation](https://feature-sliced.design/)
- [Why FSD](https://feature-sliced.design/en/docs/key-concepts)
- [Best Practices](https://feature-sliced.design/en/docs/reference/layers)
