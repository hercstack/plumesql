# PlumeSQL 0.38.0

## Highlights

- **A SQL script can be a small application.** Write one line at the top of
  a script, `-- @face result`, and a click on the file no longer shows SQL.
  It shows a small form: a field for each value the script asks for, a Run
  button, and the result below. You can give it to somebody who does not
  write SQL. Result and SQL, at the start of the toolbar, switch between the
  form and the text.
  - The rest is written as comments too, so it is still one `.sql` file. A
    field can be a text, a list of choices, or a value picked from a table.
  - A button can stand on every row, as before, and now also above the
    result, such as New customer.
  - `-- @noedit` takes away editing in the table itself, so that your
    buttons are the only way to change a row there. Somebody who opens the
    SQL can still remove that line: it makes the form simpler, it does not
    protect the data.
  - `-- @link` opens another script with its fields filled in, such as the
    rentals of the customer you clicked.
  - `-- @toolbar` adds a button that opens the script to the extensions
    toolbar. For a script in your workspace's folder, PlumeSQL asks you
    first, in the Console.
  - When a script needs an extension you do not have, for a chart or a map,
    Run first asks to install it, then runs the script.
  - With `-- @remember` the fields open with the values you gave them the
    last time the script ran. They are kept on your computer, not in the
    script. Reset puts the script's own values back.
  - With `-- @face run` the script also runs as it opens. PlumeSQL asks you
    the first time, and Show SQL lets you read the script before you
    answer. It asks again when the text changes.
    A script with a statement that may change something waits for you to
    press Run, and so does every script on a connection in the Production
    group.

  ![A script opened as a form: a name to search for, a status to choose and Run. Below, the customers, with New customer above them and Rentals and Deactivate on each row](media/script-application.webp)

