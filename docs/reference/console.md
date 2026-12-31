---
outline: [2, 3]
title: "Console"
description: "Reference of the PlumeSQL Console: its messages, and the line under it where you type JavaScript and psql commands about results, objects, diagrams and settings."
---

# Console

The Console is the place for every message of PlumeSQL. The line under it takes commands: JavaScript about what is on the screen, and the backslash commands of `psql`. Use it to work with a result, look up an object or change a setting without the mouse.

Open it with `Cmd+Shift+U` / `Ctrl+Shift+U`, then type in the line at the bottom.

![The Console: a line that filters a result, its answer as a table, and the same table opened in a tab](/media/results-console-tables.webp)

## First examples

```js
results.length                                       // how many rows are loaded
results.filter(r => Number(r.amount) > 10)           // some of them, as a table
results.map(r => r.email).join("\n")                 // one column as text
db.tables.film                                       // the create table of film
db.tables.film.usedBy                                // what uses it
settings.editor.fontSize = 14                        // change a setting
\dt                                                  // the tables, as in psql
help                                                 // what else there is
```

Values of a result are text, as the server sent them. Use `Number(...)` to calculate. A `null` is `null`.

## The line

| Key | What it does |
|---|---|
| `Enter` | Runs the line |
| `Shift+Enter` | Starts another line, for a script |
| `Up`, `Down` | The lines you ran before: the last 100, for each workspace |
| `Ctrl+Space` | Opens completion |
| `Tab` | Takes the suggestion |
| `Escape` | Closes completion |
| `F12` | Shows how a member is declared |

Completion knows your columns, your tables and your extensions, so you rarely have to write a name yourself.

### Several lines

Paste a script, or write one with `Shift+Enter`. It runs one statement at a time, each with its own answer. The first one that fails stops the rest.

```js
const late = results.filter(r => r.return_date === null)
late.length
copy(late)
```

A name that you declare with `const` stays until the page is loaded again. `$_` is the value of the last line. `await` works.

### Tables in the answer

A list of rows prints as a table with its first 50 rows. **Open in New Tab** opens it as a grid of its own, with up to 100,000 rows. That grid is a picture of the moment: nothing runs again.

## help

`help` lists everything. Each part has a page of its own, such as `help.results`, `help.results.grid` or `help.diagram.cards`. The same text is in **Help > Console Reference**, where a button puts an example in the line.

## The names you can use

| Name | What it is |
|---|---|
| `results`, `rows` | The rows of the result on the screen |
| `tab` | The tab in front |
| `connection`, `conn` | Its connection |
| `outline` | The statements of its script |
| `db` | The objects of the database |
| `diagram` | The diagram in front |
| `extensions` | Your extensions |
| `settings` | All settings |
| `layout` | Where the views are |
| `log` | The messages of the Console |
| `commands` | The commands of the command palette |
| `connect(...)` | Makes a connection |
| `copy(x)` | Copies a value |
| `clear()` | Empties the Console |
| `$_` | The value of the last line |

One rule helps to guess the rest: a name without brackets shows something, and a name with brackets does something. `db.tables.film` shows, `db.tables.film.copy()` copies.

## results

The rows of the result, as an array. Everything that JavaScript can do with an array works on them.

| | |
|---|---|
| `results[0]`, `results[0].title` | A row, a value |
| `results.first`, `results.middle`, `results.last` | One row |
| `results.length` | The rows that are loaded, at most the first 5,000 |
| `results.count` | The rows that are stored |
| `results.total` | The rows that the statement returned |
| `await results.fetch(from, n)` | Reads more rows, from any place |
| `results.columns.title` | Facts about a column: `name`, `type`, `editable` |
| `results.copy()`, `results.save()` | Copies the rows, or saves them to a file (desktop app) |
| `results[i].reveal()` | Goes to the row in the grid |
| `results.rules` | Which extension formats which column |

