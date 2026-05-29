# Limits & CodexBar Integration

Takt integrates optionally with **CodexBar** to query AI usage limits and token usage quotas.

## Limits Awareness

By detecting the presence of CodexBar and executing its CLI, Takt dynamically updates its scheduling engine.

If your Claude Code or Codex window is exhausted (e.g. 100% of limits used), Takt:
1. Skips the scheduled launch.
2. Displays the exact reset countdown inside the macOS menu bar.
3. Restarts normal launches once the limits window resets.

## Configuration

Ensure CodexBar CLI is enabled in your `settings.yaml`:

```yaml
limits_provider:
  enabled: true
  provider: codexbar
```

Takt will automatically scan for the `codexbar` binary on your `PATH`.
