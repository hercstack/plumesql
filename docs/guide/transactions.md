---
outline: [2, 3]
title: "Transactions"
description: "How sessions and transactions work in PlumeSQL: one session per tab, begin, commit and rollback, failed transactions, the question before a commit, and the record of changes."
---

# Transactions

Each script tab has its own session on the server. A transaction you open in a tab stays open between runs, and the toolbar shows it until you commit or roll back.

## One session per tab

A tab connects when you run something in it for the first time. From then on it keeps that session, as `psql` does. Between runs it remembers:

- an open transaction
- temporary tables
- what you changed with `set`
- prepared statements and advisory locks

Two tabs on the same connection are two sessions. They do not see each other's uncommitted changes, and one can wait for a lock of the other. This is a good way to try locking:

```sql
-- tab 1
begin;
update film set rental_rate = 4.99 where film_id = 1;

-- tab 2: waits until tab 1 commits or rolls back
update film set rental_rate = 2.99 where film_id = 1;
```

## Without begin, every statement is saved at once

PlumeSQL does what PostgreSQL does. A statement outside `begin` is a transaction of its own and is committed when it succeeds. There is no "manual commit" mode to switch on.

A script runs statement by statement. If the third of five statements fails, the first two stay done and the last two do not run. To get all or nothing, write the transaction:

```sql
begin;
update customer set activebool = false where customer_id = 42;
delete from payment where customer_id = 42;
commit;
```

Because there is no hidden transaction around your script, `vacuum`, `create database` and `create index concurrently` work in it.

## An open transaction

Run `begin;` and the toolbar of the tab shows **tx**, with two buttons beside it.

![The toolbar with an open transaction: an amber tx mark, then Commit and Rollback](/media/app-tx-commit-rollback.webp)

- **Commit** runs `commit` on this tab's session.
- **Rollback** runs `rollback`.

They run beside your results, so the rows you are looking at stay. Your own `commit;` in the script does the same. The command palette has **Commit Transaction** and **Rollback Transaction**.

**Properties** shows how long the transaction has been open and what it has changed so far.

Row buttons and edits in a result run in the same session. After `begin;` you can roll them back too.

::: tip Leave no transaction open
An open transaction keeps its locks, and it keeps `vacuum` from cleaning up. Set `idle_in_transaction_session_timeout` for a connection, and the server ends a forgotten one. See [Session settings](./connections#session-settings).
:::

## A failed transaction

When a statement in a transaction fails, PostgreSQL refuses everything after it until you roll back. The mark changes to **tx failed** and only **Rollback** is left.

![The toolbar with a failed transaction: a red tx failed mark and a red Rollback button](/media/app-tx-failed.webp)

To go back only a part of the way, use savepoints:

```sql
begin;
insert into rental (rental_date, inventory_id, customer_id, staff_id)
values (now(), 1, 1, 1);
savepoint before_payment;
-- something here fails
rollback to savepoint before_payment;
commit;
```

## The question before a commit

Before the commit of an open transaction PlumeSQL asks once, and says what the transaction has done since `begin`: changes of structure, changes of data and how many rows. The numbers are the ones PostgreSQL reported.

It does not ask when the transaction changed nothing. `end` counts as a commit. `commit prepared` does not.

::: warning When it does not ask
- `begin` and `commit` are in the same run. The question is for a transaction that was open before the run.
- The transaction has only `cluster` commands. They rewrite a table and change none of its rows, so they are not counted. The record of changes does not have them either.

After `rollback to savepoint`, the numbers still include what was undone, so they can be too high.
:::

To turn the question off, set **Confirm commit** in a connection or a group, or [`connection.confirmCommit`](../reference/settings/connections#connection-confirmcommit) for all.

## The record of changes

PlumeSQL writes what you changed to the Console: which script, which connection, how much, and the SQL. By default it records runs in an open transaction. The **Production** group records every run that changed something.

The Console is kept in a file for each workspace, so you can read it days later. Reads are never recorded there.

| **Log structure and data changes** | Records |
|---|---|
| **Under transaction** (default) | Runs inside an open transaction |
| **Always** | Every run that changed something |
| **Off** | Nothing |

## When a session ends

A session ends when you close its tab or the window, choose **Disconnect**, or give the tab another connection. It also ends when the computer sleeps for more than a few minutes. PostgreSQL then rolls back an open transaction and drops the temporary tables.

When you close the tab, choose **Disconnect** or choose another connection, PlumeSQL asks first if there is something to lose. It names the open transaction and the temporary tables.

When you close many tabs at once, one question names every tab with something to lose. The desktop app asks the same when you quit it or close its window, choose **Restart to Update**, or open another folder in the window.

::: warning In a browser
When PlumeSQL runs in a browser, closing the browser's tab does not ask, and open transactions are rolled back. Commit first.
:::

If the server closes the connection, the next run opens a new session, and PlumeSQL says that the old one is gone with its settings and temporary tables.

## See what is not committed yet

A table you create in an open transaction is in the **Objects** tab and in completion at once, in the tab that made it. The same is true for a temporary table. After a rollback it is gone from both. See [Objects](./objects).

## Settings

| Setting | Default | What it does |
|---|---|---|
| [`connection.confirmCommit`](../reference/settings/connections#connection-confirmcommit) | `on` | Asks before a commit, with what it will save |
| [`connection.logChanges`](../reference/settings/connections#connection-logchanges) | `tx` | Records changes in the Console |
| [`connection.idleTransactionTimeout`](../reference/settings/connections#connection-idletransactiontimeout) | empty | The server ends a transaction that is idle for this long |
| [`connection.statementTimeout`](../reference/settings/connections#connection-statementtimeout) | empty | The server cancels a statement that runs for this long |

A group or a connection can have its own value for each.

## Related

- [Running Scripts](./running-scripts) - what runs, and in which order
- [Safety](./safety) - questions before a change is sent
- [Editing Data](./editing-data) - edits in a result
- [Connections](./connections) - session settings of a connection
