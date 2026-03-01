# Processes and jobs

Run commands in the background, list and kill processes, and chain with job control.

## Goal

- Run a long command in the background.
- List and kill processes by name or port.
- Use job control (fg, bg, jobs) in the shell.

## Run in background and detach

```bash
# Start in background (still attached to terminal)
long-running-command &

# Start detached (survives terminal close)
nohup long-running-command > out.log 2>&1 &

# Or use disown after starting with &
long-running-command &
disown
```

## Find and kill by name or port

```bash
# Find process by name
pgrep -fl "node"
# or
ps aux | grep node

# Find process using a port (e.g. 3000)
lsof -i :3000
# on Linux often:
netstat -tlnp | grep 3000

# Kill by name
pkill -f "my-script"

# Kill by PID
kill 12345
kill -9 12345   # force
```

## Job control (same shell)

```bash
# Start job in background
sleep 60 &

# List jobs
jobs

# Bring to foreground
fg %1

# Send to background (if suspended)
bg %1
```

## Chain: kill whatever is on port 8080

```bash
# Get PID listening on 8080, then kill
kill $(lsof -t -i :8080)
# or force
kill -9 $(lsof -t -i :8080)
```

## Chain: run two commands in parallel, wait for both

```bash
command1 &
command2 &
wait
echo "Both finished"
```
