# Staging, remotes, and branch management

Control what goes into commits, where it goes, and how branches relate to remotes.

## Goal

- Stage only what you want (partial commits).
- Add and use multiple remotes.
- List and clean up local/remote branches.

## Staging: what gets committed

```bash
# Stage specific files
git add path/to/file1 path/to/file2

# Stage by pattern
git add src/*.ts

# Unstage a file (keep changes)
git reset HEAD -- path/to/file

# Stage interactively (pick hunks)
git add -p
```

## Remotes: add and use another repo

```bash
# List remotes
git remote -v

# Add a second remote (e.g. fork)
git remote add fork https://github.com/user/repo.git

# Fetch from a specific remote
git fetch fork

# Push to a specific remote and branch
git push fork feature-branch
```

## Branches: list and clean up

```bash
# List local branches
git branch

# List remote-tracking branches
git branch -r

# List all (local + remote)
git branch -a

# Delete local branch (only if merged)
git branch -d old-branch

# Force-delete local branch
git branch -D old-branch

# Delete remote branch
git push origin --delete old-branch

# Prune stale remote-tracking branches
git fetch --prune
```

## Chain: sync main, then push your branch to fork

```bash
git checkout main
git pull origin main
git checkout feature-branch
git rebase main
git push fork feature-branch
```
