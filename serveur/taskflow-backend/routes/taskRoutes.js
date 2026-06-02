// ============================================================
// routes/taskRoutes.js — Routes RESTful pour les tâches
// Jalon 3 : Architecture MVC — Routage
// ============================================================

const express = require('express');
const router = express.Router();
const {
  getAllTasks,
  createTask,
  updateTaskStatus,
  deleteTask,
} = require('../controllers/taskController');

// GET    /api/tasks       → Récupérer toutes les tâches
router.get('/', getAllTasks);

// POST   /api/tasks       → Créer une nouvelle tâche
router.post('/', createTask);

// PUT    /api/tasks/:id   → Mettre à jour le statut d'une tâche
router.put('/:id', updateTaskStatus);

// DELETE /api/tasks/:id   → Supprimer une tâche
router.delete('/:id', deleteTask);

module.exports = router;