// src/load-jokes.js
import axios from 'axios';
import db from './db.js';


const URL = 'https://raw.githubusercontent.com/15Dkatz/official_joke_api/master/jokes/index.json';

async function load() {
    console.log('Downloading jokes...');
    const { data } = await axios.get(URL, { timeout: 20000 });
    if (!Array.isArray(data)) throw new Error('Unexpected JSON format');

    db.prepare('DELETE FROM jokes').run();

    const insert = db.prepare(
        'INSERT OR REPLACE INTO jokes (id, type, setup, punchline) VALUES (@id, @type, @setup, @punchline)'
    );

    const tx = db.transaction((rows) => {
        for (const row of rows) insert.run(row);
    });

    tx(data.map(j => ({
        id: j.id,
        type: j.type || null,
        setup: j.setup?.trim() || '',
        punchline: j.punchline?.trim() || ''
    })));

    const count = db.prepare('SELECT COUNT(*) as c FROM jokes').get().c;
    console.log(`Load jokes complete. Imported ${count} jokes.`);
}

load().catch((e) => {
    console.error('Loading failed:', e);
    process.exit(1);
});