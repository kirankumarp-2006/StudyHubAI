import { DB } from '../models/db.js';

export const getProjects = async (req, res) => {
  try {
    const projects = await DB.getProjects();
    res.json({ success: true, count: projects.length, data: projects });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching research projects' });
  }
};

export const createProject = async (req, res) => {
  try {
    const { title, domain, abstract, status, progress, collaborators } = req.body;
    if (!title) {
      return res.status(400).json({ success: false, message: 'Project title is required.' });
    }

    const project = await DB.addProject({
      title,
      domain,
      abstract,
      status,
      progress,
      collaborators
    });

    res.status(201).json({ success: true, message: 'Research project created!', data: project });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error creating project' });
  }
};
