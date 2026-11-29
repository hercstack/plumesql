# Blueprint

Draws a diagram like an engineering drawing: a dark blue canvas with grid lines, dark blue square cards with light text, and pale lines.

![The shop schema's diagram in Blueprint: a dark blue canvas with a grid of lines, dark blue square cards with white names and light text, a dashed light frame around the shop schema, pale foreign key lines with right-angle corners](media/diagram-blueprint.webp)

The shop schema's diagram drawn in Blueprint.

## What it sets

- Canvas: dark blue (`#12305a`) with the **Lines** pattern.
- Cards: fill `#173d70`, header `#1d4a85`, light text `#eaf2ff`, white names, light blue border `#9cc3ff`, square corners.
- Schema frames: fill `#163a6a`, a dashed light blue border, a light title.
- Foreign key lines: pale blue `#cfe1ff`, drawn with right angles (**Step**); crow's foot notation.
- Dependency lines: blue `#8fb3e8`, dotted.

Its colors are its own, so the cards, frames, lines and canvas look the same in the app's dark and light themes; comments and tag chips keep the app's colors.

It changes how the diagram looks, never what it holds or where the cards stand.

## How to use it

1. Install it.
2. Open a diagram and its Properties with nothing selected, and in **Style** choose **Use Style…**, then this style. The list shows the style files in the diagram's workspace (or in its script store) and every diagram style extension that is installed and switched on.

Choosing a style removes the look the diagram had set for itself, so the style shows as it is; Undo brings it back. After that, whatever you set on the diagram's pages wins over the style, and **Style** shows how many settings that is, with **Clear**.

The diagram file names the style by this extension's id. Someone who opens the diagram without the extension installed sees it in the diagram's own look, and **Style** offers **Show in Marketplace**. **Detach** copies the style's look into the diagram so it no longer needs the extension.

## Make your own

**New Extension ▸ Diagram style extension** starts a style of your own in My Extensions from the look of the diagram in front. On a diagram, **Save Style As…** writes its look as a style file next to it instead, for a team to keep in its repository.
