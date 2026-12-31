---
outline: [2, 3]
title: "PL/V8 and PL/Python"
description: "Write PostgreSQL functions in JavaScript and Python: each body in its own language, the SQL in its strings completed from your database, checks before the function is created, and a server to try it on."
---

# PL/V8 and PL/Python

PostgreSQL runs functions written in JavaScript, with PL/V8, and in Python, with PL/Python. The editor treats such a body as its own language, and the queries inside its strings as SQL.

<TourVideo name="pl-languages" />

Everything in [Functions and procedures](./routines) works here too: **Edit Function**, **Add Call**, **Add Test** and the properties.

## What you need

Write `language plv8` or `language plpython3u`. The server must have the language:

```sql
create extension if not exists plv8;
create extension if not exists plpython3u;
```

When the connection's server does not have it, the language is marked, and **Quick Fix** writes the `create extension` line above the function. A name that is close, such as `plpython3`, gets **Change to plpython3u**.

`plpython3u` is an untrusted language: only a superuser may create functions in it. Many hosted databases do not offer it.

### Try PL/Python on a local server

In **System**, **Get a server** makes a PostgreSQL server in Docker. Tick **With PL/Python**, and its script installs the language and creates the extension. You read the script before it runs. See [System](./system).

## JavaScript with PL/V8

```sql
create or replace function film_titles(p_rating text)
returns setof text
language plv8
stable
as $$
const films = plv8.execute(
    'select title from film where rating::text = $1 order by title',
    [p_rating]
);
for (const f of films) {
    plv8.return_next(f.title);
}
$$;
```

- `plv8.` lists its functions: `execute`, `prepare`, `elog`, `return_next` and the others, with their signatures.
- Parameters have the types they get from SQL: `integer` is a number, `bigint` a BigInt, `text` a string.
- A trigger's `NEW`, `OLD` and `TG_` names are known.
- What only a browser has, such as `document`, is not offered.

## Python with PL/Python

```sql
create or replace function average_length(p_rating text)
returns numeric
language plpython3u
stable
as $$
from statistics import mean

plan = plpy.prepare("select length from film where rating::text = $1", ["text"])
rows = plpy.execute(plan, [p_rating])
return mean(r["length"] for r in rows)
$$;
```

- `plpy.` lists its functions. After a dot, a result, a plan, a string or a module lists what it has.
- `import` completes the standard library, and `from statistics import` its names.
- Parameters have their Python types: `numeric` is a `Decimal`.
- A trigger's `TD` keys are known.
- Signatures and hovers show Python's own documentation.

![The functions of plpy, listed inside a PL/Python body](/media/editor-plpython-plpy.webp)

## The SQL inside the strings

A string given to `execute`, `prepare` or `cursor` is SQL again. It is drawn as SQL, tables and columns are completed from the connection, and hovers work.

![A column completed inside a query string of a PL/V8 function](/media/editor-plv8-sql-completion.webp)

The rows of a query are known too. After the query above, `films[0].` lists `title`, and in Python `r["` lists `length`.

## What is checked

| Marked | Example |
|---|---|
| A syntax error | A missing bracket, or an indent Python does not expect |
| A function the language does not have | `plv8.exeute` |
| An error in a query | A table or column that does not exist |
| A column the row does not have | `NEW.titel`, with **Change to title** |
| A variable or parameter never read | A variable declared on a line of its own has a fix that removes it |
| A volatility the body does not keep | `immutable` over a body that reads a table, `stable` over one that calls `Math.random()` |

A PL/V8 body that reads a missing column gives `undefined` without an error when it runs, so the check is the first place you see it.

## Move around

`F12`, `Shift+F12` and `F2` work on the names of the body. A parameter is renamed in the function's head too. `F12` on `plv8.execute` or `plpy.execute` opens its declaration, read only.

The Outline lists the parameters, inner functions, queries, messages and returns.

## Limits

- **Format** lays out the SQL around the body and leaves the body as it is.
- Python packages that are not in the standard library are not completed.
- A query built from pieces of strings is not read.

## Related

- [Functions and procedures](./routines) - edit, call and test
- [Live checks](./checks) - what is marked in SQL
- [System](./system) - make a local server
- [Installed PostgreSQL extensions](./postgresql-extensions) - what a server has
