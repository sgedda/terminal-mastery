# Terminal Mastery — Main Plan

## Vision

A repo that works as a **knowledge base and playground** for using terminal commands effectively. The focus is not on single commands in isolation but on **chains of commands** that achieve something meaningful (e.g. create branch → commit → push, or find → grep → xargs).

## Scope (initial)

1. **Git** — From basics (branch, commit, push) to more advanced (staging, remotes, cherry-pick, rebase).
2. **Linux** — Common workflows: find, grep, xargs, pipes, file ops, logs.

Content is **markdown files** that describe each workflow and show the actual command sequences.

## Delivery

- **Primary:** Knowledge bank of command-chain docs (markdown).
- **Secondary:** Simple web UI (React) to browse and read the docs. Running commands inside the project is a later possibility.

## Structure

- **`content/`** — All markdown docs. Organized by topic (e.g. `git/`, `linux/`). `index.json` drives the app navigation.
- **`app/`** — Vite + React app: sidebar from index, main area renders the selected markdown with `react-markdown`.
- **`app/public/content/`** — Copy of `content/` so the app can serve the markdown at runtime.

## Principles

- One doc per workflow or concept.
- Each doc: goal, command chain, short “why together” note; optional one-liner or table.
- Add new topics by adding `.md` files and updating `content/index.json`.

## Possible later steps

- Run commands from the app (e.g. “run this block” in the browser).
- More topics (e.g. Docker, k8s, SSH).
- Search over all docs.
