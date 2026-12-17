# Naming convention checks

Checks the names your scripts make against your naming convention while you write them: a table's, a column's, a key's, an index's, a view's, a function's. A dotted underline sits under a name that breaks it, its hover says why and what the convention writes, and the lightbulb (Ctrl+. or ⌘.) renames it where that is safe. Every mark is also a row in Problems.

It reads only the names a statement makes (CREATE, ADD COLUMN, ADD CONSTRAINT, RENAME TO), never a name a query only reads: renaming a table that exists is a migration, not an edit.

The **Naming convention marks** lens marks the names a database already has, on its diagrams and in its dictionary. This extension marks the names as they are written. Both read the same convention, yours, set once in **Settings ▸ Naming**.

## What it checks

| Check | Marks |
|---|---|
| `case` | A name not in the case of your convention: snake_case (the default), camelCase or PascalCase. Also a name written with capitals and no quotes, such as `CustomerName`: PostgreSQL keeps it as `customername`, so the words are lost. snake_case writes `customer_name`. And one in capitals alone, such as `ORDERS`: it is kept as `orders`, the name PostgreSQL shows back, and its documentation's convention writes key words in capitals and names in lower case, so the fix writes `orders`. Whoever writes names in capitals, as other databases do, sets Letters to `upper` (below). With Letters on `upper`, `orders` is the one marked, with **Write ORDERS**. |
| `table-names` | A table name that is not plural or not singular, or lacks the prefix, as your convention says. Off until it says one of them. Plural is read by the last letter, an s, as the lens reads it. |
| `object-names` | A key's, a constraint's or an index's name. By default, PostgreSQL's own names: `orders_pkey`, `orders_customer_id_fkey`, `orders_email_key`, `orders_email_check`, `orders_created_at_idx`. With a template, your names, and a key or an index left without a name too. |
| `length` (a warning past 63 bytes) | A name longer than the convention allows. PostgreSQL keeps the first 63 bytes of a name and cuts the rest with only a NOTICE, so two long names that start alike become one name. |
| `reserved-word` (a warning) | A name that is a PostgreSQL reserved word, such as `"user"` or `"order"`: every query must write it in double quotes. |

## When it renames

The rename changes only the spot that makes the name, so the lightbulb offers it only when the script writes that name nowhere else. When it does, the mark stays and its hover says how many more times the script writes it: rename every use together.

An unnamed key or index gets a name only with a template: the fix writes `constraint pk_orders_id ` before PRIMARY KEY, or the index's name after CREATE INDEX.

## Your naming convention

The convention is PlumeSQL's own setting, not this extension's: **Settings ▸ Naming**, also shown and set in this extension's page, under Settings. The Naming convention marks lens and any other extension that follows it read the same values.

| Setting | Default | What it does |
|---|---|---|
| Case | `snake_case` | `snake_case`, `camelCase`, `PascalCase`, or `any`, which checks none. |
| Letters | `lower` | With snake_case, the letters names are written in without quotes. `lower`: `order_items`, as PostgreSQL's documentation writes them. `upper`: `ORDER_ITEMS`, as the SQL standard and other databases do. `any`: either. PostgreSQL keeps both as `order_items`, so a name written in the other letters gets a Write fix that changes only its spelling, and every fix writes names in these letters. |
| Table names | `any` | `plural` or `singular`; `any` checks neither. |
| Table prefix | empty | A prefix every table name carries (`tbl_`); empty for none. |
| Key and index names | `postgresql` | `postgresql`: PostgreSQL's own names. `template`: the template below. `any`: not checked. |
| Key and index name template | `{kind}_{table}_{columns}` | `{table}`, `{columns}` (joined by `_`), `{kind}` (`pk`, `fk`, `uq`, `ck`, `ex`, `ix`) and `{suffix}` (`pkey`, `fkey`, `key`, `check`, `excl`, `idx`). |
| Longest name | `63` | In bytes. A shorter limit marks longer names too. |

In the Workspace settings they hold for one workspace, and a team that commits its workspace settings shares its convention.

## When the mark is meant

- **For one query or one file:** the lightbulb offers *Allow naming-checks/case in This Query* and *in This File*, which write a `-- @allow naming-checks/case` line.
- **Everywhere:** Settings, Checks, where each check has its own checkbox.

Needs PlumeSQL 0.36.0 or later.
