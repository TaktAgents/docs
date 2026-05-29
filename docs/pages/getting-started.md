# What is Takt?

**Takt** (German for "beat", "measure", "rhythm") is a premium, lightweight, native macOS menu bar utility designed for developers and power users who build with local AI CLI agents like Claude Code, Codex, Aider, or Gemini CLI. 

Rather than executing AI agents randomly, Takt automates scheduled launches of these agents to **align their session windows with your actual workday**.

---

## The Problem: Unpredictable Session Windows

Many premium AI coding tools operate on sliding usage quotas or "session windows" (for example, a 5-hour rolling limits window). These windows typically start the moment you first run a query.

* **Without Takt:** You sit down at **09:00**, but don't run your first command until an accidental launch at **10:37**. Your entire rolling limit shifts to reset at **15:37** and **20:37**. If you run out of tokens mid-afternoon, your deep-work rhythm is broken, and you are forced to wait for an awkward reset window late in the evening.
* **With Takt:** Takt acts as a "metronome" for your agents. It schedules silent, automated agent runs using tiny warm-up prompts (e.g. `"ok"`) at predictable times throughout the day, ensuring warm session windows are always ready when your work blocks begin.

### Visualizing the Alignment

Here is how Takt synchronizes your working blocks:

```text
Without Takt (Random Shifts):
10:37 ───── Random Session Window Starts
15:37 ───── Quota Resets (mid-deep work, potential throttle)
20:37 ───── Awkward Late Window

With Takt (Aligned Windows):
08:00 ───── Morning Window Started (Warm and ready for work)
13:00 ───── Afternoon Window Refreshed
18:00 ───── Evening Window Refreshed
23:00 ───── Night/Maintenance Window Aligned
```

---

## Core Pillars of Takt

Takt is designed with a strict **local-first, open-source, and developer-first** philosophy.

### 1. Robust Internal Scheduler
* **Custom Cron Support**: Run CLI agents at precise times using a standard 5-field cron parser (`minute hour day month weekday`), without relying on complex system launch daemons or system-wide cron.
* **Sleep/Wake Resilience**: The scheduler automatically catch up on missed runs upon macOS wake-up if they fell within a configurable time window (e.g., 15 minutes).

### 2. Premium Native macOS Menu Bar UI
* **Quiet Resident App**: Runs seamlessly in your menu bar. It stays out of the Dock and doesn't interrupt your workflow.
* **Instant State Visibility**: Check at a glance the status of all configured agents (idle, running, success, failed, skipped), next scheduled launches, and last successful run times directly from the dropdown.

### 3. Pre-Flight Protection with Network Guard
* **IP-based Protection**: Verifies your current public outgoing IP address before launching any commands.
* **Prevent Unintended Outbox**: If the current IP matches your configured block list (or doesn't match an allowed list), the execution is skipped *before* any agent process is spawned or prompts are sent.

### 4. Smart Limit Awareness (Limits Guard)
* **CodexBar Integration**: Integrates out-of-the-box with limits providers like **CodexBar**.
* **Intelligent Skip**: Reads rolling quota states and intelligently skips scheduled runs when usage limits are fully exhausted, avoiding wasting unnecessary warm-up executions.

### 5. Seamless CLI Integration
* **Connected Mode**: A local-only Unix domain socket (`takt.sock`) enables scriptable, instant control over the running menu bar app using terminal tools, Raycast, or shell scripts.
* **Standalone Mode**: The CLI can run as a completely headless runner on local systems or remote environments where the macOS UI application isn't active, executing the same pre-flight validations.

---

## System Requirements

Takt is built from the ground up utilizing Swift, SwiftUI, and macOS native app frameworks.

* **Operating System**: macOS 14 (Sonoma) or newer.
* **Architecture**: Universal (supports both Apple Silicon M1/M2/M3/M4 and Intel processors).
* **Local Workspace**: Local directory access and terminal configuration permissions.

---

## Next Steps

Get Takt installed on your Mac and configured in minutes:

* **[Installation Guide](/installation)**: Download Takt, register the CLI, and check the default folders.
* **[Quickstart Guide](/quickstart)**: Setup your first agent, trigger a manual run, and active the scheduler.
