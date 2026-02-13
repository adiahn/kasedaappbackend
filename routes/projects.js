const express = require('express');
const router = express.Router();
const Project = require('../models/Project');

// @route   GET /api/v1/projects
// @desc    Get all enabled projects
// @access  Public (Mobile App)
router.get('/', async (req, res) => {
  try {
    const projects = await Project.find({ isEnabled: true }).sort({ createdAt: -1 });
    res.json(projects);
  } catch (err) {
    console.error('Error fetching projects:', err);
    res.status(500).json({ message: 'Server Error' });
  }
});

// @route   POST /api/v1/projects
// @desc    Add a new project
// @access  Private (Admin) - No middleware implemented yet, open for now
router.post('/', async (req, res) => {
  const { id, name, description, icon, listUrl, statsUrl, isEnabled } = req.body;

  try {
    // Check if project with same ID exists
    let project = await Project.findOne({ id });
    if (project) {
      return res.status(400).json({ message: 'Project with this ID already exists' });
    }

    project = new Project({
      id,
      name,
      description,
      icon,
      listUrl,
      statsUrl,
      isEnabled
    });

    await project.save();
    res.status(201).json(project);
  } catch (err) {
    console.error('Error creating project:', err);
    res.status(500).json({ message: 'Server Error' });
  }
});

// @route   PUT /api/v1/projects/:id
// @desc    Update a project
// @access  Private (Admin)
router.put('/:id', async (req, res) => {
  const { name, description, icon, listUrl, statsUrl, isEnabled } = req.body;
  const projectId = req.params.id;

  try {
    let project = await Project.findOne({ id: projectId });

    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }

    // Update fields if present in request body
    if (name) project.name = name;
    if (description) project.description = description;
    if (icon) project.icon = icon;
    if (listUrl !== undefined) project.listUrl = listUrl;
    if (statsUrl !== undefined) project.statsUrl = statsUrl;
    if (isEnabled !== undefined) project.isEnabled = isEnabled;

    await project.save();
    res.json(project);
  } catch (err) {
    console.error('Error updating project:', err);
    res.status(500).json({ message: 'Server Error' });
  }
});

// @route   DELETE /api/v1/projects/:id
// @desc    Remove a project
// @access  Private (Admin)
router.delete('/:id', async (req, res) => {
  try {
    const projectId = req.params.id;
    // Use deleteOne with filter
    const result = await Project.deleteOne({ id: projectId });

    if (result.deletedCount === 0) {
      return res.status(404).json({ message: 'Project not found' });
    }

    res.json({ message: 'Project removed' });
  } catch (err) {
    console.error('Error deleting project:', err);
    res.status(500).json({ message: 'Server Error' });
  }
});

module.exports = router;
