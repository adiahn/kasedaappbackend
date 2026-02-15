require('dotenv').config();
const mongoose = require('mongoose');
const Project = require('./models/Project');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/kaseda_registry';

const existingProjects = [
  {
    id: 'kaseda-certificate',
    name: 'Kaseda Certificate',
    description: 'Download and verify your Kaseda certificates.',
    icon: 'ribbon-outline',
    listUrl: 'https://certificatebackend-psi.vercel.app/api/v1/kaseda-connect', // Updated legacy field
    statsUrl: '', 
    standardUrl: 'https://certificatebackend-psi.vercel.app/api/v1/kaseda-connect', // New standard field
    isEnabled: true
  },
  {
    id: 'kaseda-academy',
    name: 'Kaseda Academy',
    description: 'Access educational resources and training via Kaseda Academy.',
    icon: 'school-outline',
    listUrl: 'https://academybackend-kjpz.vercel.app/api/v1/kaseda-connect', // Now provided
    statsUrl: 'https://academybackend-kjpz.vercel.app/api/v1/kaseda-connect', // Consolidated
    standardUrl: 'https://academybackend-kjpz.vercel.app/api/v1/kaseda-connect', // New standard field
    isEnabled: true
  }
];

const seedDB = async () => {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB for seeding...');

    // Clear existing projects to avoid duplicates or stale data
    await Project.deleteMany({});
    console.log('Cleared existing projects.');

    // Insert new projects
    await Project.insertMany(existingProjects);
    console.log('Seed data inserted successfully:');
    existingProjects.forEach(p => console.log(` - ${p.name} (${p.id}) -> ${p.standardUrl}`));

    process.exit(0);
  } catch (err) {
    console.error('Error seeding database:', err);
    process.exit(1);
  }
};

seedDB();
