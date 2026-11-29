# Personal data columns

Marks the columns that hold personal data: those whose comment says so with a `@pii` tag, and those whose names look like it.

![The shop schema's diagram: customers carries a violet PII 4 badge, and its email, first_name, last_name and phone columns each carry a violet PII mark](media/diagram.webp)

The shop's diagram with this lens on: `customers.email` is tagged in its comment, and `first_name`, `last_name` and `phone` are marked by their names; the table's badge counts them.

## What it marks

- A column whose comment ends with a `@pii` tag: **PII**, its tooltip saying *Tagged personal data* with the tag's value.
- Unless `tagOnly` is `yes`, a column whose name contains one of the patterns (`email`, `phone`, `iban`, `oib`, `jmbg` and the rest of the option's list): **PII**, its tooltip naming the pattern.
- The table, with **PII** and the number of such columns.

To tag a column, end its comment with the line:

```sql
comment on column shop.customers.email is 'Where the receipts go.

@pii: email';
```

## Where it shows

A lens's marks show wherever PlumeSQL draws the model, each surface with its own switch:

- on a diagram's cards: a badge in the header, a mark at the end of a column's line, a tint over the card (the diagram's **Show ▸ Lens Marks**);
- in a Database Dictionary's preview, beside an object's comment and in a column's cell, once the dictionary is bound to a connection (its right click's **Lens Marks**);
- in the object tree, after a row's name (its menu's **Lens Marks**);
- on an object's Properties page, under **Findings**, each mark with its lens's name.

Hover a mark for what it says. The marks are drawn, never written into a file or the database. **Settings ▸ Extensions ▸ Lenses shown** turns the lens off.

## Options

| Option | Default | What it does |
|---|---|---|
| `patterns` | `email, e_mail, phone, mobile, iban, oib, jmbg, ssn, passport, address, birth, first_name, last_name, surname` | Words a column name may contain, separated by commas, compared in lower case. |
| `tagOnly` | `no` | `yes`: only the columns whose comment carries a `@pii` tag. |

Set them in your settings.json, each keyed by the extension and the option:

```json
"editor.refactorOptions": {
  "pii-columns/patterns": "email, e_mail, phone, mobile, iban, oib, jmbg, ssn, passport, address, birth, first_name, last_name, surname"
}
```

## What it reads

Each column's name and its comment's tags. It runs in PlumeSQL's sandbox and reads only the model PlumeSQL hands it: no database, no network, no file.

## Tests

Its own tests run when its file is checked in the editor, on **PlumeSQL: Run Extension Tests**, and before an update installs a newer version, which a failing test keeps out.
