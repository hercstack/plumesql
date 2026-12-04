# Data modeling

Marks missing primary keys, unindexed foreign keys, CHECK as NOT NULL, personal data, sizes and naming; exports DBML, PlantUML, JSON Schema.

**Install all** installs the members that are not installed yet:

- `missing-primary-key` marks every table and partitioned table that has no primary key.
- `unindexed-foreign-keys` marks foreign keys that no index starts with, where each delete from the referenced table reads the referencing table whole.
- `not-null-checks` marks columns a `CHECK (column IS NOT NULL)` keeps from NULL with no `NOT NULL` of their own, which the planner does not count as non-null.
- `pii-columns` marks columns with a `@pii` tag in their comment, or whose name contains a word such as `email` or `phone`.
- `size-heatmap` tints each table red by its size on disk, indexes and TOAST included (or by estimated rows, or sequential scans).
- `naming-conventions` marks table and column names that are not snake_case, and optionally table names not plural, not singular or without a prefix.
- `dbml-export` writes the tables as DBML for dbdiagram.io.
- `plantuml-export` writes the tables as a PlantUML entity diagram.
- `json-schema-export` writes a JSON Schema object for each table and view.

Each member is a model extension, for PlumeSQL 0.34.0 and later. A lens marks the model on diagrams, in Database Dictionaries, in the Objects tab and in Properties; an export writes the model as another tool's text, from **Export as**. Each member's README says exactly what it marks or writes.
