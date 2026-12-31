---
outline: [2, 3]
title: "@ask"
description: "Always ask for the inputs, even when all of them have an answer."
---

# @ask

Open the input form every time, even when every input has an answer. The form is filled in, and you confirm or change it.

| Kind of file | Works | Where the line goes |
|---|---|---|
| Script, `.sql` | **yes** | above a statement, or in the file's header for all of them |
| [Query extension](../guide/writing-query-extensions), `.plumesql.sql` | **yes** | above the query, not above a button's statement |
| [Command extension](../guide/writing-command-extensions), `.plumesql.run` | no |  |
| [JavaScript extension](../guide/writing-grid-extensions), `.plumesql.js` | its own | another meaning: `// @ask first`, `missing`, `never` or `always` says when its views ask |

## Syntax

```text
-- @ask [<key> [, <key> ...]]
```

## Examples

```sql
-- @inputs $store=1, $since='2022-06-01'
-- @ask $since
select r.rental_id, r.rental_date
from rental r
join inventory i on i.inventory_id = r.inventory_id
where i.store_id = $store and r.rental_date > $since;
```

Only `$since` is asked, with 2022-06-01 filled in. The store is always 1.

## Behavior

- Without a key, every input is asked.
- The answers filled in come from [`@inputs`](./inputs), from your last run and from the defaults.
- Above a query it is for that query; in the header for the whole file. A query's own line wins.
- `@ask` and [`@noask`](./noask) in the same place contradict each other and are reported.

## Related

- [`@inputs`](./inputs), [`@noask`](./noask)
- [Parameters](../guide/parameters)
