# Scheduler Manager

Takt features a high-precision local scheduler built to run daemon processes and CLI commands on macOS without resource overhead.

## Catch-up Strategy

If your macOS goes to sleep and misses a scheduled launch window, Takt's scheduler automatically resynchronizes on wake. It evaluates:
1. Whether the window was missed within a specific threshold (default: 1 hour).
2. If yes, it runs a catch-up session immediately to align the agent session.
3. If the sleep duration was longer than the threshold, the missed runs are logged as `skipped` to avoid double runs.

## Dynamic Sleep/Wake Sync

Takt registers with the macOS Workspace notification center to listen to sleep and wake events (`NSWorkspace.willSleepNotification` and `NSWorkspace.didWakeNotification`). Timers are paused and recalculated instantly upon waking up, ensuring zero lag or missed cron checks.