- **A script can be a dashboard.** When a script has several queries, each
  can now draw its own chart, one under another on the same page. Before,
  only the first query's chart was drawn. The charts are extensions from the
  Marketplace, such as [KPI cards](https://github.com/hercstack/plumesql/tree/main/extensions/Dashboards/kpi-cards),
  [Echarts](https://github.com/hercstack/plumesql/tree/main/extensions/Charts/echarts) and [World map](https://github.com/hercstack/plumesql/tree/main/extensions/Charts/world-map). A button in
  a result's header switches between the chart, the rows and both.

  ![A dashboard made by one script: cards with the totals, a chart of the takings by week, and a world map beside the rows for each country](media/script-application-dashboard.webp)

- **See why a row was found.** A search can mark, in the result, the text you
  typed, as Find does in the editor. One line above the query is enough:
  `-- @format name = fmt.mark(value, ctx.params.words)`, where `words` is the
  name of the search field. Or install the extension Search matches, which
  marks it in every text column. A copy of the cells has no marks.
- **28 examples to copy.** PlumeSQL's documentation has two new pages,
  Example applications and Examples with charts and formats. Each example is
  a whole script: search and edit, a form for new records, a report for a
  period, a list of things to do, a pivot table, a map, a forecast and more.
  Most need Pagila, a free sample database, which PlumeSQL can get for you
  (System, Get a server). Copy one and change the table and column names.
  - **Add Example Applications…** in the Command Palette puts all of them in
    Global Files as scripts, ready to open. It tells you first which
    connection they will use, and it never replaces a file you have there.
  - In the documentation, every block of SQL has a button that opens it in a
    new script, without running it.
- **Ask an AI tool for an application.** An AI tool connected to PlumeSQL,
  such as Claude Code, now gets a short description of how such a script is
  written, and the list of the examples, so it can start from the one closest
  to what you asked for. If you let it use PlumeSQL's
  window, it writes the script into a new tab, PlumeSQL tells it about
  mistakes in those comments, and you read the script before you run it.

- **Your AI tool knows what you are looking at.** When you run an AI tool
  inside PlumeSQL, such as Claude Code, you can now write "why is this
  slow?" without saying which script you mean. Each message you send also
  tells the tool which tab you have open, its connection, the statement at
  the cursor, and its error if it has one.
  - Under the box where you write, you see what the tool is told. Press the
    name to read the exact text, press × to leave it out of one message, or
    press the eye to turn it off.
  - It works while the MCP server (what lets an AI tool ask PlumeSQL about
    your database) and Window (what lets it see PlumeSQL's window) are on.
    You find both on the AI page.
  - Claude Code gets it with every message, and the text you selected too,
    up to 2,000 characters. For other tools it is a line at the end of a
    message you send from that box, with the numbers of the selected lines.
  - The rows of a result are not in it. For a connection hidden from AI
    tools, the tool learns only that the tab is on such a connection, and
    the name of the script.

  ![A script with the cursor in its first statement. Beside it, Claude Code with the question "Why is this slow?", and above the question the text that goes with it: the open tab, the statement's lines and the cursor's line](media/ai-screen.png)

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
    you did not save, and deleted files cannot be undone then. For a
    deleted file, see Deleted Files… below.
  - If you let an AI tool, such as Claude Code, use PlumeSQL's window, you
    can ask it to take back its last change. It can do that only while you
    changed nothing after it, and it never undoes your own changes. Moving
    a connection to another group is a change that only you can undo.

  ![The title bar's Undo and Redo, with the list of recent changes open: edits in two scripts, a renamed file and a change to a diagram](media/one-undo.webp)

- **Earlier versions of your files.** PlumeSQL now keeps the older text of
  a file when you save over it, with or without Git. In the Explorer, click
  the arrow beside a file and then History: you see its versions, and a
  click on one shows what it changed.
  - Right-click a version and choose Restore Contents to put its text back
    into the editor. The file changes only when you save, and Undo takes it
    back. You can also compare a version with the file as it is now, or
    give it a name.
  - When another program changes a file you have open, such as Git or an AI
    tool working in the terminal, PlumeSQL keeps the text from before that
    change too. A save that holds text an AI tool wrote into PlumeSQL's
    editor says so.
  - Deleted Files…, in the Explorer's menu and in the Command Palette, lists
    the deleted files PlumeSQL has a version of. Restore File writes the
    file back, after a restart too.
  - At first PlumeSQL keeps up to 50 versions of a file for 90 days, of text
    files up to 256 KB. You can change that, or turn it off, in Settings,
    Files, History. A version you named stays until you delete it.
  - The versions are on your computer, outside your project's folder. Files
    that usually hold passwords, such as `.env`, have no versions. A
    password you wrote into another file is in its versions too, unless you
    add that file to Files without a history.

  ![A script opened in the Explorer with its four versions under History. One of them, named "sent to Ana", is chosen, and the editor shows the two lines it changed](media/file-history.png)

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
- **Six more sample databases.** A sample database is one with data already
  in it, to try things on. The System page, under Servers, Get a server,
  now offers ten of them: press Get, and PlumeSQL puts the database in a
  PostgreSQL server in Docker on your computer. New are Streaming (a video
  service), Stays (short-term rentals), EV charging (chargers for electric
  cars), Ticketing (tickets for events), Micromobility (shared bikes and
  e-scooters) and Aerly (trips and flights). They come from the open source
  project pg_fil, whose author made them with AI.
  - Each one says which PostgreSQL extensions it uses. When it needs
    PostGIS (for maps) or pgvector (for searching by similarity), PlumeSQL
    installs that in the samples server too.
  - That can bring a newer release of PostgreSQL 18. The samples server is
    then restarted, which closes the connections open to it. PlumeSQL says
    so before you start.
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

- When a script returns several results and its first query asks for a chart
  with `open`, `only` or `beside`, that chart now stands on the page with the
  other results. Before, `open` and `only` showed it in a tab of its own. A
  script with one result works as before.

- Five extensions from the Marketplace do more in place. Server settings and
  Server setup have a Reload button above the list, Cron jobs can add and
  remove a job, Installed extensions can update or install one, and Search
  data marks the text it found.

- In the desktop app, the Zoom Out and Zoom In buttons are no longer in the
  title bar by default. The shortcuts and the app menu still zoom. To have
  the buttons back, right-click the title bar. While the window is zoomed,
  the title bar shows the percentage; click it to return to 100%.

## Fixed

- Nine charts and the Pivot table could show the wrong thing when you did
  not say which column holds the numbers. The charts are Pareto, Treemap,
  Sunburst, Sankey, Funnel, World map, Plot ranked, Plot heatmap and Plot
  calendar. For a result with one row for
  each city, for example, they counted rows, so every city got a 1. Now they
  use the number in the result, and when there are several, they ask you to
  pick one. Update these extensions to get this.
- The sample database Airlines could not be installed, because its publisher
  had replaced the files. PlumeSQL saw that they were not the files it
  expected and stopped. It now gets the new ones.
- When a script named an extension you had not installed, the Problems tab
  could also warn about every setting written for it. Now it shows only
  that the extension is missing.
- The extension Search data stopped with an error when the database had a
  materialized view (a stored result of a query) that was never filled.
  Now it skips such a view.
- In the preview of a Markdown file, a link to another file did nothing when
  clicked. Now it opens the file.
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
