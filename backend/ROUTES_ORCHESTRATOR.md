// Routes Orchestrator - app.js modification template

/*
  MISE À JOUR REQUISE DANS app.js:
  
  Remplacez les anciens imports de routes par:
*/

import express from 'express';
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

const app = express();

// Middlewares globaux
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes Publiques (sans authentification)
app.use('/api/auth', authRoutes);  // À créer depuis modules/auth/routes

// Routes Protégées (avec authentification)
app.use('/api/users', authMiddleware, userRoutes);
app.use('/api/courses', courseRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/enrollments', authMiddleware, enrollmentRoutes);
app.use('/api/reviews', authMiddleware, reviewRoutes);
app.use('/api/community', authMiddleware, communityRoutes);
app.use('/api/progress', authMiddleware, progressRoutes);
app.use('/api/learning-paths', authMiddleware, learningPathsRoutes);

// Middleware de gestion des erreurs global
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({
    error: err.message || 'Erreur interne du serveur'
  });
});

export default app;
