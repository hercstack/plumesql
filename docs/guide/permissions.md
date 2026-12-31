---
outline: [2, 3]
title: "Permissions"
description: "See and change an object's owner and grants, row level security and triggers in PostgreSQL, with every change written as a script you read first."
---

# Permissions

The **Properties** tab shows who owns an object and who may do what with it. Change it there, and PlumeSQL writes the `alter`, `grant` and `revoke` statements for you.

Like the edits of a [table](./table-design), the changes wait in your pending changes. Nothing runs until you read the script and press **Run Changes**.

## Owner and grants

Click an object in [Objects](./objects) and open **Properties** (`Cmd+Shift+Y` / `Ctrl+Shift+Y`). Under **Owner and grants**, press **Edit Properties**: PlumeSQL reads the owner, the grants and the options from the database.

![Properties of a table: the owner, two roles with their privileges as buttons, Row security on, and a trigger set to Disabled](/media/db-object-grants.webp)

- **Owner** is a field that offers the server's roles.
- Each role has a row with the privileges as buttons. A lit one is granted. Press it to grant or revoke.
- **Add role** adds a row, with the first privilege of the table below already granted: `SELECT` on a table. Press it if you do not want it. Type `PUBLIC` for everybody.
- **Grant option** names the roles that may pass a privilege on.
- ↺ beside a row puts back what the database has.

| Object | Privileges |
|---|---|
| Table, view, materialized view, foreign table | `SELECT`, `INSERT`, `UPDATE`, `DELETE`, `TRUNCATE`, `REFERENCES`, `TRIGGER` |
| Sequence | `USAGE`, `SELECT`, `UPDATE` |
| Function, procedure | `EXECUTE` |
| Schema | `USAGE`, `CREATE` |
| Type | `USAGE` |

A press on `SELECT` and `UPDATE` in the row of a role `shop_clerk` writes:

```sql
grant select, update on table public.rental to shop_clerk;
```

### Other ways to write a grant

- **Script** in an object's menu has `grant` and `revoke` for it, as a script to fill in.
- The DDL of an object holds its grants, and a schema's DDL its default privileges.

These need [`schema.includePrivileges`](../reference/settings/snapshot#schema-includeprivileges), which is on.

### Privileges on columns

A grant on single columns, and one with a grant option, is written in a script:

```sql
grant select (customer_id, first_name) on customer to report_reader;
grant select on film to team_lead with grant option;
```

## Row level security

Row level security limits which rows a role sees and changes. A table has a switch for it, and policies that say the rule.

For a table, Properties has two switches under **Row security**:

| Switch | What it writes |
|---|---|
| **Row security** | `enable row level security`. With no policy, only the owner, superusers and roles that bypass it see a row |
| **Force** | `force row level security`. The policies then apply to the table's owner too |

The policies are listed under **Policies** when you expand the table in Objects, and they are part of its DDL. They are not edited in a form. Write one in a script:

```sql
create policy own_store on customer
  for select
  to store_clerk
  using (store_id = current_setting('app.store_id')::int);

alter table customer enable row level security;
```

To test a policy, take the role in your own tab, look, and go back:

```sql
begin;
set local role store_clerk;
set local app.store_id = '1';
select count(*) from customer;
rollback;
```

The extension [Row security](https://plumesql.com/extensions/row-security/) lists every table with its policies, and points at policies on a table where the switch is off.

## Triggers

Each trigger of a table has a row under **Triggers** in Properties, with its state:

| State | When it fires |
|---|---|
| **Enabled** | On ordinary changes, not on changes applied by replication |
| **Disabled** | Never |
| **Replica** | Only on changes applied by replication |
| **Always** | On both |

A disabled trigger stays disabled until you turn it on. To see what a trigger does, expand the table in Objects and open the trigger or its function.

## Views

A view has three options that are about access:

| Option | What it does |
|---|---|
| **Security barrier** | The view's own conditions run first, so that a function in the caller's `where` does not see rows the view hides |
| **Security invoker** | The tables under the view are read with the caller's privileges and policies, not the view owner's. PostgreSQL 15 and later |
| **Check option** | An insert or update through the view must give a row that the view shows. **Local** checks this view, **Cascaded** also the views under it |

## Functions

Properties of a function shows who **May run it**, and under **Security** whether it runs as the caller (**Invoker**) or as its owner (**Definer**).

A function that runs as its owner should fix its `search_path`, or a caller can make it use another object with the same name. When the setting is missing, **Add SET search_path** writes it. New functions can be run by `PUBLIC` in PostgreSQL. To limit one:

```sql
revoke execute on function rewards_report(integer, numeric) from public;
grant execute on function rewards_report(integer, numeric) to manager;
```

## Other options in the same place

The same **Edit Properties** reads more of an object: a sequence's step, bounds and next value (**Restart with**), an enum's values with **Add value**, and a schema's name. PostgreSQL cannot drop or reorder the values of an enum, and PlumeSQL says so before you run.

## Roles

Roles have a folder at the top of Objects, and a role's DDL shows its attributes and memberships. These extensions answer the questions about a whole server:

- [Role privileges](https://plumesql.com/extensions/role-privileges/): everything granted to a role, and its members.
- [Security review](https://plumesql.com/extensions/security-review/): a list of findings, with what to do.

## Settings

| Setting | Default | What it does |
|---|---|---|
| [`schema.includeRoles`](../reference/settings/snapshot#schema-includeroles) | `on` | The server's roles in the tree |
| [`schema.includeOwner`](../reference/settings/snapshot#schema-includeowner) | `on` | The owner in an object's DDL |
| [`schema.includePrivileges`](../reference/settings/snapshot#schema-includeprivileges) | `on` | Grants and default privileges in the DDL |

## Related

- [Table design](./table-design) - pending changes, the script and how it runs
- [Objects](./objects) - the tree and an object's menu
- [Routines](./routines) - functions, procedures and their properties
- [Safety](./safety) - keep a connection read-only, and what Production asks
