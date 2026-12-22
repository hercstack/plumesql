# PlumeSQL 0.37.0

## Highlights

- **What an AI tool may do, set per connection group and per
  connection.** A group or a connection can let an AI tool read result
  rows, run scripts or read the database, or hide itself from AI tools
  altogether, and an AI tool can set this for you when you ask it. The
  **AI** page shows what each connection allows.
- **A script an AI tool writes for you is no longer lost when you close
  it.** Its tab shows it is not saved, and closing it asks first.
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

- **What an AI tool may do, set per connection group and per
  connection.** An AI tool such as Claude Code or Cursor, connected to
  PlumeSQL's MCP server, is allowed what the **AI** page's switches say.
  Three of them can now be set apart for a connection group or a single
  connection: **Result rows** (the tool reads the first rows of a result
  in the window), **Run** (it runs the active script and PlumeSQL's
  commands, as your own **Run** does) and **Run read-only statements**
  (it reads the database with one statement of its own that only reads).
  They are in a new **AI** section of the connection's and the group's
  editor, and for a connection on the **Properties** tab too. A
  connection's own choice wins over its group's, and its group's over the
  **AI** page. Result rows and Run still need **Window** on, on the
  **AI** page, which stays one switch for the whole window. Below its
  switches, the **AI** page now has a table, **What each connection
  allows**: every connection with what an AI tool may do there right
  now, and where it comes from (its own choice or its group's). Change a
  switch on the page and the table shows at once which connections it
  reaches. A switch that cannot apply to a connection is greyed in its
  editor and says why: on a connection hidden from AI tools, and Run and
  Run read-only statements on the Production group.

  ![The AI page's switches, Result rows on, Run and Run read-only statements off, and below them the table What each connection allows: archive, hidden from AI tools by itself; sandbox in the group Local, Result rows on, Run off, Run read-only statements on by its own choice; billing in the group Production, hidden from AI tools by the group; orders in the group Staging, Result rows on, Run on by the group Staging, Run read-only statements off](media/ai-each-connection.webp)

  ![The AI section of the editor of the connection orders: Visibility, with Hide from AI tools unticked, and What an AI tool may do, with Result rows ticked, inherited from the AI page, Run ticked, inherited from the group Staging, and Run read-only statements unticked, inherited from the AI page](media/ai-connection-section.webp)
- **A whole connection group can be hidden from AI tools.** **Hide from
  AI tools** was a connection's own, under **Properties** in its editor;
  it is in the editor's new **AI** section now, and a group has it as
  well, in the same place of the group's editor. A hidden group's
  connections, and those of the groups inside it, are neither listed nor
  described to an AI tool, and a connection in it cannot show itself
  again. The **Production connections** switch of the **AI** page is
  gone: the Production group that PlumeSQL creates is hidden from AI
  tools this way instead. On the first start of 0.37.0, if that switch
  was on **Hide**, as it was unless you changed it, the Production group
  gets **Hide from AI tools**, and the Console says so, with a button
  that opens the group. If you had chosen **Show**, the group stays
  shown. Whether the Production group is hidden or not, an AI tool still
  runs nothing on its connections.
- **An AI tool can set these for you.** Asked to, an AI tool can turn
  Result rows, Run or Run read-only statements on or off for a
  connection or a group, and hide one from AI tools. Each change is an
  entry in the Console with an **Undo** button. Hiding goes one way: once
  a connection or a group is hidden, an AI tool can no longer reach it,
  so only you can show it again, in its editor or with that entry's
  **Undo**. An AI tool cannot turn on Run or Run read-only statements for
  the Production group.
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

- **A script an AI tool writes for you is no longer lost when you close
  it.** When an AI tool such as Claude Code, connected to PlumeSQL's MCP
  server, wrote a new script into the window, its tab did not show that
  the script was not saved anywhere, and closing the tab discarded it
  without a question. Now such a script is marked as not saved on its
  tab, and closing it asks whether to save it, as it does for a script
  the Objects tree's **Script** menu writes. **Save** asks where to put
  the file. The AI tool cannot close it either: that stays your choice.

  ![A script an AI tool wrote, open-orders, its tab marked as not saved, and the question on closing it: Save open-orders? This temporary script is not saved anywhere, so closing it discards it. Save asks where to put it. With Cancel, Don't Save and Save](media/ai-script-close.webp)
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
