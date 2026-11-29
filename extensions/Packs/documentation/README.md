# Documentation

Marks undocumented tables and columns and each object's owner, and exports dbt sources, DBML and an AI context.

**Install all** installs the members that are not installed yet:

- `doc-coverage` marks tables, views and columns with no comment, and tints each table and view by the share of its columns without one.
- `owners` shows the team named in each object's `@owner` comment tag as a badge, each team in its own colour.
- `dbt-sources` writes a dbt `sources.yml` with each table's and column's description taken from its comment.
- `dbml-export` writes the tables as DBML for dbdiagram.io, the comments as notes.
- `llm-context` writes the database's structure as compact Markdown for an AI tool.

Each member is a model extension, for PlumeSQL 0.34.0 and later. A lens marks the model on diagrams, in Database Dictionaries, in the Objects tab and in Properties; an export writes the model as another tool's text, from **Export as**. Each member's README says exactly what it marks or writes.
