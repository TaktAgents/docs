# Configuration Reference

Takt is designed to be fully local-first and customizable. All preferences, scheduled runs, and agent setups are managed using human-readable YAML files.

---

## 1. Directory Structure

Takt stores its files in the standard macOS Application Support directory:

```text
~/Library/Application Support/Takt/
├── settings.yaml          # Global application settings
├── agents/                # Individual agent configurations (YAML)
│   ├── claude-code.yaml
│   └── codex.yaml
└── logs/                  # Structured execution logs (JSON)
```

---

## 2. Global settings.yaml Reference

The `settings.yaml` file controls the global behavior of the application, including the Network Guard pre-flight IP check, optional Limits Providers (such as CodexBar), notifications, and advanced diagnostic modes.

Here is a complete, fully-documented template for `settings.yaml`:

```yaml
# ~/Library/Application Support/Takt/settings.yaml

# General app-wide preferences
general:
  launch_at_login: true               # Start Takt automatically when logging into macOS (Default: true)
  enable_notifications: true         # Enable macOS user notifications on runs, blocks, or errors (Default: true)
  show_dock_icon: false               # Show the Takt icon in the macOS Dock (Default: false)
  start_scheduler_automatically: true # Start the background scheduler immediately when the app launches (Default: true)

# Scheduler behavior
scheduler:
  catch_up_after_sleep: true          # Re-sync and catch up on runs missed while macOS was asleep (Default: true)
  catch_up_window_minutes: 15         # Maximum window to trigger a missed run after wake-up (Default: 15)

# Network Guard configuration
network_guard:
  enabled: true                       # Enable pre-flight IP validation checks before agent launch (Default: false)
  blocked_public_ips:                 # List of specific public IPs from which launches are prohibited
    - "203.0.113.10"
    - "198.51.100.25"
  ip_check_timeout_seconds: 5         # Hard timeout for fetching public IP (Default: 5)
  cache_ttl_seconds: 60               # Cache duration for retrieved public IP (Default: 60)
  behavior_on_check_failure: "block"  # Behavior if IP echo server fails: "block" (skip runs) or "allow" (proceed) (Default: "block")
  notify_on_blocked_ip: true          # Send a macOS notification when a launch is blocked due to IP matching (Default: true)
  ip_check_urls:                      # List of redundant HTTP echo endpoints returning raw plain-text public IP
    - "https://api.ipify.org"
    - "https://ifconfig.me"
    - "https://icanhazip.com"
    - "https://2ip.ru"
    - "https://ifconfig.co/ip"
    - "https://ident.me"

# Optional usage limits integration
limits_providers:
  codexbar:
    enabled: false                    # Enable CodexBar as a usage limits provider (Default: false)
    cli_path: "/opt/homebrew/bin/codexbar" # Path to the CodexBar executable
    status_command: "status --json"  # CLI command used to fetch limits in structured JSON format

# Skip agent execution based on limits
limits_guard:
  enabled: false                      # Prevent runs if limits are exceeded or close to resetting (Default: false)
  provider: "codexbar"                # The active limits provider ("codexbar" or "custom")
  behavior_on_unknown: "allow"        # Policy when limit check fails: "allow" or "block" (Default: "allow")
  rules:
    - provider_agent: "codex"         # Limit provider agent ID
      local_agent: "Codex"            # Matching local Takt agent name
      skip_if_five_hour_exhausted: true # Skip schedule if 5-hour quota is depleted
      skip_if_weekly_exhausted: true  # Skip schedule if weekly quota is depleted
      skip_if_reset_within_minutes: 5 # Skip run if the quota window resets in under N minutes

# Debugging and diagnostics
advanced:
  debug_mode: false                   # Enable detailed debug logs (Default: false)
  pty_diagnostics: false              # Log diagnostic PTY streams to a dedicated file (Default: false)
  scheduler_diagnostics: false        # Log granular scheduler tick details (Default: false)
```

---

## 3. Agent Configuration Reference (`agents/*.yaml`)

Each agent you want Takt to run is defined in a separate YAML file inside the `agents/` subdirectory.

```yaml
# ~/Library/Application Support/Takt/agents/claude-code.yaml

name: Claude Code                     # Display name in UI and logs (Required)
enabled: true                         # Activate background scheduling for this agent (Default: true)
provider_ref: claude-code             # Optional map key to relate this agent to a limits provider

command: claude                       # Command or path to the agent binary (Required)
args:                                 # List of CLI arguments to pass to the agent process
  - --dangerously-skip-permissions
working_directory: /Users/roman/workspace # Directory where the agent process will be executed (Optional)

environment:                          # Custom environment variables for this process
  TERM: xterm-256color

stdin: "ok"                           # Text input to feed directly into the process's standard input (e.g. to prompt/start)

schedule:                             # List of schedule instances in standard 5-field cron syntax
  - "0 8 * * *"
  - "0 13 * * *"
  - "0 18 * * *"
  - "0 23 * * *"

execution_mode: pipe                  # Process stream handler: "pipe" (Default) or "interactive_tty" (PTY mode)

timeout_seconds: 30                   # Maximum execution time in seconds (Default: 30)

retry:                                # Robust retry strategy for failed/interrupted launches
  enabled: true                       # Retries execution on exit-code failure or timeout (Default: false)
  max_attempts: 3                     # Maximum execution attempts (1-10, Default: 3)
  retry_delay_seconds: 15             # Delay between retries in seconds (Default: 15)
```

