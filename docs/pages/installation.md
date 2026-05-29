# Installation

This guide walks you through the step-by-step process of installing the Takt macOS Menu Bar Application, setting up the scriptable local CLI helper, and initializing your configuration.

---

## 1. Install the macOS Application

Takt is a native macOS application and requires **macOS 14 (Sonoma)** or later.

### Option A: Direct Download (Recommended)
1. Go to the [GitHub Releases](https://github.com/TaktAgents/takt/releases) page.
2. Download the latest `Takt.dmg` or `Takt.zip` package.
3. Open the downloaded package and drag the **Takt** application into your `/Applications` folder.
4. Launch Takt from your Applications folder or via Spotlight. You will see the Takt icon appear in your macOS menu bar.

### Option B: Installation via Homebrew
If you use the Homebrew package manager, you can add our official tap and install the native Menu Bar application and the command line tool directly:

```bash
# Add the Takt Agents tap
brew tap takt-agents/takt

# Install the native macOS Menu Bar application (Cask)
brew install --cask takt

# Install the scriptable command-line helper (Formula)
brew install takt
```


---

## 2. Set Up the CLI Helper

Takt includes a Bun-based command line interface `takt` which enables you to command the scheduler from your shell, Raycast scripts, or automation frameworks.

### Option A: Installation via Settings UI (Easiest)
1. Click the **Takt** icon in your macOS menu bar and select **Open Settings** (or press `⌘,`).
2. Navigate to the **CLI** tab in the left sidebar.
3. Click the **Install CLI** button.
   * This automatically registers and symlinks the pre-bundled `takt` binary to your user's local binary path (typically `~/.local/bin/takt` or `/usr/local/bin/takt`).
   * *Note: If write permissions are required for `/usr/local/bin`, macOS will prompt you to authorize the change.*

### Option B: Global Bun/NPM Package
If you prefer managing developer tools via package managers, you can install Takt globally using Bun:

```bash
bun install -g @taktagents/cli
```

### Option C: Manual Local Linking (For Contributors)
If you have cloned the Takt repository and want to link the CLI locally:

```bash
cd cli
bun install
bun link
```

---

## 3. Verify Your Installation

Once both the application and CLI are set up, open your terminal and verify that the CLI helper can communicate with the active menu bar process:

```bash
takt status
```

If the Takt menu bar application is running, you should see:

```text
Takt App Status: running
Connected to local socket at ~/Library/Application Support/Takt/takt.sock
```

If the app is not currently running, the CLI will transparently fallback to **Standalone Mode (Headless Engine)** and output:

```text
Running in Standalone mode (Takt App is not running).
Takt CLI Standalone Status: running
Loaded 0 agents
```

---

## 4. Explore the Configuration Directory

Takt is local-first and stores all settings, scheduled agents, and rolling log files in your system's application support directory:

```text
~/Library/Application Support/Takt/
```

Inside this directory, the following structure will be automatically created on the first launch:

* `settings.yaml`: Global application preferences (launch at login, notifications, network guard defaults, etc.).
* `agents/`: A directory containing individual `.yaml` configuration files for each of your scheduled AI CLI agents.
* `logs/`: High-performance, structured JSON log files recording every run, timeout, output, and skipped launch.
* `takt.sock`: A local-only UNIX domain socket used for high-speed communication between the CLI helper and the menu bar process.

> [!TIP]
> You can instantly locate and open this folder in Finder by navigating to **Settings → Advanced** (or **Дополнительно**) and clicking the **Reveal Config Folder** (or **Показать папку конфигурации**) button.

---

## Next Steps

Now that Takt is installed and verified, let's configure your very first agent:

* **[Quickstart Guide](/quickstart)**: Create an agent config, trigger a manual test execution, and activate the scheduler.
