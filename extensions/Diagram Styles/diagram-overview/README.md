# Overview

Makes a large schema fit on screen: each card lists only its key columns, in short type names and small text.

![The shop schema's diagram in Overview: small cards in the app's dark theme, each listing only its primary and foreign key columns with short types such as int and bigint, and a line saying which columns are not shown](media/diagram-overview.webp)

The shop schema's diagram drawn in Overview.

## What it sets

- Columns: only the keys (the primary key's and the foreign keys' columns). The card says how many other columns it leaves out, and which.
- Short type names: `int`, `varchar(50)`, `timestamptz`, `bool`.
- No `?` or NULL marks after the types.
- Small text (85%) and no kind word after a card's name.
- Crow's foot notation.

It sets no colors, so the diagram keeps the app theme's colors, dark or light.

It changes how the diagram looks, never what it holds or where the cards stand.

## How to use it

1. Install it.
2. Open a diagram and its Properties with nothing selected, and in **Style** choose **Use Style…**, then this style. The list shows the style files in the diagram's workspace (or in its script store) and every diagram style extension that is installed and switched on.

Choosing a style removes the look the diagram had set for itself, so the style shows as it is; Undo brings it back. After that, whatever you set on the diagram's pages wins over the style, and **Style** shows how many settings that is, with **Clear**.

The diagram file names the style by this extension's id. Someone who opens the diagram without the extension installed sees it in the diagram's own look, and **Style** offers **Show in Marketplace**. **Detach** copies the style's look into the diagram so it no longer needs the extension.

## Make your own

**New Extension ▸ Diagram style extension** starts a style of your own in My Extensions from the look of the diagram in front. On a diagram, **Save Style As…** writes its look as a style file next to it instead, for a team to keep in its repository.
