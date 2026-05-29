# Configuration Reference

Takt is configured using plain YAML files located in `~/.config/takt/`.

## Structure

```text
~/.config/takt/
├── settings.yaml        # Global settings (Network Guard, Limits, UI)
└── agents/              # Individual agent configurations
    ├── claude.yaml
    └── aider.yaml
```

## Global settings.yaml

Here is an example `settings.yaml` file:

```yaml
# ~/.config/takt/settings.yaml
network_guard:
  enabled: true
  blocked_ips:
    - "192.0.2.1"
  blocked_ranges:
    - "198.51.100.0/24"
  check_timeout_seconds: 5

limits_provider:
  enabled: true
  provider: codexbar # Read limits from CodexBar CLI
```

## Agent configuration

Each file in the `agents/` folder defines a separate agent. Here is an example `agents/claude.yaml`:

```yaml
name: Claude Code
enabled: true
command: claude
args:
  - --dangerously-skip-permissions
stdin: "ok"
schedule:
  - "0 8 * * *"
  - "0 13 * * *"
  - "0 18 * * *"
  - "0 23 * * *"
execution_mode: interactive_tty
timeout_seconds: 30
```

### Reference Fields

| Field | Type | Description |
|---|---|---|
| `name` | String | Display name of the agent in the menu bar and UI. |
| `enabled` | Boolean | Whether the agent schedule is active. |
| `command` | String | Command or path to the agent binary. |
| `args` | Array | Command line arguments to pass to the agent process. |
| `stdin` | String | Inputs to send to the process stdin (e.g. `"ok"`). |
| `schedule` | Array | List of 5-field cron expressions. |
| `execution_mode` | String | `interactive_tty` (PTY mode) or `pipe` (standard streams). |
| `timeout_seconds` | Integer | Hard limit after which the process is gracefully killed. |
