# CLI Reference

Takt ships with a lightweight, standalone terminal client `takt`. It communicates with the background menu bar application over a local UNIX Domain Socket.

## Command List

### `takt status`

Displays the current state of the scheduler and the background daemon.

```bash
takt status
```

### `takt agents`

Lists all configured agents, their activation state, and their next scheduled run.

```bash
takt agents
```

### `takt run <agent-name>`

Manually trigger a run for a specific agent immediately, bypassing the cron schedule.

```bash
takt run claude
```

### `takt run-all`

Manually trigger all enabled agents.

```bash
takt run-all
```

### `takt pause <duration>`

Pauses all scheduled triggers for a specific period (e.g. `2h`, `30m`).

```bash
takt pause 2h
```

### `takt resume`

Resumes scheduled triggers.

```bash
takt resume
```
