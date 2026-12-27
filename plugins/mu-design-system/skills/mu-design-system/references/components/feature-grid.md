<!-- Made from the page. Do not edit here. -->

# Feature grid

Several small things of equal weight, three to a row. With pictures for what has to be seen, as tiles for what only has to be known.

- **Level:** Page part
- **Source:** Read from an existing landing page; the words and screens are made up

## Properties

| Property | Controls | What it decides | Values | Starts as |
| --- | --- | --- | --- | --- |
| kind | Look | Pictures with a name and a line, or a sign and a name | pictures, tiles | pictures |
| level | Content | The level of its headings | A number | 3 |
| items | Content | The things, each with a title and a picture or an icon | [{ picture, title, text }, ...] or, as tiles, [{ icon, title }, ...] | Needed |

## On each platform

### iOS

Web only

- **In an app instead:** LazyVGrid, or a List of Labels for tiles

### Android

Web only

- **In an app instead:** LazyVerticalGrid, or ListItems for tiles

### Web

Custom

- **Built from:** Articles with a heading each
- **Leans on or sets:** The browser's own headings
- **Ours:** The frames, the tiles and the grid

## States

- **Pictures**: The screen runs out of the frame
- **Tiles**: A sign and a name

## What makes it work

- **Equal weight:** No item is larger. What deserves more room gets a split section.
- **The picture runs out below:** A phone starts inside the frame and is cut at its edge, so its top half is large enough to read.
- **Name, then one line:** The line says what you get from it, not how it works.
- **Tiles for the known:** Things people already know from their phone need only a sign and a name.

## Values

| Part | Value | Basis |
| --- | --- | --- |
| Columns | Three, two under 47 rem; pictures one under 34, tiles under 25 | Pages |
| Gaps | 24 pt between pictures, 48 pt between rows; tiles 12 pt | Foundations |
| Picture | Square, surface, corner 22 pt | Foundations |
| Tile | fill, corner 22 pt; the sign 14 pt, 8 pt in | Foundations |
| Text | strong and small | Foundations |

## Code

- Web, the markup underneath in short, not the component: `assets/web/snippets/FeatureGrid.html`
- Web, the component: `assets/web/entries/feature-grid/FeatureGrid.css`
- Web, the component: `assets/web/entries/feature-grid/FeatureGrid.js`
- On the web it also needs the files every page needs, listed in `SKILL.md`
