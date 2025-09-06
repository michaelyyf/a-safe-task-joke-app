// src/api/jokes.js
import express from 'express';
import db from '../db.js';

const router = express.Router();

// Return one random joke
router.get('/random', (req, res) => {
    const {type} = req.query;
    let joke;
    if (type) {
        const stmt = db.prepare('SELECT id, type, setup, punchline FROM jokes WHERE type = ? ORDER BY RANDOM() LIMIT 1');
        joke = stmt.get(type);
    } else {
        const stmt = db.prepare('SELECT id, type, setup, punchline FROM jokes ORDER BY RANDOM() LIMIT 1');
        joke = stmt.get();
    }

    if (!joke) return res.status(404).json({ error: 'No jokes found' });
    res.json(joke);
});

// GET /api/jokes/all - return all jokes
router.get('/all', (req, res) => {
    const stmt = db.prepare('SELECT id, type, setup, punchline FROM jokes');
    const jokes = stmt.all();
    res.json(jokes);
});

// GET /api/jokes/types - return distinct joke types
router.get('/types', (req, res) => {
    const stmt = db.prepare('SELECT type FROM jokes GROUP BY type ORDER BY type');
    const types = stmt.all().map(row => row.type).filter(Boolean);
    res.json(types);
});

// Optional: get by id
router.get('/:id', (req, res) => {
    const stmt = db.prepare('SELECT id, type, setup, punchline FROM jokes WHERE id = ?');
    const joke = stmt.get(Number(req.params.id));
    if (!joke) return res.status(404).json({ error: 'Not found' });
    res.json(joke);
});


export default router;