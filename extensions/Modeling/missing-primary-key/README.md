# Missing primary key

Tables without a primary key get an amber **no PK** badge. Logical replication sends a table's UPDATE and DELETE only when it can say which row; an ORM addresses rows by their key; an UPDATE of one row otherwise has to name every column.

## Where it shows

PlumeSQL draws its marks where it draws the model: on a diagram's cards (Show ▸ Lens Marks), in a bound Database Dictionary's preview (its right click's Lens Marks), in the object tree after a row's name (its menu's Lens Marks) and on an object's Properties page under Findings. They are drawn, never written into a file. Settings ▸ Extensions ▸ Lenses shown turns the lens off.

## What it reads

Every table and partitioned table: whether it has a primary key. It runs in PlumeSQL's sandbox: it reads the model PlumeSQL hands it, and reaches no database, network or file.

## Tests

Its own tests run on the extension's check in the editor, on PlumeSQL: Run Extension Tests and before an update installs a new version.
