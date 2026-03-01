# Terminal Mastery

Knowledge base and playground for **Git** and **Linux** command chains — sequences that achieve something useful, not single commands in isolation.

See **[PLAN.md](PLAN.md)** for the main plan and vision.

## Content (Markdown)

- **`content/`** — All docs live here. Edit or add `.md` files, then update `content/index.json` so they appear in the app.
- **Git:** branch/commit/push, staging & remotes, cherry-pick & rebase, undo & reset.
- **Linux:** find/grep/xargs, files and streams, processes and jobs.

## Run the app

```bash
cd app
npm install
npm run dev
```

Open the URL shown (e.g. http://localhost:5173). Use the sidebar to pick a topic; the main area renders the markdown.

## Project layout

```
terminal-mastery/
├── content/           # Markdown knowledge base
│   ├── index.json     # Nav index (sections + items)
│   ├── git/
│   └── linux/
├── app/               # Vite + React app
│   └── public/content # Synced from content/ (served static)
├── scripts/
│   └── sync-content.sh
└── README.md
```

After changing files in `content/`, sync into the app so the dev server serves them:

```bash
./scripts/sync-content.sh
```

Then run or restart `npm run dev` in `app/`.
