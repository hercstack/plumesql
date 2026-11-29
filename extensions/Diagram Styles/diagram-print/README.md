# Print

Draws a diagram in black on white, for documents and printing: no canvas pattern, no kind colors, no kind icons or words.

![The shop schema's diagram in Print: a white canvas with no pattern, white cards with black square borders and black text, no kind icons, a thin grey frame around the shop schema, black foreign key lines](media/diagram-print.webp)

The shop schema's diagram drawn in Print.

## What it sets

- Canvas: white, no pattern.
- Cards: white fill and header, black text, names and border, square corners; the kind's icon and word left out.
- Schema frames: white, a thin grey border (`#999999`), a black title.
- Foreign key lines: black, crow's foot notation; dependency lines grey `#666666`, dashed.

Its colors are its own, so the cards, frames, lines and canvas look the same in the app's dark and light themes, and a PNG or SVG copy (**Copy and Save**) is black on white unless the **Picture background** setting is transparent. Comments and tag chips keep the app's colors.

It changes how the diagram looks, never what it holds or where the cards stand.

## How to use it

1. Install it.
2. Open a diagram and its Properties with nothing selected, and in **Style** choose **Use Style…**, then this style. The list shows the style files in the diagram's workspace (or in its script store) and every diagram style extension that is installed and switched on.

Choosing a style removes the look the diagram had set for itself, so the style shows as it is; Undo brings it back. After that, whatever you set on the diagram's pages wins over the style, and **Style** shows how many settings that is, with **Clear**.

The diagram file names the style by this extension's id. Someone who opens the diagram without the extension installed sees it in the diagram's own look, and **Style** offers **Show in Marketplace**. **Detach** copies the style's look into the diagram so it no longer needs the extension.

## Make your own

**New Extension ▸ Diagram style extension** starts a style of your own in My Extensions from the look of the diagram in front. On a diagram, **Save Style As…** writes its look as a style file next to it instead, for a team to keep in its repository.
