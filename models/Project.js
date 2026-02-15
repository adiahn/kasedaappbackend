const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
  id: {
    type: String, // unique slug, e.g. "kaseda-loans"
    required: true,
    unique: true, // Ensuring uniqueness
    trim: true,
    lowercase: true
  },
  name: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true, // Should be required for UI
    trim: true
  },
  icon: {
    type: String, // Ionicons name
    required: true,
    trim: true
  },
  listUrl: {
    type: String,
    // Allow empty string if not applicable yet
    default: '',
    trim: true
  },
  statsUrl: {
    type: String,
    // Allow empty string if not applicable yet
    default: '',
    trim: true
  },
  // New standardized URL field
  standardUrl: {
    type: String,
    default: '',
    trim: true
  },
  isEnabled: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true // Adds createdAt and updatedAt automatically
});

// Create model
const Project = mongoose.model('Project', projectSchema);

module.exports = Project;