### Properties and Types

| Field | Type | Required | Default | Description |
|---|---|---|---|---|
| `name` | String | **Yes** | — | Unique, friendly name of the agent shown in the macOS Menu Bar and Settings. |
| `enabled` | Boolean | No | `true` | Enables or disables background automated trigger runs. |
| `provider_ref` | String | No | — | Optional identifier mapped to CodexBar or custom providers to determine limits before launching. |
| `command` | String | **Yes** | — | The CLI command or absolute path to the executable (e.g., `claude`, `aider`, `/usr/local/bin/my-agent`). |
| `args` | Array of Strings | No | `[]` | Positional and keyword flags passed to the executable. |
| `working_directory`| String | No | — | Absolute path of the directory in which the process is spawned. |
| `environment` | Map of String -> String | No | `{}` | Key-value dictionary of environment variables available to the agent process. |
| `stdin` | String | No | — | The initial string fed to standard input to start the agent session loop (typically `"ok"`). |
| `schedule` | Array of Strings | **Yes** | — | Array of valid 5-field cron expressions. |
| `execution_mode` | String | No | `"pipe"` | Spawning strategy: `"pipe"` (uses standard pipes, non-interactive) or `"interactive_tty"` (spawns inside a pseudo-terminal PTY). |
| `timeout_seconds` | Integer | No | `30` | Time limit in seconds after which the process is gracefully killed (`SIGTERM` followed by `SIGKILL`). |
| `retry` | Object | No | — | Policy containing `enabled` (Boolean), `max_attempts` (1-10), and `retry_delay_seconds` (Integer). |

---

## 4. Configuration Validation Rules

Upon initial startup or when files are edited (via Hot-Reload / FSEvents), Takt validates all configuration properties. If an error is found, it is reported directly in the **Logs** tab of the settings UI and does **not** crash the application.

| Area / Field | Validation Check | Action on Failure |
|---|---|---|
| **YAML Syntax** | Config must be syntactically valid YAML. | Logs error, skips loading the affected file. |
| **`command`** | The binary name must exist in `$PATH` or point to a valid absolute path. | Logs warning, disables scheduled launches for this agent. |
| **`schedule`** | Must contain one or more valid 5-field cron expressions. | Skips scheduling this agent, logs error. |
| **`execution_mode`**| Must be exactly `"pipe"` or `"interactive_tty"`. | Reverts to `"pipe"`, logs warning. |
| **`working_directory`**| The directory must exist and be readable. | Resets working directory to Takt's root, logs warning. |
| **`timeout_seconds`**| Must be a positive integer `> 0` and `< 3600`. | Resets to default `30` seconds, logs warning. |
| **`retry.max_attempts`**| Must be an integer between `1` and `10`. | Clamps value to bounds or disables retry, logs warning. |

---

## 5. Complete Configuration Examples

### Example A: Claude Code (`agents/claude-code.yaml`)
Claude Code requires an interactive TTY environment (PTY) to start up successfully. We also bypass default permissions prompts for unattended scheduled launches and feed an initial `"ok"` prompt.

```yaml
# ~/Library/Application Support/Takt/agents/claude-code.yaml
name: Claude Code
enabled: true
provider_ref: claude-code
command: claude
args:
  - --dangerously-skip-permissions
environment:
  TERM: xterm-256color
stdin: "ok"
schedule:
  - "0 8 * * *"    # Morning deep work (08:00 AM)
  - "0 13 * * *"   # Afternoon slot (01:00 PM)
  - "0 18 * * *"   # Evening slot (06:00 PM)
  - "0 23 * * *"   # Night review (11:00 PM)
execution_mode: interactive_tty
timeout_seconds: 45
retry:
  enabled: true
  max_attempts: 2
  retry_delay_seconds: 10
```

### Example B: Codex (`agents/codex.yaml`)
Codex runs in a standard stream non-interactive pipeline. It is coupled to the Limits Guard through its `provider_ref`, so scheduled runs are skipped if CodexBar CLI indicates that the session's limit has been reached.

```yaml
# ~/Library/Application Support/Takt/agents/codex.yaml
name: Codex
enabled: true
provider_ref: codex
command: /opt/homebrew/bin/codex
args:
  - run
working_directory: /Users/roman/Code/project-a
schedule:
  - "30 9 * * *"   # Run daily at 09:30 AM
execution_mode: pipe
timeout_seconds: 30
```

