// ============================================================
// models/Task.js — Schéma et Modèle Mongoose pour une Tâche
// Jalon 2 : Modélisation NoSQL avec validations
// ============================================================

const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema(
  {
    // Titre : obligatoire, limité à 100 caractères
    title: {
      type: String,
      required: [true, 'Le titre de la tâche est obligatoire.'],
      trim: true,
      maxlength: [100, 'Le titre ne peut pas dépasser 100 caractères.'],
    },

    // Description : optionnelle
    description: {
      type: String,
      trim: true,
      default: '',
    },

    // Statut : valeur parmi l'énumération définie, défaut 'A faire'
    status: {
      type: String,
      enum: {
        values: ['A faire', 'En cours', 'Termine'],
        message: "Le statut '{VALUE}' n'est pas valide. Valeurs acceptées : 'A faire', 'En cours', 'Termine'.",
      },
      default: 'A faire',
    },
  },
  {
    timestamps: true,
  }
);

// Exportation du modèle compilé
module.exports = mongoose.model('Task', taskSchema);