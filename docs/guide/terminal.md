---
outline: [2, 3]
title: "Terminal"
description: "The terminal inside PlumeSQL: tabs, split terminals, copy and paste, opening files from output, and running extensions such as psql and backup with pl."
---

# Terminal

PlumeSQL has a terminal in the window. It starts in the folder you have open. Extensions such as psql and backup run in it too, on the connection you choose.

## Open it

Press `` Ctrl+` `` on every system, or use the **Terminal** button in the title bar.

The first terminal opens your own shell, the one in the variable `SHELL`. If that is not set, it is `zsh` on macOS and `bash` on Linux. On Windows it is PowerShell (Windows 10 version 1809 or newer). For another one, set [`terminal.shell`](../reference/settings/terminal#terminal-shell).

**+** opens one more. To go to another folder, right-click it in the **Explorer** and choose **Open in Integrated Terminal**. The terminal you see changes to that folder.

## Split a terminal

Show up to three terminals beside each other in one tab:

| Do | macOS | Windows and Linux |
|---|---|---|
| **Split Terminal** | `Cmd+\` | `Ctrl+Shift+5` |
| Go to the previous or next one | `Alt+Cmd+Left`, `Alt+Cmd+Right` | `Alt+Left`, `Alt+Right` |

![Two terminals side by side in one tab, and a third in a tab of its own](/media/app-terminal-split.webp)

The split button beside **+** and the right-click menu do the same. **Unsplit Terminal** gives one its own tab again.

## Move it

The terminal starts in the bottom panel. Right-click its tab to move it to a sidebar, or choose **Move to Editor Area** to put it among your scripts, where it has more room. See [Layout](./layout).

## Copy and paste

| | Copy | Paste |
|---|---|---|
| macOS | `Cmd+C` | `Cmd+V` |
| Windows | `Ctrl+C` when text is selected | `Ctrl+V` |
| Linux | `Ctrl+Shift+C` | `Ctrl+Shift+V` |

In a program that uses the mouse, such as `vim` or `tmux`, hold `Option` (macOS) or `Shift` (others) while you select.

To copy as soon as you select, turn on [`terminal.copyOnSelection`](../reference/settings/terminal#terminal-copyonselection).

## Open files from the output

Hold `Cmd` / `Ctrl` and click the path of a file in the output. It opens in PlumeSQL, at the line if the output names one:

```text
ERROR in migrations/004_rates.sql:12
```

Or type it yourself:

```bash
pl open migrations/004_rates.sql
```

In `zsh` and `bash` the name of the file alone is enough.

## Run extensions from the terminal

`pl` is a short command that exists only in PlumeSQL's terminal. It runs an extension that you have installed:

```bash
pl help                          # the names you can use
pl psql                          # psql, on the connection of the tab in front
pl psql --csv -c "select * from store"
pl backup
```

In `zsh` and `bash` you can leave out `pl` when no other program has that name.

You do not give a host, a user or a password. They come from the connection. Options that would choose another connection are refused.

`Tab` completes the names, and the options of psql, `pg_dump` and `pg_restore` with a short explanation:

![Tab after pl psql: every option of psql with what it does](/media/editor-pl-psql-options.webp)

In `zsh`, completion needs this in your `~/.zshrc`, which most setups already have:

```bash
autoload -Uz compinit && compinit
```

There is no `pl` on Windows. Use `plumesql run psql` there, with `plumesql` on your `PATH`. All of it is in [Command Line](./command-line#in-the-terminal-of-plumesql).

::: info When a script runs pl
If a program gives the command and not you at the prompt, PlumeSQL asks before it runs SQL, writes a file or restores a backup. On Windows it cannot tell the difference, so it always asks.
:::

## Close and keep

- A terminal stays when you reload the window, with its output.
- `exit` closes the tab. If a program fails, the tab stays so that you can read why.
- Closing a tab with a running program asks first.
- An extension that has finished leaves its tab for the next run. **Pin Tab** keeps the output.

## AI tools

A tool such as Claude Code can have a place of its own beside your scripts. See [AI Tools](./ai-tools).

## Settings

| Setting | Default | What it does |
|---|---|---|
| [`terminal.shell`](../reference/settings/terminal#terminal-shell) | empty | The program to start. Empty is the usual one of the system |
| [`terminal.copyOnSelection`](../reference/settings/terminal#terminal-copyonselection) | `off` | Copies what you select |
| [`terminal.confirmStop`](../reference/settings/terminal#terminal-confirmstop) | `running` | Asks before it stops a running program |
| [`terminal.shellIntegration`](../reference/settings/terminal#terminal-shellintegration) | `on` | Adds `pl` and completion to the shell |
| [`terminal.closeOnExit`](../reference/settings/terminal#terminal-closeonexit) | `on` | Closes the tab after `exit` |

All of them are in [Settings: Terminal](../reference/settings/terminal).

## Related

- [psql](./psql) - psql commands in the editor and in the terminal
- [Command Line](./command-line) - `plumesql` and `pl` in full
- [Writing Command Extensions](./writing-command-extensions) - your own commands
- [AI Tools](./ai-tools) - an AI tool in the window
