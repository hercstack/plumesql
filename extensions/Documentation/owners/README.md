# Owners

End a table's comment with the team that owns it, `@owner: payments`, and it gets a badge of that name, one colour per team, the same on every surface.

## Where it shows

PlumeSQL draws its marks where it draws the model: on a diagram's cards (Show ▸ Lens Marks), in a bound Database Dictionary's preview (its right click's Lens Marks), in the object tree after a row's name (its menu's Lens Marks) and on an object's Properties page under Findings. They are drawn, never written into a file. Settings ▸ Extensions ▸ Lenses shown turns the lens off.

## What it reads

Each object's comment's tags. It runs in PlumeSQL's sandbox: it reads the model PlumeSQL hands it, and reaches no database, network or file.

## Options

| Option | Default | What it does |
|---|---|---|
| `tag` | `owner` | The tag that names the owner. |
| `colors` | (empty) | Your own colours, `team=colour` pairs: `payments=green, sales=amber` (accent, green, amber, violet, red or muted). |

Set them in your settings.json, keyed by the extension and the option:

```json
"editor.refactorOptions": {
  "owners/tag": "owner"
}
```

## Tests

Its own tests run on the extension's check in the editor, on PlumeSQL: Run Extension Tests and before an update installs a new version.
