---
outline: [2, 3]
title: "@remember"
description: "Open a script's fields with the values it last ran with."
---

# @remember

Open the script's fields with what you gave them the last time, instead of their defaults.

| Kind of file | Works | Where the line goes |
|---|---|---|
| Script, `.sql` | **yes** | at the top of the file |
| [Query extension](../guide/writing-query-extensions), `.plumesql.sql` | no |  |
| [Command extension](../guide/writing-command-extensions), `.plumesql.run` | no |  |
| [JavaScript extension](../guide/writing-grid-extensions), `.plumesql.js` | no |  |

## Syntax

```text
-- @remember
-- @remember <parameter> [, <parameter> ...]
```

The line alone is for every field. With names, only for those.

## Examples

```sql
-- @face result
-- @remember status
-- @var search "Name contains", ""
-- @var status "Status", "active"
-- @choices status active, inactive, all
select customer_id, first_name, last_name
from customer
where last_name ilike '%' || $search || '%'
  and ($status = 'all' or activebool = ($status = 'active'))
order by last_name;
```

The status stays as you left it. The name is empty every time.

## Behavior

- A value is remembered when the script runs with it. What you only typed is not.
- **Reset** beside **Run** puts the script's own values back and forgets the remembered ones. It is there while a remembered field differs from them.
- The values are kept on your computer, for this workspace, as plain text. They are never written into the script, so nobody else gets them with the file.
- Values from a [`@link`](./link) go first, then the remembered ones, then [`@inputs`](./inputs) and the defaults in [`@var`](./var).
- With [`@face run`](./face) the script runs as it opens with the remembered values.
- A script without [`@face`](./face) has them filled in when it asks before the run.
- The fields of a [`@button`](./button) are not remembered.

Without the line, values stay while the script's tab is open, and after a restart. They are gone when you close the tab.

::: tip
Leave out a date that should follow the calendar. A remembered "today" is yesterday tomorrow.
:::

## Related

- [`@var`](./var) - the field and its default
- [`@inputs`](./inputs) - values written in the script, the same for everybody
- [A script as an application](../guide/script-applications)
