<!-- Made from the page. Do not edit here. -->

# Bar figures

A few amounts beside each other, and one of them is the point. The number stands next to its bar, so nothing has to be read off an axis.

- **Level:** Page part
- **Source:** Read from an existing landing page; the words and screens are made up

## Properties

| Property | Controls | What it decides | Values | Starts as |
| --- | --- | --- | --- | --- |
| strong | Look | The row the figure is about, from 0 | A number | 0 |
| title | Content | What is compared | Text | Needed |
| rows | Content | The bars, each a name, an amount and the amount in words | [[name, amount, words], ...] | Needed |
| source | Content | Where the numbers are from | Text | None |

## On each platform

### iOS

Web only

- **In an app instead:** Swift Charts: Chart with BarMark

### Android

Web only

- **In an app instead:** Bars drawn with Canvas, since Material 3 has no charts

### Web

Custom

- **Built from:** A figure with a description list, so every number is text
- **Leans on or sets:** The browser's own list semantics
- **Ours:** The bars and the panel

## States

- **Three rows**: The first row is the point
- **On a phone**: The name goes above its bar

## What makes it work

- **One bar has the tint:** The rest are quiet. If two rows matter, make two figures.
- **Bars start at zero:** Lengths are true to the numbers, the longest fills the width.
- **Say where it is from:** A line under the bars names the source and how it was measured. Without one, leave the figure out.

## Values

| Part | Value | Basis |
| --- | --- | --- |
| Bar | 10 pt high, a continuous capsule | Chosen |
| Rows | 16 pt apart; the name has 120 pt | Chosen |
| Text | control; the title and source small | Foundations |
| Colour | tint-color for the point, line for the rest | Foundations |
| Panel | surface, corner 40 pt, padding 32 pt | Pages |

## Code

- Web, the markup underneath in short, not the component: `assets/web/snippets/BarFigures.html`
- Web, the component: `assets/web/entries/bar-figures/BarFigures.css`
- Web, the component: `assets/web/entries/bar-figures/BarFigures.js`
- On the web it also needs the files every page needs, listed in `SKILL.md`
