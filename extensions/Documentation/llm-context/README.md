# AI context

The model as a compact text for an AI tool: the facts a Database Dictionary holds, in fewer words, one line per column. Each table and view with its comment's first line and its tags; its columns with their types, PK, NOT NULL, defaults, references, their tags and their comment's first line; its indexes (UNIQUE marked) and the tables that reference it. Then the enums with their labels and the routines with their signatures, return types, language and volatility. It holds no rows, and nothing of the connection (its settings, its description). A check constraint is not in it: the model a model extension is handed does not have them.

## Where it shows

A Database Dictionary's right click ▸ **Export as** ▸ AI context writes what the dictionary holds, once the dictionary is bound to a connection on this computer. Export as is also on a diagram's Copy and Save (the chosen cards, else every card), on the object tree's connection and schema rows, and in the palette as PlumeSQL: Export Model as…. The text opens as a new unsaved tab named `model.md`; paste it where the AI tool reads it, or save it.

## What it reads

The model PlumeSQL hands it: tables, views, enums and routines, their columns, keys, foreign keys, indexes, comments and tags. It runs in PlumeSQL's sandbox and reaches no database, network or file.

## Tests

Its own tests run on the extension's check in the editor, on PlumeSQL: Run Extension Tests and before an update installs a new version.
