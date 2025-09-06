// public/app.js
const setupEl = document.getElementById('setup');
const punchlineEl = document.getElementById('punchline');
const loaderEl = document.getElementById('loader');
const pillEl = document.getElementById('pill');
const clickArea = document.getElementById('click-area');
const nextBtn = document.getElementById('nextBtn');

let state = { phase: 'setup', current: null };

async function fetchRandom() {
    loaderEl.classList.remove('hidden');
    punchlineEl.classList.add('hidden');
    pillEl.textContent = 'SETUP';
    state.phase = 'setup';
    try {
        const res = await fetch('/api/jokes/random');
        if (!res.ok) throw new Error('Failed to load');
        const joke = await res.json();
        state.current = joke;
        setupEl.textContent = joke.setup;
        punchlineEl.textContent = joke.punchline;
    } catch (e) {
        setupEl.textContent = 'Oops, could not load a joke.';
        punchlineEl.textContent = e.message || 'Try again.';
        punchlineEl.classList.remove('hidden');
    } finally {
        loaderEl.classList.add('hidden');
    }
}

function advance() {
    if (!state.current) return;
    if (state.phase === 'setup') {
        // reveal punchline
        punchlineEl.classList.remove('hidden');
        pillEl.textContent = 'PUNCHLINE';
        state.phase = 'punchline';
    } else {
        // next joke
        fetchRandom();
    }
}

clickArea.addEventListener('click', advance);
clickArea.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        advance();
    }
});

nextBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    fetchRandom();
});

// initial load
fetchRandom();