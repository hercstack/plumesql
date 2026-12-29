# PlumeSQL 0.37.0

[![PlumeSQL 0.37.0: what's new, a tour of the release](media/overview.jpg)](https://youtu.be/sF3TwCsA6hQ)

Nine minutes of what is new: your AI tool inside PlumeSQL, a data model
designed with it from nothing, window functions picked from a list, buttons
on the rows of a result, and one place for your own files.

## Highlights

- **Global Files: one place for your own files.** The Explorer's
  **Scripts** and **Workspace Scripts** are now one place, and it takes
  any file. All your scripts are still there, and the
  update moves none of them on your disk.
- **The SQL editor suggests what comes next.** As you write a command, the
  list holds the words PostgreSQL takes at that spot and the objects that
  belong there: after `drop schema`, your schemas, then `cascade` and
  `restrict`. It follows the version of your server.
- **Window functions without looking up the syntax.** Running totals,
  rankings and moving averages are written from the list, and each choice
  says what it does.
- **Start a query with `from`.** Name the table first, and the list offers
  its columns when you get to `select`. PlumeSQL then puts the query in the
  usual order. This was an experiment you had to turn on; now it is on for
  everyone.
- **Buttons on the rows of a result.** Write a statement under your query,
  put `-- @button Mark paid` above it, and every row of the result gets that
  button. A small working tool out of an ordinary script, with nothing to
  install. **Save as Extension** keeps it as a tool of its own.
- **Your AI tool inside PlumeSQL.** Set up Claude Code, or another AI
  tool that runs in a terminal, and it gets a place of its own beside
  your scripts, connected to PlumeSQL. Buttons above it ask about the
  statement you are on: fix its error, explain it, make it faster. One
  click puts the SQL it answers in place of your statement. This works
  with Claude Code, Codex, Gemini CLI and Copilot CLI.
  Or write what you need as a comment in your script, and the tool
  writes the SQL. A workspace can use a tool or an account of its own, and the tool can
  go on with your conversation when you open PlumeSQL again.
- **Design a database with your AI tool, step by step.** Say what the
  database is for. The tool asks questions with answers to pick, draws the
  model on a diagram, and prepares the tables. Nothing runs until you have
  read the SQL and run it. It can also suggest how to improve a database
  you already have.
- **Write to your AI tool in a normal text field.** Under the tool stands
  a box where you select, correct and paste text as anywhere else.
- **Easier copy and paste in the Terminal**, also in programs that use
  the mouse themselves, such as vim, tmux and some AI tools.
- **Copy for AI.** One click copies a statement, its error and the
  tables it uses, ready to paste into an AI chat or tool.
- **What an AI tool may do, set per connection group and per
  connection.** A group or a connection can let an AI tool read result
  rows, run scripts or read the database, or hide itself from AI tools
  altogether, and an AI tool can set this for you when you ask it. The
  **AI** page shows what each connection allows.
- **A script an AI tool writes for you is no longer lost when you close
  it.** Its tab shows it is not saved, and closing it asks first.
- **What an AI tool does in the window works as when you do it
  yourself.** Among the fixes: an AI tool no longer connects a script to
  a connection of the **Production** group.
- **Several databases behind one SSH server no longer fail together.**
  The connections that reach their databases through the same SSH
  server now share one SSH connection to it.
- **A report's errors say where they are.** The Console names the
  connection that did not answer and the lines of the statements that
  did not run, and its button opens the script on the first of them.
- **When a connection from a file does not answer, the Console takes you
  to it.** A button named after the file, such as **Open .env**, opens it
  at the line where the connection is written.
- **Quicker with long scripts and big folders.** Opening a folder with
  6,000 files in it, spread over 30 folders that were left open, takes
  about half the time in the Explorer, and PlumeSQL has less to do after
  each pause in typing.
- **Disable a connection you do not use.** PlumeSQL stops trying to reach
  it on its own, so the Console no longer fills with its errors.
- **A switch shows its chosen side with a check mark.** On and Off,
  Hide and Show and the other choices that stand side by side no longer
  tell the chosen one by color alone.
- **A shorter app menu.** Welcome, the videos, the release notes,
  Discord and Report a Bug moved into a **Help** submenu.
- **On macOS, PlumeSQL comes back in front after an update.** After
  **Restart to Update** the new version started behind the other open
  windows and looked as if it had not started.

## Global Files: one place for your own files

This is the change you will notice first. The **Explorer** had two places
for scripts besides the folder you have open, **Scripts** and **Workspace
Scripts**, and their names did not say how they differ. Now there is one,
**Global Files**. What you keep there shows in every workspace, which means
in every folder you open in PlumeSQL.

![The Explorer. Under Global Files stand the folder checks, the scripts activity.sql, cleanup.sql and two named report.sql, the document notes.md and the table regions.csv. cleanup.sql and one report.sql have a folder mark in the accent color. Below Global Files is the open folder, shop, with its own files](media/global-files.webp)

- **A file can also show in one workspace only.** A folder mark on its row
  says so. Your old scripts keep the place they had:

  | Before | Now, in Global Files |
  | --- | --- |
  | **Scripts** | without the mark: in every workspace |
  | **Workspace Scripts** | with the mark: only in this workspace |

- **Your files stay where they are.** The update does not move, rename or
  change any of your scripts. PlumeSQL still keeps them outside the folder
  you have open, so they do not land in its Git repository.
- **Any file, not only scripts.** Until now these places took only scripts,
  saved commands, diagrams and reports. Now you can keep any file there, as
  in any other folder: Markdown documents, tables such as `.csv` and
  `.xlsx`, a Database Dictionary (the document PlumeSQL writes about your
  database). You connect a dictionary kept there to its database once in
  each workspace.
  As in the folder you have open, the Explorer may leave some kinds of
  files out of sight, such as `.json`: **Show All** at its top shows them.
- **A new script now shows in every workspace.** Until now, **New Script**
  made one for the open workspace only. To do that now, right-click
  **Global Files** and choose **New Only in This Workspace**.
- **Change where a file shows.** Right-click a file or a folder in
  **Global Files** and choose **In All Workspaces** or **Only in This
  Workspace**. A script's report goes with it. If other scripts in this
  workspace or in **Global Files** include it with an `@include` line,
  PlumeSQL names them first and then writes the new path for you. If the
  other place already has a file of that name, yours gets a new name, such
  as `report-2.sql`, and nothing is overwritten. **Undo** in the
  **Console** puts it all back, until you close PlumeSQL.
- **Scripts of a folder you moved or renamed can be found again.** PlumeSQL
  treats such a folder as a new workspace, so the scripts that showed only
  in the old one seemed to be gone. They were still on your disk.
  Right-click **Global Files** and choose **Show Files of Other
  Workspaces** to see them, then right-click the old workspace and choose
  **Move to This Workspace**. A file whose name is already taken in this
  workspace stays where it was.
- **If you had hidden one of the two old places**, its scripts stay hidden.
  **Global Files** says so, and its **Show** button brings them back.

## The editor suggests what comes next

PostgreSQL's documentation says, for every command, which words may stand
where. The list the SQL editor opens as you type now follows it.

![Two moments of writing a command. After drop schema the list holds if exists and the schemas monitoring, public, reporting, staging and information_schema. After drop schema staging it holds cascade and restrict](media/completion-drop-schema.webp)

- **The right words, in the right order.** After `drop schema` the list used
  to offer tables. Now it offers `if exists` and your schemas, and after the
  schema's name `cascade` and `restrict`. Other commands work the same way:
  `vacuum (` lists its options, and `alter table` what can be changed.
- **The right objects.** `drop role` lists roles, `drop trigger` lists
  triggers with their tables, and `alter table ... drop constraint` lists the
  constraints of that table.
- **It sees what you have already written.** When the query has its `from`
  below the cursor, the list no longer offers another one.
- **It follows your server's version.** PlumeSQL knows the commands of
  PostgreSQL 13 to 19 and uses those of the server the script is connected
  to. `merge`, for example, is offered from PostgreSQL 15 on.
- **New in PostgreSQL 19: `on conflict do select`.** It returns the row that is
  already in the table when an insert meets it. On a PostgreSQL 19 server the
  list offers it whole, with the `returning` it needs.
- **In functions too.** The same help works for the SQL inside a function's
  body.

### Start a query with `from`

SQL asks for the columns before it knows the table, so the list cannot help
you when you write `select` first. Now you can write the table first:

```sql
from sales s
where s.region = 'north'
select s.sold_on, s.amount
```

![A query written from its table: after from sales s and a where, the list after select offers the columns of sales. The semicolon puts the query in the usual order, select first, and the run shows its rows](media/from-first.gif)

When you type the `;`, run the query or explain it, PlumeSQL rewrites it in
the usual order, `select` first. One **Undo** gives your order back. A short
`from sales;` becomes `select * from sales;`.

This has been in PlumeSQL since 0.29.0 as an experiment, off until you turned
it on. It is now on by default. PostgreSQL has no query that starts with
`from`, so the queries you already have stay as they are. If you prefer the
error PostgreSQL gives, turn it off here, or in **Settings ▸ Assistance ▸
Completion**. If you chose On or Off before, your choice stays.

```setting
editor.fromFirst
```

### Window functions

A window function calculates over a group of rows and still keeps every row:
a running total, a ranking, the difference from the row before. They are
useful, but their syntax is long and hard to remember. Now you can write one
mostly by picking from the list.

![A running total written in the editor: after sum(amount) the list offers over with partition by and order by, the columns region and sold_on are filled in, the running total is picked from the list, and the query's result shows the total growing within each region](media/completion-window.gif)

- **Start from the function.** Pick `row_number`, `rank` or `lag`, and its
  `over (...)` is written with it. After `sum(amount)` and a space, the list
  offers the common forms of `over`. Press **Tab** to go from one place to
  fill in to the next.
- **Choose which rows count by what you want.** This is the part most people
  look up. Each choice says what it does: a running total, this row and the 6
  before it, each day together with the 7 days before it, the whole group.
- **No surprise from `last_value`.** On its own it often returns the current
  row's value rather than the last one. Picked from the list, it comes with
  the words that make it look at the whole group.

![The list after order by sold_on. Beside each choice stands what it does: a running total, row by row; moving, this row and the 6 before it; moving, centered on this row; the whole partition; each day and the 7 days before it, by date](media/completion-frames.webp)

**Type what you want to calculate.** You do not have to know the function. In
the list of columns, type the first three letters of what you are after, and
the list offers the whole calculation, written with the columns of your own
table.

![Typing in a query over a sales table: runn offers "running total of amount", prev offers "previous amount" and shar offers "share of amount". Each is picked and writes a whole column, and the result shows all three beside each sale](media/window-intent.gif)

| Type | You get |
| --- | --- |
| `running` | a running total |
| `moving` | an average of this row and the 6 before it |
| `previous`, `next` | the value from the row before or after |
| `change` | the difference from the row before |
| `share` | the percent of the total |
| `top` | the place, 1 for the highest |
| `latest` | a number for each row, 1 for the newest |

PlumeSQL chooses which column divides the rows, which one orders them and
which number is counted. If it chose another column than you meant, press
**Tab** to go to it and type yours. The same goes for `over (...)` after a
function you wrote yourself. In a query with `group by` these are not offered.

**A warning when the numbers would be wrong.** Some window functions run
without an error and still give something else than you meant: `last_value`
that returns the current row's value, `lag` with no order, a running total
that gives two sales of the same day the same number. PlumeSQL marks them in
the editor and says why, and **Quick Fix** (Cmd+. on macOS, Ctrl+. elsewhere)
writes the correction. Two settings switch these checks off: **Flag windows
that stop at the current row** and **Flag windows without a settled order**.

![last_value(amount) underlined in the editor, with the explanation above it: it reads only up to the current row, so it returns the current row's own value](media/window-warning.webp)

**What does this window do?** Hold the mouse over the word `over`, and
PlumeSQL says it in plain words: which rows belong together, in what order
they are taken, and which of them each row counts in.

![The mouse over the word over: rows with the same region belong together, they are taken in the order of sold_on, and each row counts in the rows from 6 rows before to this row](media/window-hover.webp)

**See which rows a number came from.** Run the query and click a value that a
window function calculated. PlumeSQL colors the rows it was calculated from,
and, more faintly, the rest of its group. The status bar says how many there
are, and the **Selection** page of **Properties** says the rest.

![Clicking down the running_amount column: one row is colored, then two, three and four. A click in previous_amount colors only the row before, and one in share colors the whole region. Two sales of the same day: one of them is striped](media/window-rows.gif)

- **Stripes mean "maybe".** When two rows are equal in the order, such as two
  sales of the same day, PostgreSQL may take either one first. PlumeSQL does
  not guess and draws the row it cannot be sure of with stripes.
- **Nothing more is asked of the database.** The colors come from the rows
  already in the result. When those are not enough, for example because the
  query has a `limit`, no rows are colored and PlumeSQL says why.
- **You can switch it off** with the setting **Mark the rows a window function
  read**.

**Harder questions, written for you.** The **Window function refactors**
extension writes such calculations into your query from the lightbulb. Its
version 1.1.0 adds the ones that usually need a clever query. It is free in the
Marketplace; if you have it already, update it there.

![A query of monthly totals: the lightbulb offers total a year before, and the change in percent, and the result shows both beside each month. Then Missing days, on a table of sales, lists the days on which nothing was sold. Last, a window written twice is moved into a WINDOW clause](media/window-more.gif)

Put the caret on a column and open the lightbulb (Cmd+. on macOS, Ctrl+.
elsewhere):

- **The same month last year** beside each month, and the percent it changed.
  A month with no data shows as empty and does not shift the others.
- **Missing days or numbers.** The days on which nothing was sold, or the
  invoice numbers that were skipped. The opposite is there too: how long each
  run without a break lasted.
- **Sessions.** Visits or events that follow each other closely are put
  together, and a pause of more than 30 minutes starts a new session. You can
  set another pause.
- **Duplicates.** One row for each email address, for example, or all the
  other copies of it. These only show the rows; nothing is deleted.
- **The same window written once.** When a query repeats the same
  `over (...)`, it is written once at the end of the query and used by its
  name. The other way around works too.

Running totals and the other calculations of this extension also work now when
the query groups by a name you gave to a column, or by `date_trunc`. Before,
some of them wrote a query that PostgreSQL refused.

**Keep only the top rows of each group.** PostgreSQL does not let `where` use a
window function, so the first try usually ends with an error. The error now has
a **Quick Fix** that rewrites the query so that it works. It also takes
`qualify`, which some other databases have and PostgreSQL does not.

![A query with where place <= 2 has an error under place. The Quick Fix list offers Filter outside, around a subquery; it rewrites the query, and the result shows the two highest sales of each region](media/window-filter.gif)

## Buttons on the rows of a result

You look at a list of orders and want to mark one as paid, or see everything
that customer bought. Until now you copied the id into another query. Now you
write that query once, in the same script, and it becomes a button on every
row.

```sql
select id, customer, status, amount from orders order by id;

-- @button Mark paid
update orders set status = 'paid' where id = $id;

-- @open Customer
select status, count(*) as orders, sum(amount) as total
from orders where customer = $customer group by status;
```

![The script above and its result. A click on Mark paid in Ana's first row changes its status from new to paid. A click on Customer shows Ana's orders by status in the place of the list, and Back returns to the list](media/script-buttons.gif)

Run the script as always. **Run** takes the first query and leaves the two
statements below it for their buttons. `$id` and `$customer` stand for the
values of the row you click in.

- **`@button` does something**, then reads the result again, so you see the
  change. If the query above changes data itself, PlumeSQL does not repeat it.
- **`@open` shows something.** Its answer takes the place of the result, and
  **Back** returns you. Such a button has a small arrow, so you know that it
  only opens. An answer can have buttons of its own.
- **It asks first when you want it to.** With
  `-- @confirm Delete order $id?` above a button, PlumeSQL asks before it runs.
  A button can also ask for a value, for example with
  `-- @var note "Note"`, which you then use as `{note}`.
- **You choose where it stands and what shows.** `-- @on status` makes the
  values of that column the button, `-- @at end` puts it at the end of the row, and `-- @hide id` keeps a
  column out of the table while the buttons can still use it.
- **It works as if you ran the statement yourself**: on the same connection, in
  the same open transaction, and with the same protection against changes. After
  a `begin;` you can still roll back what the buttons did.
- **When PostgreSQL refuses it**, its error is in **Messages**, with the name of
  the button and a link to its SQL. The rows stay on the screen.

**Keep it as a tool.** When such a script is something you want at hand,
right-click it in the Explorer, or right-click its tab, and choose **Save as
Extension…**. PlumeSQL copies it into **My Extensions** and opens the copy. The
lightning bolt above it (**Run Extension**) opens the rows and their buttons in a
tab of their own, without the SQL. Your script stays as it was, and saving runs
nothing.

An extension is one query and its buttons, on its own connection to the
database. So a script that opens a transaction, makes a temporary table, changes
a session setting, has a second query or includes another file is not saved as
one. The **Console** then lists what stands in the way, with the line numbers.

The lines with `@` worked before only in extensions, which work as they did. In
other programs they are ordinary comments, but the statements under them are not
skipped there: psql, for example, would try to run them.

## Added

- **Find a script by its tag in the Explorer.** A tag is a line such as
  `-- @owner: sales` in the comment right above a statement. Type `@owner` or
  `@owner: sales` in the Explorer's find, and only the scripts with such a
  statement stay, each with that statement under it. The tags your scripts use
  stand under the field, ready to click. The Explorer's find used to look only
  at the names of files and folders.

- **Your AI tool inside PlumeSQL.** If you use an AI tool that runs in a
  terminal, such as Claude Code, Codex, Gemini CLI or Copilot CLI, set it
  up on the **AI** page, under **AI tool**. Give the command you start it
  with, options and aliases included, and PlumeSQL checks that it starts.
  (On Windows, give the program itself; an alias does not work there.) It
  then has its own place in the sidebar at the right, with its name on it.
  Press **Start** and it runs there, connected to PlumeSQL. The first
  time, PlumeSQL asks before it turns on what the tool needs. It does not
  change the tool's own configuration; Gemini CLI connects only after you
  run, once, a command that PlumeSQL shows you. You can move it to the
  left sidebar, the bottom panel or the editor.
- **Your first AI tool takes one press.** The **AI** page, under **AI
  tool**, looks for Claude Code, Codex, Gemini CLI and Copilot CLI on your
  computer and lists the ones it finds. **Set Up and Start** checks that
  the tool starts, sets it up for all your workspaces and starts it. The
  first time, PlumeSQL asks before it turns on what the tool needs. Gemini
  CLI has **Set Up…** instead, because you add PlumeSQL to its
  configuration once yourself. If none is found, the page has a button to
  the installation instructions of each, and **Look Again**. To give a
  command of your own, or to use another tool, choose it under **Set up
  with options**.

  ![The AI page of PlumeSQL with no AI tool set up yet. It lists Claude Code, Codex, Gemini CLI and Copilot CLI as found on this computer, the first with the button Set Up and Start](media/ai-first.webp)
- **The command of your AI tool is completed as you type it.** While you
  set the tool up, PlumeSQL offers the commands and shell aliases on your
  computer that start it, then its options, each with what it does. They
  come from the tool's own help (`claude --help`, for example), so they
  match the version you have. For a tool PlumeSQL does not know, it reads
  the help only when you choose to in the list.

  ![The form Set up Claude Code. The Command field holds claude-work --con, and the list under it offers -c, --continue, with the words Continue the most recent conversation in the current directory, and four more options, each with a line about what it does](media/ai-tool-complete.webp)
- **You see how PlumeSQL connects your AI tool.** PlumeSQL connects the
  tool to its MCP server, the part of PlumeSQL that answers an AI tool's
  questions about your databases. The form where you set the tool up now
  says how: what PlumeSQL adds after your command, or that nothing is
  added automatically and what to do instead. What it adds holds for the
  tool PlumeSQL starts, not for the same tool in your own terminal.

  ![The form Set up Claude Code. Its row MCP server says Added automatically, shows the text added after the command, --mcp-config {config}, explains that {config} is a small file with no password or token in it, and that Claude Code's own configuration is not changed. The row Conversation says that PlumeSQL also adds --settings, to learn the ID of the open conversation](media/ai-tool-form.webp)
- **When your AI tool does not start, PlumeSQL says what to change.** For
  common causes it explains the problem in a sentence, for example that
  the tool does not know an option and which one you probably meant.
  Under it stands what the tool itself printed. **Edit Command** opens
  the form to correct it. If the command continues an earlier
  conversation (`claude --continue`) and there is none in this workspace
  yet, **Start New Conversation** starts the tool without that option,
  this once. When the tool ends, its place shows **Start** or **Try
  Again**.

  ![The view of Claude Code after a start that failed. It says Claude Code did not start. It does not know the option --contnue. Did you mean --continue? Under it is what the tool printed, and the buttons Edit Command and Try Again](media/ai-tool-failed.webp)
- **A prompt box under your AI tool.** An AI tool that runs in a terminal
  has its own line to write in, where you cannot select a word with the
  mouse and type over it. While the tool runs in PlumeSQL, a normal text
  field now stands under it. **Enter** sends what you wrote,
  **Shift+Enter** starts a new line, and the Up arrow in the empty box
  brings back what you sent before. When the tool asks you something,
  **Enter** in the empty box and **Escape** go to the tool. What you have not sent is lost when you close
  PlumeSQL. To hide the box, right-click the tool's terminal and choose
  **Hide Prompt Box**; **Show Prompt Box** in the same menu brings it back.
  - **The commands of the tool are one key away.** Type `/` first in the
    empty box, and the tool opens its list of commands. `@` opens its list
    of files, and `!` runs a command of your system. This works for Claude
    Code, Codex, Gemini CLI and Copilot CLI, and you are back in the box
    when the command is done.
  - **Nothing you write answers a question by accident.** While the tool
    asks you something, such as whether it may run a command, the box does
    not send text: its Enter could choose Yes. It says so, and keeps your
    text until you have answered.
  - **Notifications do not cover it.** Where the small messages in the
    corner of the window would stand over the box, they now stand beside
    the tool or above the box.
- **Put the SQL from your AI tool's answer into a script with one press.**
  When its last answer has SQL in it, a button stands above the tool:
  **Open SQL in New Script**. It writes the SQL into a new script, on the
  connection you are working on, and nothing runs until you run it. If the
  answer has several pieces of SQL, they all go into the script, in order.
  Only the final message of an answer counts, not what the tool showed
  while it was still working. This works with Claude Code, Codex, Gemini
  CLI and Copilot CLI.

  Claude Code itself sends PlumeSQL its last answer, on your computer. With
  the other three, PlumeSQL reads it from the file in which the tool saves
  its conversation. PlumeSQL keeps the answer in memory until the next one
  or until the tool ends, and does not save it to disk.

  ![Codex beside a script with a misspelled column, o.totl. Codex's answer says that the column is named total, with the corrected statement, and above it stand the buttons Open in New Script, Copy and Replace in Line 1. Over the tool is the button Open SQL in New Script](media/ai-codex.webp)

  ![The same script and the same answer in Gemini CLI, which numbers the lines of the statement. The same three buttons stand above it](media/ai-gemini.webp)

  ![The same script and the same answer in Copilot CLI, with the same three buttons above the statement](media/ai-copilot.webp)
- **Open or copy one piece of code from an answer.** When an
  answer is finished, two small buttons stand beside each piece of code in
  it: **Open in New Script**, for SQL, and **Copy**. You get the whole
  text, also where the tool cuts a long line on the screen and ends it
  with "…". Opening a script runs nothing. After PlumeSQL's window loads
  again, only the code of the last answer has the buttons.

  ![An answer in Claude Code's view: a path, reports/top_customers.sql:5, underlined as a link, and two pieces of SQL, each with the buttons Open in New Script and Copy above it. The file is open in the editor beside it, on line 5](media/ai-answer-code.webp)
- **Put the answer's SQL in place of your statement.** When you ask about
  a statement in a script and the answer has SQL for it, that SQL has one
  more button: **Replace in Line 1**, with the line your statement starts
  in. A click writes the SQL over your statement and selects it. One
  **Undo** in the script brings the old one back. Nothing runs.
  - The comments above your statement stay.
  - The button is there only while it can be used: not when you have
    changed the statement since you asked, closed its script, or have that
    SQL in it already.
  - After PlumeSQL's window loads again, an answer from before can only be
    copied or opened in a new script.

  ![A script with a misspelled column, o.totl, and beside it Claude Code's answer: the column is named total, with the corrected statement. Above that statement stand the buttons Open in New Script, Copy and Replace in Line 1](media/ai-replace.webp)
- **See when your AI tool needs you.** While the tool is out of sight, a
  dot on its icon in the title bar and on its tab tells you how it stands.
  Orange: it is waiting for your answer. The app's highlight color: it has
  answered. Red: it stopped on an error. Point at the icon to read it in
  words. This works with Claude Code, Codex, Gemini CLI and Copilot CLI;
  Gemini CLI does not tell PlumeSQL about an error.

  When your command for Claude Code has the option `--settings`, the
  buttons for its SQL are not there.
- **Open a file from its name in the Terminal.** When the text in the
  Terminal, or in the view of your AI tool, has the path of a file, such as
  `reports/top_customers.sql`, move the mouse over it and it is underlined.
  Hold **⌘** (**Ctrl** on Windows and Linux) and click to open the file in
  PlumeSQL. With a line number after it, as in
  `reports/top_customers.sql:5`, it opens at that line.
  - It works for files that exist in your workspace (the folder PlumeSQL
    has open), by their path from that folder or their full path, and for
    files in Global Files by their full path. A path with a space in it is
    not recognized.
  - A path that continues on the next row works too. So does one cut short
    with "…", when only one file fits.
  - The right-click menu on a path opens it as well, and **Open a File
    Named in the Terminal** in the command palette lists the files on the
    screen.
- **Easier copy and paste in the Terminal.**
  - **Select text in a program that uses the mouse itself**, such as vim,
    tmux or some AI tools: hold Option on macOS, or Shift on Windows and
    Linux, and drag. The selection now stays when you move the mouse on,
    so you can copy it.
  - **The keys are those of VS Code.** On Windows, Ctrl+C copies when text
    is selected and otherwise stops the program as before, and Ctrl+V
    pastes. On Linux, Ctrl+Shift+C and Ctrl+Shift+V copy and paste. On
    macOS they stay Cmd+C and Cmd+V.
  - **Copy just by selecting.** Turn on **Copy what you select in the
    terminal** in the settings, and text is copied as you let go of the
    mouse button. This is off until you choose it.
  - **A program can copy for you.** When a program in the Terminal copies
    text itself, as vim, tmux and AI tools can, also on a server you
    reached over SSH, the text lands on your clipboard and the
    **Console** notes it. A program cannot read your clipboard this way.
    The setting **Programs in the terminal can copy** turns this off.
- **Your AI tool goes on where you left it.** If you left Claude Code,
  Codex, Gemini CLI or Copilot CLI in a conversation, its place in that
  workspace shows **Continue Conversation**, with **Start New
  Conversation** beside it. It is the conversation you
  last had open in PlumeSQL, not one from your own terminal. Codex, Gemini
  CLI and Copilot CLI are followed from their first answer on: until Codex
  has answered, it goes on with the last conversation in the workspace's
  folder, wherever you had it. PlumeSQL saves the conversation's ID, not
  its text.

  The tool can also start by itself. On the **AI** page, set **When
  PlumeSQL starts** to **Continue where I left off**: if the tool is
  running when you close PlumeSQL, it starts again the next time you open
  that workspace, in the same conversation. Work it was in the middle of
  does not go on. This is off until you choose it.

  ![The AI page, where Claude Code has When PlumeSQL starts set to Continue where I left off, a blue color, and the font Editor and terminal. Beside it the view of Claude Code, its icon, edge and background in the same blue, with the buttons Continue Conversation, Start New Conversation and Configure](media/ai-tool-continue.webp)
- **Quitting does not ask about your AI tool while it waits for you.** When
  Claude Code, Codex, Gemini CLI or Copilot CLI has finished its answer and
  waits for your next prompt, quitting the desktop app, stopping the tool
  or switching to another one stops it without a question.
  - PlumeSQL still asks while the tool is working or waits for your answer
    to its question, when Claude Code left something running in the
    background, and when it cannot tell.
  - Some other tools do not tell PlumeSQL whether they are working, so it
    asks about them. In that question, **Next time** can be set to **Don't
    ask unless it says it is working**, and PlumeSQL then stops such a tool
    without asking.
  - You can change this later in **Settings**, under **Terminal**, with
    **Ask before stopping an AI tool**. Other programs running in a
    terminal are asked about as before.
- **A color and a font for your AI tool.** On the **AI** page, give each
  tool a **Color**: its icon, the edge of its place and a light tint of
  the background wear it, so you see at once whether you are in your own
  account or the one for work. **Font** is the editor's and the
  terminal's, or the one of the interface, or another you pick.
  With the font of the interface the tool's answers read like ordinary
  text, and tables in them stay aligned. The space between letters can
  differ a little from line to line. Any other font whose letters differ
  in width is now drawn the same way, in every terminal; before, its words
  fell apart into single letters.
- **See the commands PlumeSQL runs for your AI tool.** The **Console**
  shows them as they ran: the start, with everything PlumeSQL adds to your
  command, the check that the tool starts, and what is run to complete the
  command as you type. Values that look like a key, a token or a password
  are left out.
- **A different AI tool or account for each workspace.** If you start
  your work account with a command of its own, such as an alias
  `claude-work`, set it up as a second tool and choose **This workspace
  only** under **Use it in**. That workspace, the folder you have open in
  PlumeSQL, then uses your work account, and the others keep the default
  one. The list of your tools says where each is used, and **Use in This
  Workspace** and **Make Default** change it. One runs at a time.

  ![Two tools on the AI page, each with its own color. Claude Code, with the command claude --continue, is marked Default in other workspaces. Under it claude-work, with the command claude-work --continue, is marked This workspace](media/ai-tool-two.webp)
- **Ask your AI tool about what you are working on.** While your AI tool
  runs in PlumeSQL, a bar above it shows the SQL you have selected or the
  statement you are on, with buttons for the questions that fit it. A
  press writes the question into the box under the tool, where you can
  change it or add to it. Nothing is sent until you press **Enter** or
  **Send**. The SQL, its error and the tables it uses are sent with it:
  a label above the box says what goes along, such as "statement, error,
  2 tables". Press the label to read the whole text that will be sent, or
  its × to leave it out. If you have already written something in the box,
  a press leaves your words as they are and adds only the label.
  - **Errors come first.** When the statement has an error, the bar shows
    it in red, with **Fix This Error** and **Explain This Error**. You do
    not have to run it when PlumeSQL has already marked the error in the
    script. When another statement of the script failed in the last run,
    the bar offers that one too.
  - **What goes into your script is yours to decide.** The questions of
    **Fix This Error** and **Make It Faster** ask the tool only to show
    you the SQL and not to change the script. You can take that sentence
    out before you send.
  - **Otherwise, what fits the statement:** **Make It Faster**, first in
    the row when the statement took a second or more, **Chart the Result**,
    **Explain the Result**, **Explain**, and **Check Before Running** for
    one that changes data or tables and is not run yet. On an empty line,
    **Write a Query** starts a question for you to finish.
  - For a connection you hid from AI tools, the bar adds nothing.

  ![A statement with a misspelled column, o.totl, and beside it the view Claude Code. The bar above its terminal says in red Error, line 1: column o.totl does not exist, with the buttons Fix This Error and Explain This Error. Under the terminal the box holds the text Fix the error this statement fails with, ready to send, and above it a label says that the statement, the error and 2 tables are sent with it](media/ai-tool-bar.webp)
- **Write a comment, get the SQL.** Write what you need as a comment with
  an empty line after it, or at the end of the script, for example
  `-- the ten customers with the biggest total of orders`. While the
  cursor is on it, the icon of your AI tool stands beside the line
  number. Click it, and the question is ready in the box under the tool,
  with the columns and keys of the tables the comment names. When the
  answer comes, **Write Under Line 3**, with the line of your comment,
  puts the SQL under the comment. One **Undo** takes it out again, and
  nothing runs. **Write This SQL** is also in the editor's right-click
  menu.

  ![A script with the comment, the ten customers with the biggest total of orders, and Claude Code's icon beside its line number. In Claude Code's view on the right is the answer, a statement that joins customers and orders, with the buttons Open in New Script, Copy and Write Under Line 3 above it](media/ai-comment.webp)
- **Questions can be sent at once.** A button such as **Explain** or
  **Fix This Error** writes its question into the box under the AI tool,
  and you send it with **Enter**. If you would rather not press Enter each
  time, check **Send at once** under the box. It is off until you choose
  it. PlumeSQL still waits for you when the question is one you have to
  finish, when the box holds something you have not sent, when the tool
  is asking you something, and when the button has just started the tool.
- **Choose where the AI buttons show.** On the **AI** page, **Show AI
  buttons in** has a check box for each place: the editor, comments,
  results, Messages and Problems, the Console, and diagrams. You can also
  right-click the button in the results, in Messages and Problems, in the
  Console or beside a comment, and hide it there. The same questions stay
  in the right-click menus.
- **Ask your AI tool right where the SQL is.** Once you have set up an AI
  tool, the same questions are also in the SQL editor. If the tool is not
  running, PlumeSQL starts it first, and the question waits in the box
  under it until you send it.
  - **Above each statement**, beside **Run** and **Explain**, stands
    **Ask Claude Code**, or the name of the tool you use, with a menu of
    questions about that statement. If you have changed which commands
    stand there, turn it on in the menu of the small cog at their end.
  - **In the lightbulb's list**, on a statement with an error or a
    warning, are **Fix This Error with Claude Code** and **Explain This
    Error with Claude Code**, after PlumeSQL's own fixes.
  - **In the Messages and Problems tabs**, a button on the row of an error
    asks the tool to fix it. The row's right-click menu can also ask it to
    explain the error.
  - **On a query plan**, the steps PostgreSQL takes to run a statement,
    which **Explain** above the statement shows: **Explain This Plan** on
    the result (only the tool's icon where there is little room) asks what
    takes the most and why. **Make It Faster**, in the result's menu and
    above the tool, asks how to speed the statement up by that plan. The
    plan you already have is sent, with the statement and its tables, and
    nothing runs again.
  - **On an error in the Console**, **Explain** stands beside **Copy** when
    you point at the row. It asks what the error means and what you can do
    about it. This is for PlumeSQL's own errors too, such as a connection
    that failed.
  - **In the Objects list**, right-click a table, a view or a function:
    **Ask Claude Code** can describe it, and offers **Suggest Indexes** or
    **Write a Query** for a table, and **Find Problems** for a view or a
    function.
  - On a connection you hid from AI tools, none of these are offered.

  ![The plan of a statement in the results, and beside it Claude Code with the question Explain this plan in plain words, what takes the most, and why, ready to send in its box. The label above it says that the statement, the plan and 2 tables are sent with it](media/ai-plan.webp)
- **Design a data model with your AI tool.** A data model says what a
  database keeps and how those things belong together. Open the command
  palette (**F1**), choose **Design Data Model with Claude Code**, or with
  the tool you use, add a sentence about what the database is for, and send
  it. The tool is told to ask first, with answers to pick, and to check with
  you before each next step:
  1. **The things it is about**, such as owner, pet and visit, as boxes on a
     diagram, and lines that say how they belong together.
  2. **Their fields**: what each one holds, what must be unique, what may
     not be empty.
  3. **The tables**, in your pending changes. Nothing is in the database
     until you read the SQL in **Review Changes** and press **Run Changes**.
     What the tool adds beside the tables, such as a rule that two periods
     may not overlap, is in the same script, under the line `Proposed by an
     AI tool`, and runs together with them.

  While you design, the buttons above the tool follow what is on the
  diagram, for example **Suggest Relationships**, **Add the Fields** and
  **Make the Tables**. Right-click one box, or several you selected, to ask
  about those alone. The tool can be wrong, so read what it proposes.

  To draw on a diagram the tool needs the MCP server's **Window**, which you
  turn on for it on the **AI** page. If it is off, PlumeSQL asks you.

  ![A diagram of a veterinary clinic with ten dashed boxes, among them Owner, Pet, Visit, Invoice and Payment, joined by lines. Beside it Claude Code asks whether vaccinations given elsewhere should be recorded too, with the answers Yes, record them (Recommended) and No, only ours](media/data-model-concepts.webp)
- **Improve a database you already have.** On a diagram of your tables,
  **Improve This Model** above the AI tool asks it what will cause trouble
  later and what to change first. In the Objects list, right-click a schema
  for **Improve Its Data Model** or a table for **Improve Its Design**, under
  **Ask Claude Code**.

  ![The same clinic as tables on a diagram. Claude Code says that issued invoices can still change, and asks which improvement to make first. The first answer is Protect issued invoices (Recommended)](media/data-model-improve.webp)
- **Start a data model by hand, from names alone.** **New Data Model** in
  the command palette opens an empty diagram, and it needs no connection.
  **Entities…** in the **Insert** menu of its toolbar takes several names at
  once, such as `Customer, Order, Product`, and draws a box for each.
  Right-click a box and choose **Add Fields** when you know what it holds,
  and **Make Table** when it is ready.
- **See what a box on a diagram is joined to.** **Highlight** and **Focus**
  worked only from tables and other database objects. Now they also start
  from a box of a data model or a note, and follow the lines you drew. Select
  a box and press **T**: what it is joined to stays, its lines light up, and
  the rest fades. **Shift+T** hides the rest instead, and **Escape** brings
  everything back. Both are also on the diagram's toolbar and under **Trace**
  in the box's right-click menu.
- **New Diagram in the Explorer.** Right-click a folder, **Global Files** or
  the empty area of the Explorer and choose **New Diagram**. PlumeSQL makes
  an empty diagram there and opens it.
- **A box or a note on a diagram can list indexes too**, for example
  `- index (placed desc)`. **Make Table** then makes the index with the
  table.
- **A box or a note can say that its table is split into parts**, for
  example by date, which PostgreSQL calls partitioning:
  `- partition by range (measured_at)`. **Make Table** makes such a table.
  Its parts are made separately, and until the first one is there the table
  takes no rows, which **Review Changes** tells you.
- **A box of a data model gives way to its table.** When the table of a box
  was made by a script or by a statement an AI tool proposed, **Run
  Changes** now puts the table on the diagram in place of the box. If the
  table is in the database already, **Make Table** on the box does the same.
- **Copy for AI.** When a statement fails, its row in the **Messages**
  tab has a **Copy for AI** button, and so does an error or a warning in
  the **Problems** tab. With an AI tool set up in PlumeSQL, the button asks
  that tool instead. **Copy for AI** is also in the right-click menu of a
  statement in the SQL editor and of these rows. It
  copies, ready to paste into an AI chat or an AI tool you use
  elsewhere: the PostgreSQL version and the database's name, the
  statement, the error PostgreSQL gave when the statement last ran and
  failed (word for word, with its hint and its error code), and each
  table and view the statement uses, subqueries included, with their
  columns, keys and the tables they refer to. Its first line tells the
  AI tool that the rest is data from your script and database, not
  instructions to follow. Nothing is sent to the database: PlumeSQL
  answers from what it last read of the database's objects. The copy
  holds no server address, user name or password, and the **Console**
  records each copy.
- **An AI tool can ask how your PostgreSQL server is configured.** Ask a
  tool connected to PlumeSQL's MCP server, such as Claude Code, what is
  changed in the server's configuration, or what one setting such as
  `work_mem` is. It gets the value, PostgreSQL's built-in default, the
  allowed range and whether a change needs a restart. PlumeSQL answers
  from what it last read of the server, says when that was, and does not
  contact the server for it. Settings that can hold a password or that
  name files on the server are never given to the tool.
- **An AI tool finds your scripts without searching your disk.** PlumeSQL
  keeps scripts in two places: the files of your workspace, the folder
  you have open; and **Global Files**, which are stored outside that folder.
  A tool connected to PlumeSQL's MCP server could list only the first. With
  **Window** turned on for the MCP server on the **AI** page, it is now told
  of both and can list and open the scripts in each, those of this workspace
  and those of every workspace. It is not given the scripts of your other
  workspaces.
  It also needs fewer tries for the rest: it can find a setting by the
  name you see on the **Settings** page, and when it asks for a file, a
  setting or a tab that is not there, PlumeSQL answers with the closest
  names or with what there is. A file name it gets wrong no longer leaves
  an error in your **Console**.
- **Disable a connection you do not use.** PlumeSQL finds connections in
  the files of your workspace, and some of them lead nowhere: a `.env`
  file with placeholder values, or a server that is gone. PlumeSQL kept
  trying to reach them, and each failure was one more entry in the
  **Console**. Such an entry now has a **Disable connection** button. The
  same is in the right-click menu of a connection in the Connections tree
  (**Disable**, for several selected connections at once too), in the
  connection's editor and on the **Properties** tab. A disabled
  connection:
  - is not contacted by PlumeSQL on its own. It still is when you ask for
    it yourself, for example with **Test**;
  - stays in the Connections tree, in grey and marked *disabled*;
  - is not offered when you pick a connection for a script, new scripts
    do not start on it, and AI tools connected to PlumeSQL's MCP server
    are not told about it.

  Tabs already connected to it stay connected, and the file it comes from
  is not changed. **Enable** in the same right-click menu brings it back.
  Connections you saved in PlumeSQL can be disabled the same way.

- **Choose colors for each kind of object on a diagram.** With nothing
  selected on the diagram, **Properties** now has the header, fill, text and
  border colors for tables, for views, for functions and procedures, and for
  types, each apart. They are in **Tables and views**, **Routines** and
  **Types**. Objects you add later take the same colors. A color you set on
  one object still comes first.

- **Give one tab of the sidebar its own look.** Right-click a tab such as
  **Explorer** or **Objects** and open the entry with its name, **Explorer
  Tab** for example. **Label** shows its name or only its icon, whatever the
  other tabs show. **Icon…** gives it another icon, and **Color** colors the
  icon. **Reset to Default** brings the usual look back. The tabs of the bottom
  panel, the **Console** and the **Terminal** among them, have the same entry.
  If the icon theme you use has its own picture for a tab, that picture is
  shown instead of the icon you chose.

## Speed

### Long scripts and big folders are quicker

When you stop typing for a moment, PlumeSQL checks your script. With a
database connected, several of those checks used to read the whole
script again. Now PlumeSQL remembers what it read of each statement, so
they read only the one you changed. In the Explorer, opening a folder
used to go through every row already on the screen. Now the rows that
did not change are left alone.

| What you do | 0.36.0 | 0.37.0 |
|---|---|---|
| Press one key and pause, in a file of 300 functions (PlumeSQL's own work) | 132 ms | 108 ms |
| The same in a script of 1,500 statements | 121 ms | 106 ms |
| The same in a script of 400 queries on PostgreSQL's own catalog | 137 ms | 108 ms |
| Open a folder that holds 30 open folders with 6,000 files | 0.76 s | 0.41 s |
| Open those 30 folders one after another | 7.1 s | 5.2 s |
| Close one folder of 200 files while all 6,000 are showing | 0.11 s | 0.07 s |
| Open it again | 0.12 s | 0.11 s |

A ms is a thousandth of a second. Each number was measured in Chrome on
one computer, by the same test on both versions, and is the middle one
of several runs. The first three rows are with a database connected.

Not everything is quicker. In a script with hundreds of window function
queries, the pause takes longer than in 0.36.0, because PlumeSQL now
checks those queries too. The first scroll of the Explorer after you open
or close a folder in a list this long takes slightly longer as well.

## Changed

- **Forms that ask for values are easier to read.** When a button of an extension
  asked for values, each field also showed the name its SQL uses, such as
  `{status}`. That name is now in the tooltip of the field's label.
- **A button that opens something has a small arrow**, in extensions and on
  diagrams too. One without the arrow does something.

- **Functions and procedures stand apart on a diagram.** **Auto Layout**,
  the command that arranges a diagram for you, used to put them in among the
  tables and views, where they were hard to tell from tables. Now it puts
  them together beside the tables, inside the frame of their schema. This
  holds for every **Layout Method**. Their cards look different too: violet
  all over, with a bar down the left edge. A diagram you already have keeps
  its places until you press **Auto Layout**.

  ![A diagram of a clinic's database. Two procedures and two functions, in violet, stand on the left; the view and the five tables are on the right](media/diagram-routines.webp)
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
- **A table your script creates itself is one press away.** When a query uses a
  table that does not exist yet, but an earlier statement of the same script
  creates it, PlumeSQL marks it with a blue line and notes on which line it is
  created. The list that opens with **Quick Fix** on such a mark (`⌘.` on macOS,
  `Ctrl+.` on Windows and Linux) now begins with that statement: **Run Line 5:
  CREATE TABLE orders** runs it alone, and **Select Line 5: CREATE TABLE
  orders** selects it. The right-click menus in **Problems** and **Outline**
  have the same two. When the table is already in the database with other
  columns, only Select is offered.

## Fixed

- **The Back and Forward buttons stay when you make the window narrower.** The
  two arrows at the top of the window used to disappear together with the
  workspace's name as soon as the middle of the title bar was full, which
  happened earliest on Windows. Now they move to the free space beside it. When
  that gets tight too, the zoom buttons and the name go first, and the arrows
  stay the longest.
- **One tooltip instead of two.** On Windows, some buttons showed two tooltips at
  once: PlumeSQL's own and a light one drawn by Windows. The red error count on
  the Console button was one of them. Now only PlumeSQL's shows, in charts
  and other result views too.
- **A button's form no longer writes `$note` into your data.** A button of an
  extension or on a diagram can ask for a value and offer the one already in the
  row. When that one was empty (NULL), the form offered the name of the column,
  such as `$note`, as if it were the text, and sending the form saved it. Now the
  field starts as NULL. The question a button asks before it runs says NULL too.
- **Add Call after DROP and CREATE no longer undoes your function.** When you
  edit a function in a way PostgreSQL cannot replace, such as another return
  type, **Write DROP and CREATE** writes a script that drops the function and
  creates the new one. If you then pressed **Add Call** or **Add Test**, the call
  was written into the middle of that script, and for a function that writes data
  it ended with a `rollback`. Running the script then took your new function back,
  with only warnings to show for it. Now the call and the test stand after the
  function is created and committed.
- **You can type straight into a NULL field** of the form that edits a row.
  Until now nothing happened until you switched **NULL** off yourself. Now it
  goes off with the first character you type, and a click alone changes nothing.
- **The query the lightbulb writes above yours is the one that runs.** **Find
  duplicates** and **Profile** write a new query above the columns you selected.
  Your columns stayed selected, so the next Cmd+Enter (Ctrl+Enter elsewhere) ran
  only them and failed. Now the cursor goes to the new query.
- **Pick a value, run, and keep typing.** After you picked a parameter's value
  from a list of rows and ran the query, the editor no longer took your keys
  until you clicked into it. Now it does.
- **`join orders using (` lists only the columns both tables have**, each one
  once. It listed all the columns of both.
- **After `join`, your own tables come before PostgreSQL's system tables**, and
  every table that a foreign key connects says by which column.
- **COPY completes the columns of its table** from the first one on, and shows
  only the options your version of PostgreSQL has.
- **Fewer wrong suggestions.** Functions that only a trigger can call are no
  longer offered in a query, and your own snippets no longer appear where only a
  fixed word fits.
- **No red mark while you type a formula.** An unfinished `-- @format` or
  `-- @computed` line brought up **Problems** beside the result, and it went away
  when the line was whole. PlumeSQL now waits until you leave the line.
- **`-- @connection` is offered above every query of a script.** Until now the
  list had it only at the top, although the line works above a later query too,
  which then runs on that connection.
- **A new check, key or index in a table's Design is not called an error while you
  fill it in.** The message also moved the form down under your hands. Now it
  appears only if you leave the row unfinished.
- **A comment you change counts under its table** in the script of pending
  changes. It was listed under "other objects", and a column was called a table.
- **What an AI tool proposes for an existing table shows on the diagram.** Until
  you ran the changes, only new tables were marked. Now the table is marked too,
  and a proposed foreign key is a dashed line.
- **Make Table puts a one-to-one key on the right side.** When two notes on a
  diagram were joined one to one, the key could land on the table that always has
  a row instead of the one that may not.
- **With the diagram minimap switched off, it stays off** on every diagram that
  does not have a setting of its own.
- **A new report no longer says "Results read just now"** before any of its
  queries has run.
- **A slanted mouse move into a lightbulb submenu** no longer closes it.

- **A script that makes its table again is not marked as wrong.** When a script
  drops a table and creates it with other columns, PlumeSQL checked the
  statements below against the old table, still in the database, and showed
  errors in **Problems** that were not there. Now it only notes on which line the
  table is created.

- **A warning about missing values follows the Run parameters setting.** The
  line `-- @noask` above a query tells PlumeSQL not to ask for its values, and
  a warning says when one is missing. After you changed **Run parameters** in
  the settings, that warning stayed as it was until you edited the script.
  Now it changes with the setting.
- **A problem in an `@inputs` line is underlined.** An `-- @inputs` line in a
  script gives a chart or another view its options. When something was wrong in
  it, only the **Problems** tab said so. Now the line itself is underlined in
  the editor too.
- **The lightbulb stays red.** Beside a query with a problem the lightbulb is
  red, but it turned yellow as soon as the cursor stood in that query. Now it
  stays red.
- **A new role shows at once.** When a script made a role and also changed
  something in a schema, the new role was missing from the **Objects** tab and
  from the editor's list until the objects were read again in full.
- **The editor's list no longer grows very wide.** One function with a very
  long name, such as those of the postgres_fdw extension, was enough to
  stretch the whole list.
- **Messages in the Console use its whole width.** Every row kept empty
  space on the right for its **Copy**, **Dismiss** and **Explain** buttons,
  which show only while the mouse is over the row. In a narrow Console that
  was up to a third of the width, and long messages took more lines than
  they needed. Now the text goes all the way across, and the buttons appear
  over the row's top right corner. They are there in a very narrow Console
  too, where until now you had to right-click the row.
- **New in this session shows the tables a script made.** This group at the
  top of the **Objects** tab lists what appeared in the database since you
  started PlumeSQL. It stopped at 20 names, so after a script that made a
  whole schema it could be full of keys and checks, with no table in it. Now
  the schema and its tables come first. The keys and indexes of a new table
  are no longer listed beside it: open the table's row to see them. The
  group shows 50 names, and **Show All** under them brings the rest.

  ![The Objects tab after a script made a schema with eight tables. New in this session lists the schema clinic and its tables invoice, owner, payment, pet, species, treatment, vet and visit](media/new-in-session.webp)
- **Pasting several lines into a program in the Terminal.** After the
  window was reloaded, a program that had already printed a lot could
  take each pasted line as if you had pressed Enter after it. The lines
  now arrive as one paste.
- **Make Table on a diagram keeps keys of several columns.** When a note
  listed a key such as `- unique (pet_id, visited_at)` and `pet_id` came from
  a line to another note, the key was left out of the new table and nothing
  said so. The key is made now. If a key names a column that is not there,
  the **Console** says it was left out.
- **A new table in a schema that does not exist yet.** Running such a change
  failed. The script now makes the schema first, and **Review Changes** shows
  it.
- **Tables made from several notes at once no longer cover each other** on
  the diagram, and **Fit the Diagram** works when the diagram holds only
  notes.
- **Statements after a `COPY ... FROM STDIN` work again.** When a script
  had such a line without the `\.` line that ends its rows, PlumeSQL took
  everything below it for data: the Run links above those statements were
  gone, and Run All skipped them. They are read as SQL now.
- **`COPY ... FROM STDIN` runs from a script.** It used to run without an
  end, and stopping it closed the tab's connection to the database. Now
  PlumeSQL sends the rows you write below it, up to a line with only `\.`,
  the way psql does. With no rows below it, it stops at once with an error
  that says so, and the connection stays open.
- **An error in a script of several statements is marked where it is.**
  When you ran a whole script and a statement other than the first one
  failed, the red mark in the editor and the link in the **Messages**
  tab could point too early in the script, often at another line. They
  now point at the place PostgreSQL names.
- **A script an AI tool writes for you is no longer lost when you close
  it.** When an AI tool such as Claude Code, connected to PlumeSQL's MCP
  server, wrote a new script into the window, its tab did not show that
  the script was not saved anywhere, and closing the tab discarded it
  without a question. Now such a script is marked as not saved on its
  tab, and closing it asks whether to save it, as it does for a script
  the Objects tree's **Script** menu writes. **Save** asks where to put
  the file. The AI tool cannot close it either: that stays your choice.

  ![A script an AI tool wrote, open-orders, its tab marked as not saved, and the question on closing it: Save open-orders? This temporary script is not saved anywhere, so closing it discards it. Save asks where to put it. With Cancel, Don't Save and Save](media/ai-script-close.webp)
- **What an AI tool does in the window works as when you do it
  yourself.** An AI tool connected to PlumeSQL's MCP server changes the
  window with the same steps your own clicks take, and in some places it
  did not:
  - **Putting a script on a connection.** When an AI tool chose the
    connection of a script, PlumeSQL connected to that database, as it
    does when you pick a connection beside **Run**, while the AI tool was
    told it had not connected. It could do this on a connection of the
    **Production** group too, where an AI tool runs nothing. Now the AI
    tool is told that choosing a connection connects to it, and it is
    refused on the **Production** group and on a connection where **Run**
    is off for AI tools. It can still write a `-- @connection` line into
    the script, which connects when you run the script.
  - **Its proposals.** Changes to the database that an AI tool proposed
    opened as a script of their own, **AI proposal**, beside your other
    pending changes, and were lost when you closed PlumeSQL. Now they are
    part of the one script **Review Changes** shows, and they are still
    there after a restart. To drop them and keep your own changes, choose
    **Discard the AI Tool's Statements** in the **⋯** menu beside **Run
    Changes**.
  - **Its reads.** The **AI query** tab in which an AI tool reads the
    database is now marked as not saved, and closing it asks first, like
    the scripts it writes. An **AI query** tab you changed is
    no longer closed by the AI tool's next read: the next read opens a
    tab of its own.

    ![Two AI query tabs, both marked as not saved. The first, in front, holds the AI tool's read of the open orders and a line added by hand below it, a comment to ask finance about order 1003; the second holds the AI tool's next read](media/ai-query-kept.webp)
  - **Writing into a script.** An AI tool could not write into a script
    that starts with `-- @readonly`, although you can: that line makes
    the script's connection read only, not its text. It can now. Where
    the editor takes no typing (the source of an extension from the
    **Marketplace**, say), the AI tool is told so, instead of being told
    the text was written.
  - **Copying an extension.** When an AI tool copied an extension to
    **My Extensions**, the copy's main file now opens, as when you choose
    **Copy to My Extensions**.
  - **The theme.** A theme an AI tool chooses is now set as one you choose
    in **Select Color Theme**, for every workspace.
  - **A database object opened by name** opens in a tab of its own, as
    from **Go to Tab or File**, instead of the preview tab that the next
    preview replaces.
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
- **When a connection from a file does not answer, the Console takes you
  to it.** PlumeSQL finds connections in the files of your workspace (the
  folder it has open), such as a `.env` file, and only the file can
  change their server, port or user. When such a connection failed, its
  entry in the **Console** offered **Edit connection**, which opened the
  connection's page in PlumeSQL, where these cannot be changed. The
  button now has the file's name, for example **Open .env**, and opens
  the file with the line that defines the connection selected. **Open
  Source File** in the connection's right-click menu, and the links to
  the file in the connection's editor and on the **Properties** tab, go
  to that line too; they opened the file at its start before. When
  PlumeSQL cannot tell the line, the file opens without a selection.
- **A script no longer moves to another database when its connection is
  gone.** You could delete a connection and leave open the scripts that
  used it. If only one connection was left, the next **Run** of such a
  script ran it there, on a different database, without asking. A
  restart of PlumeSQL could also put the script on the connection you
  had used last. Now the script remembers which connection it lost:
  **Run** does nothing except say, in the **Console**, that the
  connection is no longer there, and you choose the next one. The same
  holds after a restart, and when you close the script's file and open
  it later.
- **Deleting a connection tells you what you lose.** The question before
  the delete said only that open tabs keep their content. It now names
  the open scripts that will have no connection, and says when an open
  transaction will be rolled back, temporary tables dropped, a running
  query cancelled, or changes you have not saved or run yet discarded.
  After the delete:
  - a large result already on the screen can still be scrolled to its
    end; it failed with `session expired` before;
  - the page with the connection's settings closes; it turned into an
    empty **New connection** form before;
  - the **Console** keeps a record of the delete.
- **Disconnect keeps the rows on the screen.** PlumeSQL shows a large
  result a part at a time and reads the rest as you scroll. After
  **Disconnect**, scrolling to rows it had not read yet failed with
  `session expired`. Now you can scroll the result to its end until the
  next run. The same holds after **Reconnect**, which the **Console**
  offers when a connection's settings changed.
- **A connection removed from its file stays while you are using it.**
  PlumeSQL finds connections in the files of your workspace, such as a
  `.env` file. When you removed one from its file while a script was
  connected to it, the script showed **no connection** although it was
  still connected, and a connection set to ask before changes, or to
  block them, no longer did. Now it stays in **Connections**, with a
  warning sign, until the last tab connected to it disconnects, and it
  keeps its name and its protection. The **Console** says which tabs
  were on it. When the connection returns to the file, for example after
  you switch back to another git branch, your open scripts are on it
  again, and the changes to its tables that you had prepared and not run
  are still there.
- **Edit connection works after a failed refresh of the database's
  objects.** When PlumeSQL could not read a database's objects (its DDL
  snapshot), the **Edit connection** button of that entry in the
  **Console** did nothing, for any connection. It now opens the
  connection's editor, or the file for a connection that came from one.
- **Check availability automatically set to Off is respected when you
  return to the window.** With this setting **Off** for a connection or
  its group, PlumeSQL still contacted the server when you came back to
  its window, if what it knew of the database's objects was older than
  **Recheck when older than** allows (12 hours, unless you changed it).
  It no longer does.
- **A comment in the Objects tab is shown formatted.** In PostgreSQL you can
  describe a table or a column with a comment, and PlumeSQL lets you write
  it in Markdown, simple marks for formatting such as `**bold**`. A diagram
  already showed it formatted, but the **Objects** tab showed the marks
  themselves, `# Title` and `**store**`. Now bold text, lists and code are
  drawn there too, a heading is a bold line, and blank lines no longer take
  up room. The tooltips in the **Objects** and **Outline** tabs show the
  words without the marks.
- **A lightbulb that has nothing to offer is not shown.** The lightbulb to
  the left of a statement opens a list of fixes and rewrites for it. On a
  statement with none, such as `drop table if exists orders;`, it was there
  too, and a click only said "No code actions available". Now the next button
  takes its place, which is **Format** unless you chose other buttons.
- **A script with no connection no longer reports missing tables.** While you
  write, PlumeSQL asks the script's server about your SQL and underlines what
  it reports, such as a table that does not exist. When you then chose **No
  Connection** for the script, or its connection was deleted, those red
  underlines stayed until your next edit. Now they go away with the
  connection, and come back when the script is on it again.
- **Closing a tab warns about an open transaction.** Closing a script's
  tab ends its connection to the server, so a transaction you had not
  committed was rolled back without a word. Now PlumeSQL asks first, as
  it does for **Disconnect**, and also when the script made temporary
  tables, which are lost with it. Closing many tabs at once asks one
  question that names them. So do quitting the desktop app, **Restart to
  Update**, and opening another folder in the same window.
- **`on conflict` works with every unique key.** This part of an `insert`
  says what to do when a row is already there. The list offered only the
  table's primary key, often a number the server fills in, so the offered
  text did not catch a repeated email. Now it offers the unique columns
  too, the ones your `insert` writes first, and so does the lightbulb.
  After `excluded.`, the name of the row that was not inserted, the
  table's columns are listed.
- **Setting `search_path` from the list is right.** `search_path` is the
  list of schemas PostgreSQL looks in for a table named without one. After
  `set search_path =` the list offered a value in quotes that PostgreSQL
  reads as one schema with a strange name, and tables were no longer
  found. Now it lists your schemas, one at a time.
- **The question before a commit counts more.** On a connection that asks
  before it commits, rows loaded with `copy`, tables made with
  `create table ... as` and refreshed materialized views were left out of
  what the transaction did. They are counted now.
- **A result kept in a tab of its own no longer repeats a change after a
  restart.** **Open the Result in a Tab** keeps a result beside your
  script. After PlumeSQL was closed and opened again, showing that tab ran
  its statement again to get the rows. For a statement that changes data
  and returns rows, such as `insert ... returning`, that made the change a
  second time. Now such a tab waits and says why, and **Refresh** asks
  before it runs the statement.
- **Formatted columns follow a refresh.** A result that refreshes itself
  (`-- @refresh 5s`) brought new rows, but the columns written with
  `-- @format` and `-- @computed` still showed the values of the old ones.
  They are now calculated again each time.
- **A running psql shows the connection it is on.** When you went to a
  script on another connection and pressed the psql button in the toolbar,
  the tab of the psql already running took that connection's name and
  color, although it still worked on the first one. The same held for
  every command extension with a program running. The tab now keeps its own
  connection until the program ends.
- **Names keep their underscores in a connection's tooltip.** A name such as
  `orders_v2` in the description of a connection was shown as `ordersv2` in
  its tooltip.
- **No Write with Siri button over your SQL on macOS 27.** In the desktop
  app on macOS 27, a small button for Apple's writing help could appear
  beside the cursor when you stopped typing, or beside selected text.
  PlumeSQL already switched that help off, but macOS 27 showed the button
  anyway, now and then. Now PlumeSQL refuses the button itself, in the
  editor and in every other field of its window. Other apps are not
  affected.
- **On macOS, PlumeSQL comes back in front after Restart to Update.**
  In the desktop app on macOS, after an update was downloaded and you
  chose **Restart to Update**, the window closed and the new version
  started in the background, behind the windows of the other apps that
  were open. It looked as if PlumeSQL had not started; it was running,
  and a click on its icon in the Dock showed its window. Now the new
  version starts in front. The restart is done by the version you
  update from, so the update to 0.37.0 itself still starts in the
  background, and updates after it start in front.
