# Whiteboard

Draws a diagram as by hand on an off-white board: white cards with dark two-pixel borders, smooth lines, no canvas pattern.

![The shop schema's diagram in Whiteboard: an off-white canvas, white cards with thick dark borders drawn as by hand, a hand-drawn frame around the shop schema, smooth curved lines between the tables](media/diagram-whiteboard.webp)

The shop schema's diagram drawn in Whiteboard.

## What it sets

- **Sketch** on, at normal roughness: every border, line and frame drawn as by hand.
- Canvas: off-white (`#fbfaf6`), no pattern.
- Cards: white fill, dark text `#1f1f1f`, a dark two-pixel border `#2b2b2b`, a light header `#f4f1e8`, rounded corners.
- Schema frames: fill `#f6f3ea`, a grey border, a dark title.
- Foreign key lines: dark `#2b2b2b`, drawn as smooth curves; dependency lines grey `#777777`.

Its colors are its own, so the cards, frames, lines and canvas look the same in the app's dark and light themes; comments and tag chips keep the app's colors.

It changes how the diagram looks, never what it holds or where the cards stand.

## How to use it

1. Install it.
2. Open a diagram and its Properties with nothing selected, and in **Style** choose **Use Style…**, then this style. The list shows the style files in the diagram's workspace (or in its script store) and every diagram style extension that is installed and switched on.

Choosing a style removes the look the diagram had set for itself, so the style shows as it is; Undo brings it back. After that, whatever you set on the diagram's pages wins over the style, and **Style** shows how many settings that is, with **Clear**.

The diagram file names the style by this extension's id. Someone who opens the diagram without the extension installed sees it in the diagram's own look, and **Style** offers **Show in Marketplace**. **Detach** copies the style's look into the diagram so it no longer needs the extension.

## Make your own

**New Extension ▸ Diagram style extension** starts a style of your own in My Extensions from the look of the diagram in front. On a diagram, **Save Style As…** writes its look as a style file next to it instead, for a team to keep in its repository.
