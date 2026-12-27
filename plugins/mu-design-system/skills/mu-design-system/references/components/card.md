<!-- Made from the page. Do not edit here. -->

# Card

One thing on a plain 4:3 surface, live, with its name under it. The gallery, the large view and every state on this page are this card at different sizes.

- **Level:** Component
- **Source:** Made for this page

## Properties

| Property | Controls | What it decides | Values | Starts as |
| --- | --- | --- | --- | --- |
| size | Look | In a grid, or the one a page is about | small, large | small |
| tone | Look | What it lies on | ground, surface | ground |
| content | Content | What is shown, live | An element | Needed |
| extent | Content | The largest the content ever gets | Width and height in points | Needed |
| title | Content | Its name | Text | Needed |
| detail | Content | A few words after the name | Text | None |
| href | Content | Where it leads | Text | Needed |
| heading | Content | The level of the name | Text | h3 |
| id | Content | Names the picture, so that it can grow into another | Text | None |

## On each platform

### iOS

Custom

- **Built from:** iOS has no card. In a list, use the system's rows instead
- **Leans on or sets:** A NavigationLink around it, so press, focus and the way back are the system's
- **Ours:** The surface with continuous corners, concentric with what lies inside, and the 4:3 stage

### Android

System + custom

- **Built from:** Card of Material 3
- **Leans on or sets:** Colours, through the theme, the shape and the click
- **Ours:** The 4:3 stage inside

### Web

Custom

- **Built from:** An article with one native link that covers it. UI SDK has no card and none is needed
- **Leans on or sets:** The browser's own link
- **Ours:** The surface, the stage and its scale

## States

- **Picture**: Live, scaled as a whole
- **Note**: Words where the picture would be

## What makes it work

- **One composition at every size:** What is on the card is laid out on 400 × 300 pt and scaled as a whole. A card and its large view show the same picture, so one can grow into the other.
- **Small things come closer:** A component is enlarged at most twice, and never past a margin of 28 pt.
- **Two things to press:** The whole card is a link, but the component on it stays live: pressing the component uses it, pressing beside it opens the page.
- **Nothing behind the component:** The surface is plain. On the page it is surface; on a surface it takes fill, so that the card still shows.

## Values

| Part | Value | Basis |
| --- | --- | --- |
| Shape | 4:3 | Chosen |
| Corners | card, 22 pt, continuous | Foundations |
| Colour | surface on the page, fill on a surface | Foundations |
| Margin inside | 28 of 400 pt | Chosen |
| Largest scale | Twice the actual size | Chosen |
| Name | strong, 12 pt under the picture | Foundations |
| Detail | small, in soft | Foundations |
| Focus ring | ink, 2 pt, 6 pt inside the picture | Chosen |

## Code

- iOS: `assets/ios/Card.swift`
- Web, the markup underneath in short, not the component: `assets/web/snippets/Card.html`
- Web, the component: `assets/web/entries/card/Card.css`
- Web, the component: `assets/web/entries/card/Card.js`
- On the web it also needs the files every page needs, listed in `SKILL.md`
