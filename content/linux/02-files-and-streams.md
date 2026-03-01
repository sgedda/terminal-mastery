# Files, streams, and text

Combine file operations, pipes, and text tools for real tasks.

## Goal

- Copy or move with patterns.
- Use pipes to transform text.
- Inspect and trim logs.

## Copy or move with find

```bash
# Copy all .conf files into backup/
find . -maxdepth 1 -name "*.conf" -exec cp {} backup/ \;

# Move all .old files to archive/
find . -name "*.old" -exec mv {} archive/ \;
```

## Pipes: filter and transform

```bash
# Lines containing "error", then only first column
cat app.log | grep "error" | awk '{print $1}'

# Unique sorted list of second column
cat data.csv | cut -d',' -f2 | sort -u

# Top 10 most common words in a file
cat file.txt | tr -s ' ' '\n' | sort | uniq -c | sort -rn | head -10
```

## Inspect logs: last N lines, follow, search

```bash
# Last 100 lines
tail -100 app.log

# Follow log in real time
tail -f app.log

# Last 50 lines that contain "ERROR"
tail -500 app.log | grep "ERROR"
```

## Chain: find large logs, show last lines

```bash
find /var/log -name "*.log" -size +10M -exec sh -c 'echo "=== {} ===" && tail -20 "$1"' _ {} \;
```

## Chain: list and compress old backups

```bash
find ./backups -name "*.tar" -mtime +30 -exec gzip {} \;
```

`-mtime +30` = older than 30 days.
