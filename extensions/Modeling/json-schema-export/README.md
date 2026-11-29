# JSON Schema export

A JSON Schema with each table under `$defs` (draft 2020-12 keywords; no `$schema` line, so the file names no host): integers, numbers, booleans, strings with their format for a uuid, a date, a time or a timestamp, arrays of their items, JSON as any value, an enum as its labels; a NOT NULL column required, a nullable one allowed `null`; each comment as the description.

## Where it shows

Export as offers it on a diagram's Copy and Save (the chosen cards, else every card), in a Database Dictionary's right click (what it holds), on the object tree's connection and schema rows, and in the palette as PlumeSQL: Export Model as… (it asks the scope). The text opens as a new unsaved tab; save it where you want it. It writes no file itself.

## What it reads

Tables, views, columns, enums' labels (when read), comments. It runs in PlumeSQL's sandbox: it reads the model PlumeSQL hands it, and reaches no database, network or file.

## Tests

Its own tests run on the extension's check in the editor, on PlumeSQL: Run Extension Tests and before an update installs a new version.
