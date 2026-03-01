# Linux command chains: essentials

Everyday workflows that combine a few commands for a clear outcome.

## Goal

- Find and inspect files.
- Search inside files and combine with other commands.
- Run previous commands safely.

## Find files and run a command on each

```bash
# Find all .log files under current dir and list them
find . -name "*.log" -type f

# Find and delete (dangerous; prefer -delete only after testing)
find . -name "*.tmp" -type f -delete

# Find and run a command on each (xargs)
find . -name "*.js" -type f | xargs wc -l
```

## Search inside files (grep) and count

```bash
# Search for "ERROR" in all .log files
grep "ERROR" *.log

# Recursive, show filename and line number
grep -rn "TODO" src/

# Count matches per file
grep -c "error" *.log
```

## Chain: find files, search inside, show context

```bash
# Find .py files, search for "def ", show 2 lines after match
find . -name "*.py" -type f | xargs grep -A 2 "def "
```

## Repeat the last command safely

```bash
# Run last command again
!!

# Run last command with sudo
sudo !!
```

## One-liner: list largest files in current directory

```bash
find . -type f -exec du -h {} + | sort -rh | head -20
```
