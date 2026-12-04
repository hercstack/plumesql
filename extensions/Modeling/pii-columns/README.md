# Personal data columns

Puts a violet **PII** mark on columns that hold personal data: columns whose comment carries a `@pii` tag, and columns whose names contain a word such as `email` or `phone`.

![The shop schema's diagram: customers carries a violet PII 4 badge and its email, first_name, last_name and phone columns a PII mark. The pointer rests on a mark; then customers is chosen and Properties lists the four columns under Findings, email as tagged and the others by their names](media/pii-columns.webp)

The shop's diagram with this lens on: `customers.email` has a `@pii` tag in its comment; `first_name`, `last_name` and `phone` are marked by their names. The badge **PII 4** on the card counts them. Pointing at a mark shows its text; choosing the card shows every mark on it under **Findings** in Properties.

## What it marks

- **A tagged column.** A column whose comment ends with tag lines and one of them is `@pii:`, with or without a value after the colon: **PII**, with the text *Tagged personal data* and the value.
- **A column by its name**, unless `tagOnly` is `yes`. A column whose name contains one of the words of the `patterns` option anywhere, in any case (`Email` and `EMAIL` contain `email`): **PII**, with the text naming the word. A word matches inside a longer name: `address` marks `ip_address`, and `ssn` marks `classname`. Change the list when it marks what is not personal data.
- **The table or view.** A badge **PII** with the number of its marked columns.

Columns of tables, views, materialized views and foreign tables are checked.

Tag a column in its comment, as the last line:

```sql
comment on column shop.customers.email is 'Where the receipts go.

@pii: email';
```

## Where the marks show

- **On a diagram's cards**, while the diagram's **Show ▸ Lens Marks** is checked: a badge in the card's header, a mark at the end of a column's line, a tint over the card.
- **In a Database Dictionary's preview**, when the dictionary is bound to a connection and its right click's **Lens Marks** is checked: a badge beside an object's comment and in a column's cell.
- **In the Objects tab**, after an object's name, while the tab's menu has **Lens Marks** checked.
- **In Properties**, on the object's page, under **Findings**: every mark on the object and its columns, each with its text and the name of the lens that made it.

Point at a badge or a mark to read its text. In the Objects tab and a dictionary's preview, a mark with no badge (a tint) shows as a dot, ●. The lens runs over every object of the connection; PostgreSQL's own schemas (`pg_catalog`, `information_schema` and the other `pg_` schemas) and the internal schemas of TimescaleDB, Citus and PostGIS are left out. The marks are drawn again when the DDL snapshot or the statistics are refreshed and when you edit a comment. They are drawn on screen only: nothing is written to a file or to the database. To turn the lens off, uncheck it in **Settings ▸ Extensions ▸ Lenses shown**.

## Options

| Option | Default | What it does |
|---|---|---|
| `patterns` | `email, e_mail, phone, mobile, iban, oib, jmbg, ssn, passport, address, birth, first_name, last_name, surname` | The words a column name is checked for, separated by commas. |
| `tagOnly` | `no` | `yes` marks only the columns with a `@pii` tag, and no column by its name. |

Set the options on the extension's page, in its **Settings** section (click the extension in the Extensions side tab), or in **Settings ▸ Extensions**, under its lens in **Lenses shown**. Both set the same value, in the Global or the Workspace settings. In settings.json the options are kept under the extension's id and the option's name:

```json
"editor.refactorOptions": {
  "pii-columns/patterns": "email, e_mail, phone, mobile, iban, oib, jmbg, ssn, passport, address, birth, first_name, last_name, surname"
}
```

## What it reads

Each column's name and the tags of its comment. The extension runs in PlumeSQL's sandbox: it gets the model as PlumeSQL hands it to every model extension and cannot reach the database, the network or any file.

## Tests

The extension carries its own tests. They run when you edit its file, when you run **PlumeSQL: Run Extension Tests** from the palette, and before an update installs a newer version: a newer version with a failing test is not installed.
