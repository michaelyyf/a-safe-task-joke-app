# A‑SAFE Full Stack Developer Task - Joke App

A small demo using Node.js + Express + SQLite. It loads jokes from the given joke JSON and displays them one at a time with a clean UI: click to reveal punchline, click again for the next joke.

## Prerequisites
- Node.js 20 (tested on Node 20)
- Internet access for the one‑time load jokes step (downloads the JSON from GitHub)
- SQLite It’s serverless and cross‑platform — no DB install required. The DB file `jokes.sqlite` is created locally.

## Localise Node.js Setup
```bash
# 1) Clone this repo (or copy files into a new folder)
git clone https://github.com/michaelyyf/a-safe-task-joke-app.git jokes-app && cd jokes-app

# 2) Install deps
npm install

# 3) Load jokes to database (downloads JSON and imports into SQLite)
npm run load-jokes

# 4) Start server
npm start

# 5) Open the app
# Visit http://localhost:3000 in your browser
```

## Dockerised Setup

You can run the app in a Docker container for easy deployment and isolation.

### Prerequisites
- [Docker Desktop](https://www.docker.com/products/docker-desktop/) installed and running

### Steps

```bash
# 1) Clone this repo
git clone https://github.com/michaelyyf/a-safe-task-joke-app.git jokes-app && cd jokes-app

# 2) Build the Docker image
docker build -t jokes-app .

# 3) Run the container
docker run -p 3000:3000 jokes-app

# 4) Open the app
# Visit http://localhost:3000 in your browser
```

> The Docker image will automatically install dependencies and load the jokes to the database.
