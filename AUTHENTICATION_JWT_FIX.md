## Correction - Authentification JWT pour les requêtes /posts

### Problème
La page `/admin/posts` affichait "Error fetching posts" car les requêtes vers l'API n'envoyaient pas le token JWT.

### Solution Implémentée

#### 1. **Client Axios Centralisé** ([src/utils/apiClient.js](src/utils/apiClient.js))
- Instance axios configurée avec `withCredentials: true` (cookies automatiques)
- Intercepteur de requête qui ajoute le token JWT en header `Authorization: Bearer {token}`
- Intercepteur de réponse pour gérer les erreurs 401
- Support des deux méthodes d'authentification :
  - Cookies httpOnly (primaire)
  - Header Bearer token (fallback)

#### 2. **Service Posts** ([src/services/postsService.js](src/services/postsService.js))
Service centralisé pour toutes les opérations posts :
- `getAllPosts()` - GET /posts
- `getPostById(id)` - GET /posts/{id}
- `createPost(data)` - POST /posts/create-post
- `deletePost(id)` - DELETE /posts/{id}
- `addComment(postId, text)` - POST /posts/comment/{id}
- `deleteComment(postId, commentId)` - DELETE /posts/comment/{postId}/{commentId}
- `deleteReply(postId, commentId, replyId)` - DELETE /posts/comment/{postId}/{commentId}/reply/{replyId}
- Et autres opérations (like, replies)

#### 3. **Composant AllPosts.jsx** ([src/pages/admin/AllPosts.jsx](src/pages/admin/AllPosts.jsx))
- Remplacé les appels axios directs par le service `postsService`
- La gestion d'erreur améliorée
- Loge correctement les erreurs pour le débogage

#### 4. **Services Harmonisés**
Mis à jour tous les services existants pour utiliser le `apiClient` centralisé :
- [src/services/moduleService.js](src/services/moduleService.js)
- [src/services/lessonService.js](src/services/lessonService.js)
- [src/services/progressService.js](src/services/progressService.js)

### Backend (Non Modifié, Déjà Supporté)
Le middleware d'authentification [backend/middlewares/authorizationMiddleware.js](../backend/middlewares/authorizationMiddleware.js) supporte déjà :
- Authentification par cookie JWT httpOnly
- Authentification par header `Authorization: Bearer {token}`

### Authentification - Flux
```
1. Login → Backend crée cookie JWT (httpOnly)
2. Requête sortante:
   a) Cookie automatiquement envoyé (withCredentials: true)
   b) Header Bearer token si disponible en localStorage
   
3. Backend accepte les deux et extrait le user
```

### Avantages
✅ Sécurité - JWT obligatoire pour accéder aux posts  
✅ Cohérence - Tous les services utilisent maintenant le même client  
✅ Robustesse - Deux méthodes d'authentification supportées  
✅ Maintenabilité - Gestion centralisée des erreurs et headers  
✅ Extensibilité - Facile d'ajouter de nouveaux services  

### Test
Pour tester :
1. Aller à `/admin/posts`
2. La liste des posts devrait s'afficher sans erreur
3. Les opérations CRUD (créer, modifier, supprimer) doivent fonctionner
