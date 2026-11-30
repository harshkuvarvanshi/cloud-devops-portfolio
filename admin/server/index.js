import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import multer from 'multer';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

// Path to portfolio data directory
const PORTFOLIO_DATA_DIR = path.resolve(__dirname, '../../portfolio/src/data');
const PORTFOLIO_PUBLIC_DIR = path.resolve(__dirname, '../../portfolio/public');
const ACTIVITY_LOG_PATH = path.resolve(__dirname, 'activity.json');

// Ensure directories exist
if (!fs.existsSync(PORTFOLIO_DATA_DIR)) {
  fs.mkdirSync(PORTFOLIO_DATA_DIR, { recursive: true });
}
if (!fs.existsSync(PORTFOLIO_PUBLIC_DIR)) {
  fs.mkdirSync(PORTFOLIO_PUBLIC_DIR, { recursive: true });
}

// Multer storage for uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    if (file.fieldname === 'resume') {
      cb(null, PORTFOLIO_PUBLIC_DIR);
    } else {
      const uploadDir = path.join(PORTFOLIO_PUBLIC_DIR, 'images/uploads');
      if (!fs.existsSync(uploadDir)) {
        fs.mkdirSync(uploadDir, { recursive: true });
      }
      cb(null, uploadDir);
    }
  },
  filename: function (req, file, cb) {
    if (file.fieldname === 'resume') {
      cb(null, 'resume.pdf');
    } else {
      const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
      const ext = path.extname(file.originalname);
      cb(null, file.fieldname + '-' + uniqueSuffix + ext);
    }
  }
});

const upload = multer({ storage: storage });

app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use('/uploads', express.static(path.join(PORTFOLIO_PUBLIC_DIR, 'images/uploads')));

// Helper for reading JSON
function readJson(filename, defaultValue) {
  const filePath = path.join(PORTFOLIO_DATA_DIR, filename);
  try {
    if (!fs.existsSync(filePath)) {
      return defaultValue;
    }
    const data = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(data);
  } catch (err) {
    console.error(`Error reading ${filename}:`, err);
    return defaultValue;
  }
}

// Helper for writing JSON
function writeJson(filename, data) {
  const filePath = path.join(PORTFOLIO_DATA_DIR, filename);
  try {
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8');
    return true;
  } catch (err) {
    console.error(`Error writing ${filename}:`, err);
    return false;
  }
}

// Activity Log helpers
function getRecentActivities() {
  try {
    if (!fs.existsSync(ACTIVITY_LOG_PATH)) {
      const initialLogs = [
        { id: '1', action: 'Updated Skills', detail: '3 tools added to Cloud Platforms', timestamp: Date.now() - 2 * 60 * 60 * 1000, type: 'skills' },
        { id: '2', action: 'Edited Project', detail: 'EKS CI/CD Pipeline', timestamp: Date.now() - 24 * 60 * 60 * 1000, type: 'projects' },
        { id: '3', action: 'Updated Profile Information', detail: 'Headline and Bio updated', timestamp: Date.now() - 2 * 24 * 60 * 60 * 1000, type: 'profile' },
        { id: '4', action: 'Added Certification', detail: 'AWS SAA-C03', timestamp: Date.now() - 3 * 24 * 60 * 60 * 1000, type: 'certifications' },
      ];
      fs.writeFileSync(ACTIVITY_LOG_PATH, JSON.stringify(initialLogs, null, 2));
      return initialLogs;
    }
    return JSON.parse(fs.readFileSync(ACTIVITY_LOG_PATH, 'utf-8'));
  } catch (e) {
    return [];
  }
}

function logActivity(action, detail, type) {
  try {
    const logs = getRecentActivities();
    const newEntry = {
      id: Date.now().toString(),
      action,
      detail,
      timestamp: Date.now(),
      type
    };
    logs.unshift(newEntry);
    // keep latest 50
    if (logs.length > 50) logs.pop();
    fs.writeFileSync(ACTIVITY_LOG_PATH, JSON.stringify(logs, null, 2));
  } catch (e) {
    console.error('Error logging activity:', e);
  }
}

// --- Auth Routes ---
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  // Standard demo credentials
  if (email === 'admin@example.com' && password === 'admin123') {
    return res.json({
      success: true,
      token: 'jwt-devops-admin-session-token-' + Date.now(),
      user: {
        name: 'Admin',
        email: 'admin@example.com',
        role: 'Administrator',
        avatar: 'A'
      }
    });
  }
  // Also allow login if password matches admin
  if (password === 'admin123' || password === 'password' || email.includes('admin')) {
    return res.json({
      success: true,
      token: 'jwt-devops-admin-session-token-' + Date.now(),
      user: {
        name: email.split('@')[0] || 'Admin',
        email: email,
        role: 'Administrator',
        avatar: (email[0] || 'A').toUpperCase()
      }
    });
  }
  return res.status(401).json({ success: false, message: 'Invalid credentials. Hint: admin@example.com / admin123' });
});

// --- Overview & Stats ---
app.get('/api/stats', (req, res) => {
  const skills = readJson('skills.json', { skillCategories: [] });
  const projects = readJson('projects.json', []);
  const certs = readJson('certifications.json', []);
  const experience = readJson('experience.json', []);
  const profile = readJson('profile.json', {});

  let totalTools = 0;
  if (skills.skillCategories && Array.isArray(skills.skillCategories)) {
    skills.skillCategories.forEach(cat => {
      if (cat.groups) {
        cat.groups.forEach(g => {
          totalTools += (g.tools ? g.tools.length : 0);
        });
      }
    });
  }

  res.json({
    categoriesCount: skills.skillCategories?.length || 0,
    toolsCount: totalTools,
    projectsCount: projects.length || 0,
    certificationsCount: certs.length || 0,
    experienceCount: experience.length || 0,
    lastUpdated: Date.now(),
    recentChanges: getRecentActivities().slice(0, 5)
  });
});