::: info Only loaded rows
`filter`, `map` and `slice` see the loaded rows only. To search a whole result of any size, filter the grid:

```js
results.grid.filter(results.columns.title.contains("love"))
```
:::

### results.grid

| | |
|---|---|
| `filter(...)` | Filters by one or more columns. With nothing inside, removes the filter |
| `filters`, `count` | The filters, and the rows that are left |
| `hide(column)`, `show(column)` | Hides and shows columns |
| `reveal(i)`, `select()` | Goes to a row, selects all |
| `copy()`, `save()` | Copies or saves what the grid shows |

A column has `contains(x)`, `eq(x)`, `isNull()` and `notNull()` for the filter:

```js
results.grid.filter(results.columns.rating.eq("PG"), results.columns.length.notNull())
```

### results.all and results.sheets

After a script with several results, `results.all` lists them. Compare the rows of two:

```js
const second = await results.all[1].read()
results.filter(r => second.some(s => s.film_id === r.film_id))
```

In an Excel file, `results.sheets` does the same for its sheets.

## db

The objects of the database, by name. They come from what PlumeSQL has read, so nothing is sent to the server.

| | |
|---|---|
| `db.tables`, `db.views`, `db.functions` | Lists |
| `db.public` | Everything in a schema |
| `db.tables.film` | One object. It prints its SQL |
| `.columns`, `.comment`, `.facts` | About it |
| `.usedBy`, `.deps` | What uses it, and what it needs |
| `.copy()`, `.reveal()`, `.browse()` | Copies its SQL, shows it in the tree, opens its rows |
| `.script.select`, `.script.insert`, `.script.drop` | A statement for it. Add `.script()` to open it in a tab |
| `.insert(rows)` | Opens **Paste Rows** with these rows |
| `.edit` | Changes of a table, such as `.edit.addColumn("note", "text")` |
| `db.newTable(rows, "name")` | Proposes a table for these rows |
| `db.tags` | The tags in comments, such as `@owner: sales` |

Changes made with `edit` are pending. Nothing runs until you review them. Pasting shows its SQL before it writes.

```js
db.tables.filter(t => !t.comment)          // tables without a comment
db.tables.film.script.insert.script()      // an insert for film, in a new tab
```

## tab, connection and outline

| | |
|---|---|
| `tab.name`, `tab.path`, `tab.dirty` | About the tab |
| `tab.run()`, `tab.save()`, `tab.copy()` | Runs, saves, copies the script |
| `connection.state`, `connection.tx` | Connected or not, and the state of the transaction |
| `connection.serverVersion`, `connection.pid`, `connection.searchPath` | About the session |
| `connection.connect()`, `connection.disconnect()` | Opens and ends the session |
| `connection.commit()`, `connection.rollback()` | Ends the transaction |
| `connection.url` | Its address, without the password |
| `connection.pending` | Changes that wait for your review |
| `outline[0].text`, `outline[0].tables` | A statement, and the tables in it |
| `outline[0].run()`, `outline[0].select()` | Runs it, selects it |

Which statements of a script change something:

```js
outline.filter(s => s.kind !== "read")
```

## connect

```js
connect()
connect("postgres://app@127.0.0.1:5432/pagila")
connect("postgres://app@127.0.0.1:5432/pagila", { name: "pagila", save: "vault" })
```

PlumeSQL asks for what is missing. The password goes into a masked box, and a password in a URL is shown as `***` in the Console and in the history.

| Option | Values |
|---|---|
| `name` | The name of the connection |
| `save` | `"vault"`, `"env"` (a line in the `.env` file of the folder, with the password as plain text) or `"none"` |
| `test` | `false` saves without connecting |
| `open` | `false` opens no script |

## settings

```js
settings.editor.fontSize                  // the value that counts now
settings.editor.fontSize = 14             // writes it for this workspace
settings.global.editor.fontSize = 14      // for all your work
delete settings.workspace.editor.fontSize // removes it
settings.find("font")                     // settings with this word
settings.changed()                        // those you changed
```

