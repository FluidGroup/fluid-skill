<!-- Made from the page. Do not edit here. -->

# Site footer

Who made it, where else to go, and what has to be said. Quiet, and the only part that touches both sides of the window.

- **Level:** Page part
- **Source:** Read from an existing landing page; the words and screens are made up

## Properties

| Property | Controls | What it decides | Values | Starts as |
| --- | --- | --- | --- | --- |
| name | Content | The name of the app | Text | Needed |
| mark | Content | The app’s mark | An element | None |
| line | Content | Who made it, in a line | Text | None |
| groups | Content | Groups of links, each with a title | [[title, [[label, href], ...]], ...] | Empty |
| legal | Content | What has to be said | Text | None |
| onSelect | Event | Hears every link before it is followed | A function | Nothing |

## On each platform

### iOS

Web only

- **In an app instead:** A section at the end of Settings, in a Form

### Android

Web only

- **In an app instead:** The last group of a settings list

### Web

Custom

- **Built from:** A footer with a nav for each group
- **Leans on or sets:** The browser's own links
- **Ours:** The layout

## States

- **With room**: Its own words get twice the width
- **On a phone**: Links in two columns

## What makes it work

- **No tint:** Nothing here is meant to pull. The action was just above.
- **Real links:** Every line is a link of its own, 28 pt high with a mouse and 44 with a finger.
- **What has to be said:** Legal lines are small, but at full contrast of soft.

## Values

| Part | Value | Basis |
| --- | --- | --- |
| Ground | fill, over the whole width | Foundations |
| Padding | 64 pt | Foundations |
| Text | small; the name strong | Foundations |
| Links | 28 pt high, 44 with a finger | Foundations |

## Code

- Web, the markup underneath in short, not the component: `assets/web/snippets/SiteFooter.html`
- Web, the component: `assets/web/entries/site-footer/SiteFooter.css`
- Web, the component: `assets/web/entries/site-footer/SiteFooter.js`
- On the web it also needs the files every page needs, listed in `SKILL.md`
