const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const { v4: uuidv4 } = require('uuid');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
const PORT = 2000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Database setup
const dbPath = path.join(__dirname, 'data', 'app.db');
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Database connection error:', err);
  } else {
    console.log('✓ Connected to SQLite database');
  }
});

// Initialize database tables
const initializeDatabase = () => {
  db.run(`
    CREATE TABLE IF NOT EXISTS notes (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      content TEXT,
      category TEXT,
      priority TEXT DEFAULT 'medium',
      color TEXT DEFAULT '#FFFFFF',
      isPinned INTEGER DEFAULT 0,
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
      updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `, (err) => {
    if (err) console.error('Table creation error:', err);
    else console.log('✓ Database tables initialized');
  });
};

initializeDatabase();

// Helper functions for database
const getAll = (sql, params = []) => {
  return new Promise((resolve, reject) => {
    db.all(sql, params, (err, rows) => {
      if (err) reject(err);
      else resolve(rows);
    });
  });
};

const getOne = (sql, params = []) => {
  return new Promise((resolve, reject) => {
    db.get(sql, params, (err, row) => {
      if (err) reject(err);
      else resolve(row);
    });
  });
};

const run = (sql, params = []) => {
  return new Promise((resolve, reject) => {
    db.run(sql, params, (err) => {
      if (err) reject(err);
      else resolve();
    });
  });
};

// API Routes

// Get all notes
app.get('/api/notes', async (req, res) => {
  try {
    const notes = await getAll('SELECT * FROM notes ORDER BY isPinned DESC, updatedAt DESC');
    res.json({ success: true, data: notes });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get note by ID
app.get('/api/notes/:id', async (req, res) => {
  try {
    const note = await getOne('SELECT * FROM notes WHERE id = ?', [req.params.id]);
    if (!note) {
      return res.status(404).json({ success: false, error: 'Note not found' });
    }
    res.json({ success: true, data: note });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Create new note
app.post('/api/notes', async (req, res) => {
  try {
    const { title, content, category, priority, color } = req.body;
    const id = uuidv4();
    
    await run(
      'INSERT INTO notes (id, title, content, category, priority, color) VALUES (?, ?, ?, ?, ?, ?)',
      [id, title || 'Untitled', content || '', category || 'general', priority || 'medium', color || '#FFFFFF']
    );
    
    res.status(201).json({ success: true, message: 'Note created', id });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Update note
app.put('/api/notes/:id', async (req, res) => {
  try {
    const { title, content, category, priority, color, isPinned } = req.body;
    
    const note = await getOne('SELECT id FROM notes WHERE id = ?', [req.params.id]);
    if (!note) {
      return res.status(404).json({ success: false, error: 'Note not found' });
    }
    
    await run(
      'UPDATE notes SET title = ?, content = ?, category = ?, priority = ?, color = ?, isPinned = ?, updatedAt = CURRENT_TIMESTAMP WHERE id = ?',
      [title, content, category, priority, color, isPinned ? 1 : 0, req.params.id]
    );
    
    res.json({ success: true, message: 'Note updated' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Delete note
app.delete('/api/notes/:id', async (req, res) => {
  try {
    const note = await getOne('SELECT id FROM notes WHERE id = ?', [req.params.id]);
    if (!note) {
      return res.status(404).json({ success: false, error: 'Note not found' });
    }
    
    await run('DELETE FROM notes WHERE id = ?', [req.params.id]);
    res.json({ success: true, message: 'Note deleted' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Toggle pin
app.patch('/api/notes/:id/pin', async (req, res) => {
  try {
    const note = await getOne('SELECT isPinned FROM notes WHERE id = ?', [req.params.id]);
    if (!note) {
      return res.status(404).json({ success: false, error: 'Note not found' });
    }
    
    await run('UPDATE notes SET isPinned = ?, updatedAt = CURRENT_TIMESTAMP WHERE id = ?', 
      [note.isPinned ? 0 : 1, req.params.id]);
    
    res.json({ success: true, message: 'Note pin status updated' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Search notes
app.get('/api/search', async (req, res) => {
  try {
    const query = req.query.q || '';
    const notes = await getAll(
      'SELECT * FROM notes WHERE title LIKE ? OR content LIKE ? ORDER BY isPinned DESC, updatedAt DESC',
      [`%${query}%`, `%${query}%`]
    );
    res.json({ success: true, data: notes });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server is running', port: PORT });
});

// Start server
app.listen(PORT, () => {
  console.log(`\n✓ Server running on http://localhost:${PORT}`);
  console.log(`✓ Database: data/app.db`);
  console.log(`✓ Press Ctrl+C to stop\n`);
});

module.exports = app;