A value that a setting does not take is refused. See [Settings](./settings/).

## layout and commands

```js
layout                          // where each view is
layout.search.toPanel()         // toLeft(), toRight(), toPanel()
layout.reset()                  // everything back

commands.find("terminal")       // commands with this word
commands.newTerminal()          // runs one
```

## extensions

| | |
|---|---|
| `extensions` | All of them, as a table |
| `extensions.<name>.run()` | Runs one. For one whose name is a plain word, `psql()` is enough |
| `extensions.<name>.explain()` | Why it does or does not apply to this result |
| `extensions.<name>.open()` | Opens its file |
| `extensions.running` | What runs now |
| `extensions.<name>.kill()` | Stops its views, when one uses too much memory |
| `await extensions.reload()` | Reads all files again |

## diagram

With a diagram in front, `diagram` reads and changes it. Each change is one step of **Undo**.

```js
diagram.new("rentals", db.tables.film, db.tables.rental)   // a new diagram with two tables
diagram.add(db.tables.customer)                            // one more
diagram.cards.rental.look({ fill: "#3a3a3a" })             // its color
diagram.insert.note("Late rentals start here")             // a note
diagram.layout()                                           // arrange
diagram.copyAs.svg()                                       // to the clipboard
```

`help.diagram` has the rest: cards, notes, areas, lines and styles. See [Diagrams](../guide/diagrams).

## log

```js
log                       // the last 50 messages
log.errors                // the errors
log.find("timeout")       // messages with this word
log.errors.dismiss()      // set them aside
```

`console.log(...)`, `console.table(rows)` and `console.error(...)` write a message of your own.

## psql commands

Type them as in `psql`. The answer comes from what PlumeSQL has read, not from the server.

| Command | What it shows |
|---|---|
| `\d` | Tables, views and sequences |
| `\d film` | The SQL of one of them |
| `\dt`, `\dv`, `\dm`, `\di`, `\ds`, `\dE` | Tables, views, materialized views, indexes, sequences, foreign tables |
| `\df`, `\dT` | Functions, types |
| `\dn`, `\dx`, `\du` | Schemas, extensions, roles |
| `\sf name`, `\sv name` | The source of a function or a view |
| `\conninfo` | The connection |
| `\?` | This list |

Add a pattern to a list: `\dt public.f*`. Owners and sizes are not in the answer. For the real `psql`, see [psql](../guide/psql).

## Messages

- An error opens the Console. Other messages show for a few seconds in a corner.
- The badge on its button counts the errors you have not seen.
- Many messages have a button for the next step, such as **Undo** or **Edit connection**. It works after a restart too, where that is still possible.
- The field at the top filters by text, and beside it you choose **Errors** or a source.
- Messages are kept in a file for each workspace.

## Limits

- The line works with PlumeSQL, not with the web page under it. `window`, `document` and `fetch` are not there.
- It does not send SQL that you type. Write SQL in a script and run it there.
- Passwords cannot be read from it.

## Settings

| Setting | Default | What it does |
|---|---|---|
| [`log.onError`](./settings/console#log-onerror) | `open` | What a new error does |
| [`log.onInfo`](./settings/console#log-oninfo) | `notification` | What other news does |
| [`log.flash`](./settings/console#log-flash) | `3` | Seconds that a message stays in the corner |
| [`log.tableRows`](./settings/console#log-tablerows) | `50` | Rows of a table shown at first |
| [`log.rotateSize`](./settings/console#log-rotatesize) | `512 KB` | The size of the file |

## Related

- [Results in the Console](../guide/result-console) - working with rows, step by step
- [psql](../guide/psql) - psql in the editor and in the terminal
- [Settings: Console](./settings/console) - all its settings
- [Diagrams](../guide/diagrams) - what `diagram` changes
