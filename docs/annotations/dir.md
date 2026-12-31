---
outline: [2, 3]
title: "@dir"
description: "Ask for a folder before an extension runs."
---

# @dir

Ask for a folder of the workspace before the extension runs. Its path becomes `{name}`.

| Kind of file | Works | Where the line goes |
|---|---|---|
| Script, `.sql` | no |  |
| [Query extension](../guide/writing-query-extensions), `.plumesql.sql` | **yes** | above the query, or above a button's statement |
| [Command extension](../guide/writing-command-extensions), `.plumesql.run` | **yes** | at the top of the file |
| [JavaScript extension](../guide/writing-grid-extensions), `.plumesql.js` | no |  |

## Syntax

```text
# @dir <name> ["<prompt>", "<default>"]
```

## Examples

```text
# @description Write every object's DDL into a folder
# @dir out Pick where the object tree goes
# @var tree={out}/{db}-objects
# @alert-on-success "Object tree finished", "The tree is in {tree}."
plumesql dump-tree --out={tree}
```

## Behavior

- The picker lists the workspace's folders, its root first.
- **New directory...** names one that does not exist yet. It is created only after you confirm it.
- Closing the picker, or saying no to the new folder, runs nothing.
- The rest is the same as for [`@file`](./file), and the names are shared with `@file` and [`@var`](./var).

## Related

- [`@file`](./file) - ask for a file
- [`@open-on-success`](./open-on-success) - open what the command wrote
