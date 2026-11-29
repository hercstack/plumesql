# DBML export

The tables as DBML, the text [dbdiagram.io](https://dbdiagram.io) draws: each column with its type, `pk`, `not null`, its default and its comment as a note; a key of several columns as an index; the table's comment as its Note; a `Ref` per foreign key. Tags stay out of the notes.

## Where it shows

Export as offers it on a diagram's Copy and Save (the chosen cards, else every card), in a Database Dictionary's right click (what it holds), on the object tree's connection and schema rows, and in the palette as PlumeSQL: Export Model as… (it asks the scope). The text opens as a new unsaved tab; save it where you want it. It writes no file itself.

## What it reads

Tables, columns, keys, foreign keys, comments. It runs in PlumeSQL's sandbox: it reads the model PlumeSQL hands it, and reaches no database, network or file.

## Tests

Its own tests run on the extension's check in the editor, on PlumeSQL: Run Extension Tests and before an update installs a new version.
