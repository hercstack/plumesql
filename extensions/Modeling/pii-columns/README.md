# Personal data columns

A column gets a violet **PII** mark when its comment ends with a `@pii:` tag (`@pii: email`), or when its name contains one of the patterns; its table gets **PII** and the count.

## Where it shows

PlumeSQL draws its marks where it draws the model: on a diagram's cards (Show ▸ Lens Marks), in a bound Database Dictionary's preview (its right click's Lens Marks), in the object tree after a row's name (its menu's Lens Marks) and on an object's Properties page under Findings. They are drawn, never written into a file. Settings ▸ Extensions ▸ Lenses shown turns the lens off.

## What it reads

Each column's name and its comment's tags. It runs in PlumeSQL's sandbox: it reads the model PlumeSQL hands it, and reaches no database, network or file.

## Options

| Option | Default | What it does |
|---|---|---|
| `patterns` | `email, e_mail, phone, mobile, iban, oib, jmbg, ssn, passport, address, birth, first_name, last_name, surname` | Words a column name may contain, separated by commas. |
| `tagOnly` | `no` | `yes`: only columns whose comment carries a `@pii` tag. |

Set them in your settings.json, keyed by the extension and the option:

```json
"editor.refactorOptions": {
  "pii-columns/patterns": "email, e_mail, phone, mobile, iban, oib, jmbg, ssn, passport, address, birth, first_name, last_name, surname"
}
```

## Tests

Its own tests run on the extension's check in the editor, on PlumeSQL: Run Extension Tests and before an update installs a new version.
