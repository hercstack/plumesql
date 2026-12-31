# PlumeSQL 0.38.0

## Highlights

- **One Undo for scripts, diagrams, settings and files.** The title bar
  has two new buttons, Undo and Redo. Undo takes back your latest change:
  text you typed, a move on a diagram, a cell you edited but did not save,
  a setting, the theme, a panel you moved, or a file you renamed or
  deleted. If the change was made in another tab, PlumeSQL shows you that
  tab first.
  - Hold the mouse over the button to see what it will take back, such as
    "Undo: Edits in orders.sql".
  - The small arrow beside the buttons lists your recent changes. Pick one
    to take back only that one; the others stay. An older edit of a file
    can go only after the newer edits of that file.
  - Ctrl+Z (⌘Z on a Mac) in a script still undoes only that script.
  - These buttons never undo what has run on your database. A row you
    saved from a grid still has its own Undo in the Console.
  - How a connection connects (its server, user and password) and the
    extensions you install are not part of it.
  - After a restart you can still undo changes to settings and to the
    window, and a renamed file. Typing, diagrams, cells and table changes
    you did not save, and deleted files cannot be undone then.
  - If you let an AI tool, such as Claude Code, use PlumeSQL's window, you
    can ask it to take back its last change. It can do that only while you
    changed nothing after it, and it never undoes your own changes. Moving
    a connection to another group is a change that only you can undo.

  ![The title bar's Undo and Redo, with the list of recent changes open: edits in two scripts, a renamed file and a change to a diagram](media/one-undo.webp)

- **Start and stop your Docker database from its connection.** Many people
  run PostgreSQL on their own computer in Docker, a program that keeps each
  server in a box of its own, called a container. PlumeSQL now sees when a
  connection's server runs in such a container on your computer, and marks
  the connection with a small container icon, grey while the container is
  stopped.
  - Right-click the connection and open Container, the first item: Start,
    Stop, Restart, Show Logs, Open Shell, and copy the container's ID or
    name. The logs and the shell open in PlumeSQL's terminal.
  - Open the connection with the arrow beside it to see the container's
    name, state, image and ID, with buttons for the same actions.
  - After a start, PlumeSQL waits up to half a minute for the server, and
    the connection becomes available by itself.
  - Stop and Restart ask first when a tab is connected to that server.
  - When a connection fails because its container is stopped, the message
    in the Console has a Start Container button.

  ![A connection named shop, opened to show its container shop-db, running, with its buttons. Beside it, the connection's menu with Container open: Stop, Restart, Show Logs, Open Shell, Copy Container ID and Copy Container Name](media/connection-container.webp)

- **PlumeSQL's documentation inside PlumeSQL.** The Documentation tab,
  where PostgreSQL's manual already is, now has PlumeSQL's own too: the
  guide, every annotation and every setting, the same pages as on
  plumesql.com. You can search them, pin a page and mark text in them.
  - PlumeSQL downloads a page the first time you need it and keeps it, so
    you can read it again without the internet. The list of all pages and
    the search come when you download the whole documentation: press
    Download It under PlumeSQL in the Documentation tab. The first time a
    page is downloaded, the Console offers the whole too.
  - The whole documentation is about 1 MB. A picture is not in it: it is
    downloaded when you first open a page that shows it.
  - An annotation is a comment that tells PlumeSQL what to do, such as
    `-- @button Refund`. Hold the mouse over one in the editor and you
    read what its page says: how to write it, where the line goes and what
    it does. The links open the pages.
  - An AI tool connected to PlumeSQL can read this documentation too, so
    you can ask it how something in PlumeSQL is done. It can also open the
    page for you, if you let it use PlumeSQL's window.
  - Annotations Reference now opens this documentation. The separate
    page with that name is gone, and so is its Copy as AI prompt button.

  ![The mouse over an annotation in a script: a card with what it does, where the line goes and how to write it. On the left, PlumeSQL's pages in the Documentation tab](media/documentation.webp)

- **From a customer to their orders.** Right-click a row of a result and
  choose Rows That Reference This One. PlumeSQL lists the tables that
  point at that row through a foreign key (the link between two tables,
  such as an order that names its customer), and opens the matching rows
  in a new tab. When the row's key is not in the result, the menu says
  which column is missing.

  ![A right-click on a customer's row: Rows That Reference This One lists orders, review and support_ticket. Below, the tab it opens, with that customer's eight orders](media/rows-that-reference.webp)

- **From the website into the app.** The page of each extension on
  plumesql.com now has an Open in PlumeSQL button. It opens that
  extension in the desktop app, where you decide whether to install it.
  On Windows this needs PlumeSQL installed with the .exe installer.
- **Large folders open at once.** On macOS, opening a folder with
  hundreds of files in the desktop app could take several seconds, and
  longer the more folders were already open. In our test a folder of 200
  files took almost 5 seconds; now it takes a tenth of a second. The list
  of files and the list of database objects also need much less memory
  when a lot is open.
- **Faster from script to script.** Changing tabs between two large
  scripts takes less than half the time it did.
- **Lighter diagrams.** A diagram of 300 tables needs about half the
  memory and opens sooner. When you drag a table and let go, the window no
  longer stops for half a second.
- **A quicker refresh of your files.** With many folders open, PlumeSQL
  reads again only the folders that changed.
- **TypeScript files in color.** Files that end in `.ts`, `.mts` or `.cts`
  used to open as plain text. Now they open in color, as JavaScript files
  already did. PlumeSQL only colors them: it does not check the code for
  errors. If you installed a language for these files from Open VSX (a
  public registry of extensions for editors like VS Code), PlumeSQL uses
  that one instead.

## Changed

- In the desktop app, the Zoom Out and Zoom In buttons are no longer in the
  title bar by default. The shortcuts and the app menu still zoom. To have
  the buttons back, right-click the title bar. While the window is zoomed,
  the title bar shows the percentage; click it to return to 100%.

## Fixed

- Undoing a delete in the file list brought back only text files. Now a
  deleted folder comes back whole, with its pictures, hidden folders and
  large files. PlumeSQL keeps what you delete until you close PlumeSQL, so
  the disk space is free only then, or when you empty Deleted files on the
  System page.

- Double-clicking a file you had not opened before could open the file
  above it instead, because the list moved between the two clicks.
- A diagram you closed as your last open tab stayed in memory until you
  opened another tab.
- When you selected a line on a diagram, its label could cover the
  points you drag to shape the line.
- In the desktop app on macOS, zooming the window spoiled the names on the
  tabs along the window's sides: the space under a name changed, and a
  name of two words, such as Claude Code, could break into two lines.
