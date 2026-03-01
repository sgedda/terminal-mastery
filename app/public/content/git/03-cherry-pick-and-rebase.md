# Cherry-pick and rebase

Move specific commits or reorder history without merging.

## Goal

- Copy one or more commits onto your current branch (cherry-pick).
- Rebase your branch onto another branch for a linear history.

## Cherry-pick: bring a commit here

```bash
# Pick a single commit (by hash)
git cherry-pick abc1234

# Pick without committing (only apply changes)
git cherry-pick -n abc1234
# or
git cherry-pick --no-commit abc1234

# Pick a range (A not included, B included)
git cherry-pick A..B
```

**Typical use:** a fix was committed on `main` or another branch; you want that same change on your branch without merging.

```bash
git checkout feature-branch
git cherry-pick abc1234
```

## Rebase: replay your commits on top of another branch

```bash
# Rebase current branch onto main
git checkout feature-branch
git rebase main

# Interactive rebase (last 3 commits)
git rebase -i HEAD~3
```

In interactive rebase you can: reorder commits, squash, edit, or drop.

## Chain: sync with main using rebase, then push

```bash
git fetch origin
git checkout feature-branch
git rebase origin/main
# Fix conflicts if any, then:
git rebase --continue
git push --force-with-lease origin feature-branch
```

Use `--force-with-lease` so you don’t overwrite someone else’s push.

## When to use what

| Need | Use |
|------|-----|
| One commit from elsewhere | `git cherry-pick <hash>` |
| Linear history on top of main | `git rebase main` |
| Clean up / squash last N commits | `git rebase -i HEAD~N` |
