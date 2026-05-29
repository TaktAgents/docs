# Quickstart Guide

This quickstart guide will help you set up your very first scheduled AI agent in Takt, verify its execution, and monitor its status.

---

## Step 1: Create Your First Agent

Takt supports two ways to manage agents: via the native **Settings UI** or by placing **YAML configuration files** directly in the configuration directory.

### Option A: Via Settings UI (Recommended)
1. Click the **Takt** icon in the menu bar and select **Open Settings** (or press `⌘,`).
2. Click the **Agents** (or **Агенты**) tab in the left sidebar.
3. Click the **+ Add Agent** (or **+ Добавить агента**) button.
4. Select **Claude Code** from the catalog (which pre-fills recommended parameters) or select **Custom Agent**.
5. Configure the essential fields (see [Step 2](#step-2-understanding-the-agent-yaml) for configuration details).
6. Click **Save** (or **Сохранить**).

### Option B: Via YAML Configuration
Alternatively, you can create a file named `claude-code.yaml` inside the `agents` folder:

```bash
mkdir -p ~/Library/Application\ Support/Takt/agents
touch ~/Library/Application\ Support/Takt/agents/claude-code.yaml
```

Open this file in your favorite text editor and paste the configuration below.

---

## Step 2: The Agent YAML Configuration

Here is a standard configuration for scheduling **Claude Code** to reset its session window every 5 hours during a normal workday.

```yaml
# ~/Library/Application Support/Takt/agents/claude-code.yaml
name: Claude Code
enabled: true

# The binary command to run. Ensure it's available in your $PATH
command: claude
args:
  - --dangerously-skip-permissions

# The working directory where the command will execute
working_directory: /Users/username/workspace

# Interactive PTY mode is REQUIRED for tools like Claude Code that need a TTY
execution_mode: interactive_tty

# Input text sent to the process immediately after launch to trigger session reset
stdin: "ok"

# Cron schedules: 08:00, 13:00, 18:00, and 23:00 daily
schedule:
  - "0 8 * * *"
  - "0 13 * * *"
  - "0 18 * * *"
  - "0 23 * * *"

# Execution guardrails
timeout_seconds: 30
retry:
  enabled: true
  max_attempts: 3
  retry_delay_seconds: 15
```

---

## Step 3: Trigger a Manual Test Run

Before letting the scheduler take over, let's verify that the command executes successfully. You have three ways to trigger a manual run:

### Method A: From the Menu Bar
Click the Takt menu bar icon. You will see your newly configured **Claude Code** agent in the list. Hover over it and click **Run Now** (or the play icon).

### Method B: From the CLI Helper
In your terminal, run the following command:

```bash
takt run claude-code
```

### Method C: From Settings UI
In the **Agents** settings tab, locate your agent in the table and click the **Test Run** (or **Тестовый запуск**) button.

During the execution, the status indicator will turn blue and display a loading spinner. Once complete, it will update to a green **Success** indicator.

---

## Step 4: Monitor Logs and Outputs

Takt keeps track of everything locally. To see exactly what occurred during your test run:

1. Open **Settings** and go to the **Logs** tab in the sidebar.
2. Select your agent from the filter dropdown.
3. Click on the most recent execution row.
4. You can see the precise duration, exit code, and exact terminal output (stdout/stderr) of your agent:

```text
[13:00:00] [INFO] Spawning Claude Code via interactive TTY...
[13:00:02] [INFO] TTY ready. Sending stdin: "ok"
[13:00:05] [INFO] Process completed successfully with exit code 0.
```

---

## Step 5: Active the Scheduler

By default, Takt's background scheduler starts automatically at launch. 

* The menu bar dropdown shows the countdown time for the **Next run** of each active agent.
* If you need to temporarily stop Takt from starting agents (e.g. while you are out of office or offline), simply open the menu bar dropdown and click **Pause Scheduler**.
* Click **Resume Scheduler** when you are ready to begin alignment runs again.

---

## Next Steps

Now that your first agent is running smoothly, customize your security rules and providers:

* **[Network Guard Guide](/guides/network-guard)**: Protect your automated runs by locking down permitted public IP addresses.
* **[Limits & CodexBar Guide](/guides/limits)**: Enable quota awareness to skip runs when limits are exhausted.
* **[Configuration Reference](/configuration)**: Explore all available YAML options and global preferences.
