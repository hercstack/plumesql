---
title: "Settings: Console"
description: "Every Console setting of PlumeSQL, with its key, default and values."
outline: [2, 3]
---

# Console

7 settings, under **Settings > Console** in the app. How settings work is in [Settings and keyboard](/guide/settings-and-keyboard).

### Notification duration {#log-flash}

`log.flash`

How long, in seconds, a new Console entry shows as a notification in the corner while the Console panel is closed. With `off`, no notification appears and the Console button pulses instead.

- **Default:** `3`
- **Values:** `off`, `2`, `3`, `5`, `10`
- **Scope:** global or workspace
- **Since:** 0.21.0

Up to three show at once, newest on top. Each closes when its time is up, on its X or on one of its buttons, never because you type or click elsewhere. Clicking one opens the Console. Which entries get a notification is set by New information, New decision and New error.

### New information {#log-oninfo}

`log.onInfo`

What a new information entry in the Console does while the Console panel is closed.

- **Default:** `notification`
- **Values:**
  - `notification`: Shows it in the corner for the notification duration. When that duration is `off`, the Console button pulses instead.
  - `pulse`: Pulses the Console button once.
  - `quiet`: Only puts a dot on the Console button.
- **Scope:** global or workspace
- **Since:** 0.22.0

### New decision {#log-onask}

`log.onAsk`

What a new Console entry that waits for your decision does while the Console panel is closed: after a rename ran, the scripts that still use the old name, with Update usages; after a connection's settings changed, the tabs still on the previous ones, with Reconnect.

- **Default:** `open`
- **Values:**
  - `open`: Opens the Console panel on it.
  - `notification`: Shows it in the corner, with its buttons, and leaves the panel closed. When the notification duration is `off`, the Console button pulses instead.
  - `pulse`: Pulses the Console button once.
- **Scope:** global or workspace
- **Since:** 0.29.0

### New error {#log-onerror}

`log.onError`

What a new error does while the Console panel is closed.

- **Default:** `open`
- **Values:**
  - `open`: Opens the Console panel on it.
  - `notification`: Shows it in the corner, with its fix buttons, and leaves the panel closed. When the notification duration is `off`, the Console button pulses instead.
  - `pulse`: Pulses the Console button once.
- **Scope:** global or workspace
- **Since:** 0.22.0

In every case, the Console button counts the errors you have not looked at yet.

### Notification corner {#log-flashposition}

`log.flashPosition`

Which corner above the status bar notifications appear in: `right`, away from the sidebar, or `left`.

- **Default:** `right`
- **Values:** `right`, `left`
- **Scope:** global or workspace
- **Since:** 0.21.0

### Table rows shown at first {#log-tablerows}

`log.tableRows`

How many rows a table in the Console shows at first. Show more adds fifty at a time, and Show all shows the rest.

- **Default:** `50`
- **Scope:** global or workspace
- **Since:** 0.21.0

Applies to console results, `console.table` and grid rule tables. The Console keeps at most 1,000 rows of a result and says how many more there were.

### Log file size cap {#log-rotatesize}

`log.rotateSize`

How large a workspace's log file may grow before PlumeSQL starts a new one. The previous file is kept and the one before it is deleted, so the log never takes more than twice this much disk space.

- **Default:** `512 KB`
- **Values:** `256 KB`, `512 KB`, `1 MB`, `2 MB`, `5 MB`
- **Scope:** global or workspace
- **Since:** 0.21.0

Each rotation is noted in the Console.
