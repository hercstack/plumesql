# PlumeSQL 0.37.0

## Highlights

- **Several databases behind one SSH server no longer fail together.**
  The connections that reach their databases through the same SSH
  server now share one SSH connection to it.
- **A report's errors say where they are.** The Console names the
  connection that did not answer and the lines of the statements that
  did not run, and its button opens the script on the first of them.
- **A switch shows its chosen side with a check mark.** On and Off,
  Hide and Show and the other choices that stand side by side no longer
  tell the chosen one by color alone.
- **A shorter app menu.** Welcome, the videos, the release notes,
  Discord and Report a Bug moved into a **Help** submenu.
- **On macOS, PlumeSQL comes back in front after an update.** After
  **Restart to Update** the new version started behind the other open
  windows and looked as if it had not started.

## Changed

- **A switch shows its chosen side with a check mark.** Where a setting
  offers a few choices side by side (On and Off, Hide and Show, the
  choices of the Appearance and AI pages and of the Properties tab), the
  chosen one was told from the others by its color alone, and under some
  themes it was not clear which of two was chosen. Now the chosen one
  has a check mark before its word, and the others are written in
  dimmer text.
- **A shorter app menu, with Help as a submenu.** The menu that opens
  from the cog at the foot of the sidebar had grown to seventeen rows.
  Six of them now stand in a **Help** submenu: **Welcome**, **Videos**,
  **Show Release Notes**, **Release Notes for a Version…**, **Join Us on
  Discord** and **Report a Bug…**. The menu that opens on a right-click
  where nothing has a menu of its own has the same **Help** submenu in
  place of the same six rows. The commands of the command palette are
  unchanged.

## Fixed

- **Several databases behind one SSH server no longer fail together.**
  When several connections reach their databases through the same SSH
  server (an SSH tunnel, set in a connection's SSH section), each one
  opened an SSH connection of its own. A report that runs on several of
  them refreshes them at the same time, and the check that tells whether
  a connection answers reaches several of them at once, so PlumeSQL
  opened that many SSH connections to the same server in the same moment.
  An SSH server that accepts only a few new connections at a time can
  close the rest, and the Console filled with errors such as `ssh:
  handshake failed: read: connection reset by peer` or `ssh: handshake
  failed: EOF`. Now the connections that go through the same SSH server
  with the same user and the same key or password share one SSH
  connection to it, and the check goes through it too. **Test** in the
  connection editor still opens one of its own, so it tests the settings
  as you wrote them.
- **A report's errors in the Console say which connection and which
  statement.** When refreshing a report failed, the Console's entry
  named neither the connection nor the statement, and its **Open the
  file** button opened the report. Now:
  - when a server did not answer, the entry names its connection, for
    example *Refreshing the report of server-check.sql on reporting*, and
    the lines of the statements that did not run;
  - statements that failed with an error are listed by their lines and
    connections;
  - the button opens the script on the first statement that failed, for
    example **Open server-check.sql at Line 5**;
  - the entry is marked as the report's (`report`) instead of `files`.

  ![A report whose connection does not answer: each statement's error in the report, and one Console entry, Refreshing the report of server-check.sql on reporting, marked report, with the server's error, the words The statements on lines 5 and 8 did not run, and a button Open server-check.sql at Line 5](media/report-console-entry.webp)

  The Console's buttons that said **Open the file** or **Open at Line**
  now name the file they open, wherever they stand.
- **On macOS, PlumeSQL comes back in front after Restart to Update.**
  In the desktop app on macOS, after an update was downloaded and you
  chose **Restart to Update**, the window closed and the new version
  started in the background, behind the windows of the other apps that
  were open. It looked as if PlumeSQL had not started; it was running,
  and a click on its icon in the Dock showed its window. Now the new
  version starts in front. The restart is done by the version you
  update from, so the update to 0.37.0 itself still starts in the
  background, and updates after it start in front.
