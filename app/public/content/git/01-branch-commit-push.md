# Create a branch, commit, and push

A minimal workflow to start working on a new feature or fix without touching `main`.

## Goal

Create a new branch, make a commit, and push it to the remote so others can see it or you can open a PR.

## Command chain

```bash
# 1. Ensure you're on latest main (optional but recommended)
git checkout main
git pull origin main

# 2. Create and switch to a new branch
git checkout -b feature/my-feature

# 3. Make changes, then stage and commit
git add .
git commit -m "Add my feature"

# 4. Push the branch to remote (first time: set upstream)
git push -u origin feature/my-feature
```

## Why together

- `checkout -b` creates and switches in one step.
- `pull` first avoids basing your branch on outdated history.
- `push -u` sets the upstream so later you can just run `git push` and `git pull` without extra arguments.

## One-liner (after editing files)

```bash
git checkout main && git pull origin main && git checkout -b feature/my-feature && git add . && git commit -m "Add my feature" && git push -u origin feature/my-feature
```
