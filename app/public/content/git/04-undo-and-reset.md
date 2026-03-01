# Undo and reset

Recover from mistakes or throw away local changes without losing history you care about.

## Goal

- Discard unstaged changes in a file.
- Unstage files (keep working copy).
- Undo the last commit but keep changes staged or in working tree.
- Reset branch to match remote (hard).

## Discard changes in working copy

```bash
# Restore one file to last committed state
git checkout -- path/to/file

# Restore all tracked files (modern)
git restore path/to/file
git restore .
```

## Unstage (keep changes)

```bash
# Unstage one file
git reset HEAD -- path/to/file

# Unstage everything
git reset HEAD
# or
git restore --staged .
```

## Undo last commit, keep changes

```bash
# Move branch back one commit; changes stay staged
git reset --soft HEAD~1

# Move branch back one commit; changes stay in working tree (unstaged)
git reset --mixed HEAD~1
# or just
git reset HEAD~1
```

## Reset branch to match remote

```bash
# Fetch latest
git fetch origin

# Make current branch match origin/main (discards local commits and changes)
git reset --hard origin/main
```

**Warning:** `--hard` discards uncommitted and unpushed work. Use only when you’re sure.

## Chain: “I committed to main by mistake”

```bash
# Create a branch from current state (saves the commit)
git branch backup-main

# Reset main to match remote
git fetch origin
git reset --hard origin/main

# Now your work is on backup-main; move it to a proper branch
git checkout -b feature/my-work backup-main
```