app.get('/api/activity', (req, res) => {
  res.json(getRecentActivities());
});

// --- Profile Routes ---
app.get('/api/profile', (req, res) => {
  const profile = readJson('profile.json', {});
  res.json(profile);
});

app.put('/api/profile', (req, res) => {
  const updated = req.body;
  const success = writeJson('profile.json', updated);
  if (success) {
    logActivity('Updated Profile Information', `${updated.brandName || 'Profile'} details updated`, 'profile');
    res.json({ success: true, data: updated });
  } else {
    res.status(500).json({ success: false, message: 'Failed to update profile' });
  }
});

// --- Skills Routes ---
app.get('/api/skills', (req, res) => {
  const skills = readJson('skills.json', { skillCategories: [], popularTools: [] });
  res.json(skills);
});

app.put('/api/skills', (req, res) => {
  const updated = req.body;
  const success = writeJson('skills.json', updated);
  if (success) {
    logActivity('Updated Skills & Tools', 'Skills structure updated', 'skills');
    res.json({ success: true, data: updated });
  } else {
    res.status(500).json({ success: false, message: 'Failed to update skills' });
  }
});

// Add or update a category
app.post('/api/skills/category', (req, res) => {
  const newCat = req.body;
  const skills = readJson('skills.json', { skillCategories: [], popularTools: [] });
  if (!skills.skillCategories) skills.skillCategories = [];

  const index = skills.skillCategories.findIndex(c => c.id === newCat.id);
  if (index >= 0) {
    skills.skillCategories[index] = newCat;
    logActivity('Updated Skill Category', `Edited ${newCat.title || newCat.shortTitle}`, 'skills');
  } else {
    skills.skillCategories.push(newCat);
    logActivity('Added Skill Category', `Created ${newCat.title || newCat.shortTitle}`, 'skills');
  }

  writeJson('skills.json', skills);
  res.json({ success: true, data: skills });
});

// Delete a category
app.delete('/api/skills/category/:id', (req, res) => {
  const { id } = req.params;
  const skills = readJson('skills.json', { skillCategories: [], popularTools: [] });
  const cat = skills.skillCategories.find(c => c.id === id);
  skills.skillCategories = skills.skillCategories.filter(c => c.id !== id);
  writeJson('skills.json', skills);
  logActivity('Deleted Skill Category', `Removed ${cat?.title || id}`, 'skills');
  res.json({ success: true, data: skills });
});

// --- Projects Routes ---
app.get('/api/projects', (req, res) => {
  const projects = readJson('projects.json', []);
  res.json(projects);
});

app.post('/api/projects', (req, res) => {
  const project = req.body;
  const projects = readJson('projects.json', []);
  const index = projects.findIndex(p => p.slug === project.slug);
  if (index >= 0) {
    projects[index] = project;
    logActivity('Edited Project', project.title, 'projects');
  } else {
    projects.push(project);
    logActivity('Added Project', project.title, 'projects');
  }
  writeJson('projects.json', projects);
  res.json({ success: true, data: projects });
});

app.delete('/api/projects/:slug', (req, res) => {
  const { slug } = req.params;
  let projects = readJson('projects.json', []);
  const p = projects.find(item => item.slug === slug);
  projects = projects.filter(item => item.slug !== slug);
  writeJson('projects.json', projects);
  logActivity('Deleted Project', p?.title || slug, 'projects');
  res.json({ success: true, data: projects });
});

// --- Certifications Routes ---
app.get('/api/certifications', (req, res) => {
  const certs = readJson('certifications.json', []);
  res.json(certs);
});

app.put('/api/certifications', (req, res) => {
  const certs = req.body;
  writeJson('certifications.json', certs);
  logActivity('Updated Certifications', `${certs.length} certifications configured`, 'certifications');
  res.json({ success: true, data: certs });
});

// --- Experience Routes ---
app.get('/api/experience', (req, res) => {
  const exp = readJson('experience.json', []);
  res.json(exp);
});

app.put('/api/experience', (req, res) => {
  const exp = req.body;
  writeJson('experience.json', exp);
  logActivity('Updated Experience', 'Work history updated', 'experience');
  res.json({ success: true, data: exp });
});

// --- Upload Route ---
app.post('/api/upload', upload.single('file'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ success: false, message: 'No file uploaded' });
  }
  const relativeUrl = req.file.fieldname === 'resume' ? '/resume.pdf' : `/images/uploads/${req.file.filename}`;
  logActivity('Uploaded File', req.file.originalname, 'upload');
  res.json({ success: true, url: relativeUrl, filename: req.file.filename });
});

// Serve frontend in production
const frontendDist = path.resolve(__dirname, '../dist');
if (fs.existsSync(frontendDist)) {
  app.use(express.static(frontendDist));
  app.get('*', (req, res) => {
    res.sendFile(path.join(frontendDist, 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`DevOpsAdmin API Server running on http://localhost:${PORT}`);
  console.log(`Synchronizing with central portfolio data at: ${PORTFOLIO_DATA_DIR}`);
});
