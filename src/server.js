// src/server.js
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import cors from 'cors';
import jokesRouter from './api/jokes.js';
import 'dotenv/config';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(cors());
app.use(express.json());

// API
app.use('/api/jokes', jokesRouter);

// Static front-end
app.use(express.static(path.join(__dirname, '..', 'public')));

const PORT = process.env.PORT || 3000;
console.log('process.env.PORT:', process.env.PORT);
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));