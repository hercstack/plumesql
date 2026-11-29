# PlantUML export

The tables as a PlantUML entity diagram: each table an entity, its key columns above the line marked `<<PK>>`, the others below (`*` for NOT NULL), a foreign key's columns `<<FK>>`, and each relationship with its crow's feet (`||` when the foreign key is NOT NULL, `o|` when not). Wikis and Confluence render it.

## Where it shows

Export as offers it on a diagram's Copy and Save (the chosen cards, else every card), in a Database Dictionary's right click (what it holds), on the object tree's connection and schema rows, and in the palette as PlumeSQL: Export Model as… (it asks the scope). The text opens as a new unsaved tab; save it where you want it. It writes no file itself.

## What it reads

Tables, columns, keys, foreign keys. It runs in PlumeSQL's sandbox: it reads the model PlumeSQL hands it, and reaches no database, network or file.

## Tests

Its own tests run on the extension's check in the editor, on PlumeSQL: Run Extension Tests and before an update installs a new version.
