---
title: "Settings: Naming"
description: "Every Naming setting of PlumeSQL, with its key, default and values."
outline: [2, 3]
---

# Naming

7 settings, under **Settings > Naming** in the app. How settings work is in [Settings and keyboard](/guide/settings-and-keyboard).

### Case {#naming-case}

`naming.case`

The case of the names a database has and a script makes. The extensions that follow the naming convention read it: a check marks a name a script writes otherwise, a lens one the database has.

- **Default:** `snake_case`
- **Values:**
  - `snake_case`: Lower case words joined by `_`: `order_items`, which needs no quotes in SQL.
  - `camelCase`: `orderItems`, in quotes in every query, for a team whose ORM writes names so.
  - `PascalCase`: `OrderItems`, in quotes in every query.
  - `any`: Any case: none is checked.
- **Scope:** global or workspace
- **Since:** 0.36.0

### Letters {#naming-letters}

`naming.letters`

With `snake_case`, the letters a name is written in without quotes. PostgreSQL keeps both as lower case (`ORDER_ITEMS` is `order_items`), so this is how a script spells a name, never the name itself.

- **Default:** `lower`
- **Values:**
  - `lower`: `order_items`, as PostgreSQL's documentation writes names (and key words in capitals).
  - `upper`: `ORDER_ITEMS`, as the SQL standard and other databases do.
  - `any`: Either.
- **Scope:** global or workspace
- **Since:** 0.36.0

### Table names {#naming-tables}

`naming.tables`

Whether a table name is plural or singular, read by its last letter, an s (so `status` reads plural).

- **Default:** `any`
- **Values:**
  - `any`: Neither is checked.
  - `plural`: `orders`, `order_items`.
  - `singular`: `order`, `order_item`.
- **Scope:** global or workspace
- **Since:** 0.36.0

### Table prefix {#naming-prefix}

`naming.prefix`

A prefix every table name carries, such as `tbl_`; empty for none.

- **Default:** empty
- **Scope:** global or workspace
- **Since:** 0.36.0

### Key and index names {#naming-objectnames}

`naming.objectNames`

How the names of keys, constraints and indexes are made.

- **Default:** `postgresql`
- **Values:**
  - `postgresql`: The names PostgreSQL gives itself: `orders_pkey`, `orders_customer_id_fkey`, `orders_email_key`, `orders_created_at_idx`.
  - `template`: By the Key and index name template; a key or an index left without a name is marked too.
  - `any`: Not checked.
- **Scope:** global or workspace
- **Since:** 0.36.0

### Key and index name template {#naming-template}

`naming.template`

With Key and index names on `template`: `{table}`, `{columns}` (joined by `_`), `{kind}` (`pk`, `fk`, `uq`, `ck`, `ex`, `ix`) and `{suffix}` (`pkey`, `fkey`, `key`, `check`, `excl`, `idx`).

- **Default:** `{kind}_{table}_{columns}`
- **Scope:** global or workspace
- **Since:** 0.36.0

### Longest name {#naming-maxlength}

`naming.maxLength`

The longest name, in bytes. PostgreSQL keeps 63 and cuts a longer name with only a NOTICE, so two long names that start alike become one; a shorter limit marks longer names too.

- **Default:** `63`
- **Scope:** global or workspace
- **Since:** 0.36.0

From 1 to 63.
