---
outline: [2, 3]
title: "Functions and Procedures"
description: "Edit a function in a script of its own, write PL/pgSQL with whole blocks from the list, call it, test it, compare it with the database, and change its properties. What is checked in the body."
---

# Functions and Procedures

Open a function, change it, call it and test it in one script. The editor reads the body as code: it completes, checks and outlines it, in SQL, PL/pgSQL, JavaScript and Python.

## Edit a function

<TourVideo name="edit-function" />

Right-click a function in **Objects** and choose **Edit Function**, or **Edit Procedure**. Its `create or replace` opens in a new script, as the database has it.

Any script with one `create function` or `create procedure` is treated the same, a file from your repository too. A script with two of them is an ordinary script.

A second toolbar shows which function the script makes and on which connection, with four commands. They are also in the right-click menu, under **Function** or **Procedure**.

| Command | What it does |
|---|---|
| **Add Call** | Writes a call below the function |
| **Add Test** | Writes a test below the function |
| **Compare with Database** | Shows your version beside the one the database has. Layout and letter case are not differences. |
| **Open DDL** | Opens the function's definition as the database has it |

Run runs the whole script: the function, then your calls and tests. When someone else changed the function in the database since you opened it with **Edit Function**, or since you last ran the script, PlumeSQL asks before it replaces their change. A file you have not run yet is not checked: use **Compare with Database** first.

## Write the body

<TourVideo name="plpgsql" />

In a PL/pgSQL body, type the first word of a statement and the list has the whole block before the plain word. `if` offers:

- `if ... then ... end if;`
- the same with `elsif` and `else`
- `if not exists (select ...) then raise exception ...`
- `if not found then raise exception ...`

![The blocks offered after typing if in a DO block](/media/editor-plpgsql-blocks.webp)

There are forms for each kind of loop, `case`, `begin ... exception`, `raise`, `execute format(...)`, `return query`, `insert ... returning ... into`, `get diagnostics`, cursors and `assert`.

- Variables and parameters are completed.
- The columns of a record are known: after `for r in select title, rating from film loop`, `r.` lists `title` and `rating`.
- In a trigger function, `new.` and `old.` list the columns of the trigger's table. The trigger is found in the script or in the database.
- A hover explains a word as PL/pgSQL. `begin` starts a block there, not a transaction.

At the start of a script, the completion list has ready forms for a function in SQL or PL/pgSQL, one that returns a table, a procedure and a trigger function.

```sql
create or replace function films_with_rating(p_rating mpaa_rating)
returns table (film_id int, title text)
language plpgsql
stable
as $$
begin
    return query
    select f.film_id::int, f.title::text
    from film f
    where f.rating = p_rating;
end;
$$;
```

## Checks in the body

These are marked as you type, before the function is created:

| Marked | Quick Fix |
|---|---|
| A variable or parameter never used, or a variable set and never read | **Remove unused variable …**, for a variable never used |
| Code that is never reached | |
| A function that can end without `return` | |
| A field the record does not have, such as `new.titel` | **Change to title** |
| A misspelled variable | The names that read like it |
| SQL with a name that does not exist | As in any [statement](./checks#fixes-for-the-server-s-errors) |
| A volatility that does not fit the body | **Declare STABLE** |

PostgreSQL itself reports several of these only when the function runs.

## Change the signature

Rename a parameter, change the result type or remove a default, and PostgreSQL refuses `create or replace`. Change the parameters' types, and it makes a second function beside the first.

The script says so while you type: the function's name is underlined and the toolbar gives the reason. **Write DROP and CREATE**, in the toolbar or in **Quick Fix**, writes the way out: a `drop` and a `create` in one transaction, with the owner, the grants and the comment put back. When the change would make a second function, the button is **Replace It** and writes the same. You read it and run it. If you run the script without it, PlumeSQL asks first.

## Call it

**Add Call** writes a call below the function. The run asks for its parameters in a [form](./parameters), each by its name, defaults filled in.

```sql
-- @var $1 "Rating"
-- @help $1 mpaa_rating
select * from public.films_with_rating($1);
```

When the body writes data, the call is put between `begin` and `rollback`. You see what it returns, and nothing is kept. Delete the two lines to keep the change. A procedure that commits cannot run inside a transaction, so its call is written without them, and a comment says that what it writes is kept.

Each **Add Call** adds one more, so you can keep a call for each case.

## Test it

**Add Test** writes a `do` block that calls the function and checks what it returns. For the function above:

```sql
do $$
begin
    -- ARRANGE

    -- ACT
    create temp table _result on commit drop as
    select * from public.films_with_rating(p_rating => null);

    -- ASSERT
    assert (select count(*) from _result) = null, 'films_with_rating() returned ' || (select count(*) from _result) || ' rows';
    assert (select title from _result where film_id = null) = null, 'films_with_rating(): wrong title for the film_id asked';
    -- rollback;  -- with a row uncommented above: nothing the test wrote is kept
end $$;
```

1. Replace each `null` with the value you expect. Until you do, the test fails.
2. Under `ARRANGE`, uncomment the rows your test needs. PlumeSQL writes a sample row for each table the body uses, parents first. Uncomment the `rollback` at the end of the block with them, or the rows are kept.
3. Run. A failed `assert` is an error, with the value that came back.

When the function writes, the `rollback` at the end is active, so nothing of the test stays. The test is run each time you run the script.

![A test below the function, with the first expected value selected](/media/editor-add-test.webp)

The shape follows the result: one value, a set of rows, a record field by field, or a procedure's `out` parameters. A trigger function is not called directly, so it gets no test.

## Properties

With the function's script open, the **Properties** tab (`Cmd+Shift+Y` / `Ctrl+Shift+Y`) has its volatility, parallel safety, cost, rows, security, settings, comment, owner and grants.

A change there is written into the script. Volatility changes the word in the `create`; a comment, an owner or a grant is added below it as a statement of its own. Nothing runs until you run the script.

## Functions in the object tree

Each function in **Objects** shows its language. The tab's menu has **Show Language**, which puts the language first, and **Group Routines by Language**, which makes a folder of each. Functions in `c` and `internal` are left out of the tree until you choose them in the **Object filter**.

## Limits

- SQL built from strings at run time cannot be checked.
- Rows a function reads through `execute` have no known columns.

## Related

- [PL/V8 and PL/Python](./procedural-languages) - JavaScript and Python in a body
- [Run parameters](./parameters) - the form of a call
- [Live checks](./checks) - volatility, `security definer`, SQL bodies
- [Objects](./objects) - the tree and its menus
- [Compare](./compare) - the comparison view
