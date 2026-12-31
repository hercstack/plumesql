---
title: "Settings: Terminal"
description: "Every Terminal setting of PlumeSQL, with its key, default and values."
outline: [2, 3]
---

# Terminal

12 settings, under **Settings > Terminal** in the app. How settings work is in [Settings and keyboard](/guide/settings-and-keyboard).

### Terminal {#terminal-enabled}

`terminal.enabled`

The integrated terminal, which runs a shell in the workspace, in the panel or in a tab. When off, no shell opens, and command extensions cannot run either, since they run in a terminal.

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global only
- **Since:** 0.19.0

On Windows it needs Windows 10 version 1809 or later.

### Client tools per server version {#tools-preferred}

`tools.preferred`

Which installation of the PostgreSQL client tools (`psql`, `pg_dump`, `pg_restore` ...) a command extension runs for servers of a given version, when you want another than the default. Set it on the System page, under Client tools per server version.

- **Default:** `{}`
- **Scope:** global only
- **Since:** 0.24.0

Without a choice, PlumeSQL takes the installation closest to the server's version that is still new enough for it. It prefers this computer's own installations, and a Docker server's own image, over other Docker images. A connection's or group's own choice comes first, set under Client tools in their editors. A choice too old for the server, or no longer installed, falls back to the default. Stored as a server version mapped to an installation key, as the System page lists them: `{"17": "docker:postgres:17-alpine"}`.

### Terminal shell {#terminal-shell}

`terminal.shell`

The shell the terminal runs, as the path to its program. Empty uses the `SHELL` environment variable, or the platform's default when that is not set.

- **Default:** empty
- **Scope:** global only
- **Since:** 0.19.0

The defaults: zsh on macOS, bash on Linux, and on Windows PowerShell (`pwsh` when installed, else Windows PowerShell, then `cmd.exe`).

### Terminal keybinding {#terminal-keybinding}

`terminal.keybinding`

Keyboard shortcut that opens and closes the terminal panel.

- **Default:** `Ctrl+``
- **Scope:** global or workspace
- **Since:** 0.19.0

### Ask before stopping a running program {#terminal-confirmstop}

`terminal.confirmStop`

Whether PlumeSQL asks before it stops a program still running in a terminal (`psql`, `pg_dump`, `sleep`): when you close or restart the terminal, close a command extension's tab, or quit the desktop app.

- **Default:** `running`
- **Values:**
  - `running`: Asks first whenever a program is still running.
  - `never`: Stops it without asking.
- **Scope:** global or workspace
- **Since:** 0.24.0

A tab's Stop button always asks. While a program runs, the terminal's title names it.

### Ask before stopping an AI tool {#terminal-confirmstopaitool}

`terminal.confirmStopAiTool`

Whether PlumeSQL asks before it stops the AI tool running in its view: when you stop it, switch to another, or quit the desktop app. Claude Code, Codex, Gemini CLI and Copilot CLI tell when they are working, and are stopped without a question while they wait for your next prompt.

- **Default:** `running`
- **Values:**
  - `running`: Asks while the tool is working, and when PlumeSQL cannot tell.
  - `working`: Asks only when the tool says it is working.
  - `never`: Stops it without asking.
- **Scope:** global or workspace
- **Since:** 0.37.0

With "Ask before stopping a running program" set to `never`, this does not ask either.

### Commands of PlumeSQL in the terminal {#terminal-shellintegration}

`terminal.shellIntegration`

Whether a new terminal's shell can talk to this PlumeSQL: `pl NAME` (or `plumesql run NAME`) runs the extension NAME, `plumesql open FILE` opens a file here, and in zsh and bash an extension's name typed alone runs it when no program has that name. PlumeSQL starts zsh and bash with a startup file of its own that reads yours first.

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global or workspace
- **Since:** 0.34.0

Applies to terminals opened after the change. `plumesql extensions` lists the names; `pl NAME --wait` waits for a command extension to end and exits with its code.

### Say that pl is there {#terminal-shellintegrationhint}

`terminal.shellIntegrationHint`

Whether a new terminal says, in one faint line before its first prompt, that `pl help` lists the extensions you can run from it and `pl` with Tab completes their names.

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global or workspace
- **Since:** 0.34.0

Only while Commands of PlumeSQL in the terminal is on, in zsh and bash.

### Copy what you select in the terminal {#terminal-copyonselection}

`terminal.copyOnSelection`

Whether text selected with the mouse in a terminal is copied as soon as you let go of the button, with no key pressed.

- **Default:** `off`
- **Values:** `on`, `off`
- **Scope:** global or workspace
- **Since:** 0.37.0

Where a program uses the mouse itself (tmux, vim, an AI tool), hold Option on macOS, or Shift on Windows and Linux, to select.

### Programs in the terminal can copy {#terminal-programcopy}

`terminal.programCopy`

Whether a program running in a terminal can put text on the clipboard (the `OSC 52` sequence, which vim, tmux and AI tools use, over SSH too). It can never read the clipboard.

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global only
- **Since:** 0.37.0

Only in a terminal you have typed or clicked in, and each copy is noted in the Console.

### Prompt box under the AI tool {#terminal-promptbox}

`terminal.promptBox`

Whether a text field stands under a running AI tool to write its prompt in, where text is selected, replaced, undone and pasted as in any field. `Enter` sends it, `Shift+Enter` starts a new line.

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global or workspace
- **Since:** 0.37.0

The tool's own prompt works as before. The terminal's menu and the command palette show and hide the box.

### Close a terminal when you exit {#terminal-closeonexit}

`terminal.closeOnExit`

Whether a terminal closes when the program you were working in ends cleanly: `exit` in a shell, `\q` in psql, in the Panel, a sidebar, an editor tab or a command extension's tab. A program that fails, or ends on its own while you never typed into it (a dump, a restore), keeps its terminal to show how it ended.

- **Default:** `on`
- **Values:** `on`, `off`
- **Scope:** global or workspace
- **Since:** 0.34.0
