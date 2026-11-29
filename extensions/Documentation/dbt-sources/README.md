# dbt sources

A dbt `sources.yml`: a source per schema, its tables, views and their columns, each `description` its comment's words in plain text (its Markdown read as text), a comment's tags as `meta`. The comments stay written once, in the database.

## Where it shows

Export as offers it on a diagram's Copy and Save (the chosen cards, else every card), in a Database Dictionary's right click (what it holds), on the object tree's connection and schema rows, and in the palette as PlumeSQL: Export Model as… (it asks the scope). The text opens as a new unsaved tab; save it where you want it. It writes no file itself.

## What it reads

Relations, columns, comments, tags. It runs in PlumeSQL's sandbox: it reads the model PlumeSQL hands it, and reaches no database, network or file.

## Tests

Its own tests run on the extension's check in the editor, on PlumeSQL: Run Extension Tests and before an update installs a new version.
