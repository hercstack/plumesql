# Search matches

See where a search found its words: every place they stand in a text column is marked, as Find marks it in the editor.

![A search for ada in customers, films and actors: the letters ADA marked in every name and e-mail that holds them](media/search-matches.webp)

One field searches customers, films and actors, and the marks show why each row is in the result.

## What it is for

- **A search over several columns**: was it the name or the e-mail that matched?
- **A long text**: where in the description the word is.
- **A script with fields**: type another word, run, and the marks follow.

## Try it

In the [dvdrental](https://neon.com/postgresql/postgresql-getting-started/postgresql-sample-database) sample database, or in Pagila:

```sql
-- @extension search-matches
-- @var words "Find"
select title, description
from film
where title ilike '%' || $words || '%' or description ilike '%' || $words || '%'
order by title;
```

PlumeSQL asks for **Find** when the query runs, and marks what you typed. The query needs a parameter: a word written into the query itself is not marked.

## Settings

| Setting | `@inputs` key | Default | What it does |
|---|---|---|---|
| Parameters | `parameters` | every one | The fields whose values are marked, as a comma list |
| Columns | `columns` | every text column | The columns to mark in, as a comma list |

A query with more fields than the search one names it, so the others are not marked:

```sql
-- @extension search-matches
-- @inputs parameters=search
-- @var search "Name contains", ""
-- @var status "Status", "active"
```

## Good to know

- Upper and lower case do not matter, as in `ilike`.
- What you typed is marked as plain text. `%` and `_` are not wildcards here, so a row found only through one has no mark.
- The text as a whole is looked for: `mary smith` marks those two words together, not each of them.
- Only text columns are marked. A column that another format shapes keeps that format.
- A copy or an export has the value as it is, without the marks.
- For one column and one line in the script, `-- @format name = fmt.mark(value, ctx.params.words)` does the same with nothing to install.
- To color whole cells that meet a condition, use **Highlight**.

## Requirements

PostgreSQL 13 or newer and PlumeSQL 0.38.0 or newer. Runs in the grid alone; nothing is sent to the server.
