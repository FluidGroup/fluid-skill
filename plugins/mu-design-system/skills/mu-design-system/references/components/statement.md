<!-- Made from the page. Do not edit here. -->

# Statement

One sentence to remember, and the rest of the thought in the same size, one step back. A word above says what it is about.

- **Level:** Page part
- **Used in:** Split section, Questions, Closing section
- **Source:** Read from an existing landing page; the words and screens are made up

## Properties

| Property | Controls | What it decides | Values | Starts as |
| --- | --- | --- | --- | --- |
| size | Look | How large the sentence is | hero, statement, aside | statement |
| centred | Look | Centred instead of from the left | true, false | false |
| lead | Content | The sentence to remember | Text | Needed |
| rest | Content | The rest of the thought, a step back | Text | None |
| eyebrow | Content | A word above | Text | None |
| points | Content | Claims, each with an answer | [[claim, answer], ...] | Empty |
| note | Content | A small line at the end | Text | None |
| level | Content | The level of its heading | A number | 1 for a hero, else 2 |

## On each platform

### iOS

Web only

- **In an app instead:** A title and a line in the system's text styles, such as largeTitle over body

### Android

Web only

- **In an app instead:** Headline and body of Material 3's type scale

### Web

Custom

- **Built from:** A heading with two spans, a paragraph above and a list below
- **Leans on or sets:** The browser's own headings and lists
- **Ours:** The two tones, the sizes and the room between them

## States

- **For the opening**: hero, 42 to 64 pt
- **Beside a figure**: aside, 26 to 30 pt
- **Centred**: At the end of a page

## What makes it work

- **Two tones, one voice:** Both sentences are the same size and weight and belong to one heading, so a screen reader reads one thought. Only the colour says which one to keep.
- **The dark ones tell the story:** Read only the ink sentences from top to bottom, and the page still makes sense.
- **Answers to doubts:** Under the heading, a short question in ink and its answer in soft. Never more than three.
- **It steps back, and can still be read:** The second tone is recede: at least 3 to 1 on the ground and on a panel, which is enough at 24 pt and up. Smaller text stays soft.

## Values

| Part | Value | Basis |
| --- | --- | --- |
| Sizes | hero 42 to 64, statement 31 to 46, aside 26 to 30 pt | Pages |
| Second tone | recede | Foundations |
| Weight and tracking | 600, −2.2% of the size | Pages |
| Word above | strong, tint-ink, 16 pt above the heading | Foundations |
| Points | body, 32 pt under the heading, 12 pt apart | Foundations |
| Longest line of points | 34 em | Chosen |

## Code

- Web, the markup underneath in short, not the component: `assets/web/snippets/Statement.html`
- Web, the component: `assets/web/entries/statement/Statement.css`
- Web, the component: `assets/web/entries/statement/Statement.js`
- On the web it also needs the files every page needs, listed in `SKILL.md`
