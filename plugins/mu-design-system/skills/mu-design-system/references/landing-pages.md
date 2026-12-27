<!-- Made from the page. Do not edit here. -->

# Landing pages

A page that presents one app, made of the same colours, corners and springs as the app. Its parts are in the library, and the sample shows them together.

## From top to bottom

1. **Open.** The promise in one sentence, the app itself beside it, one action, and what it costs or needs in one small line.
2. **Show one thing at a time.** Words on one side, the screen on the other, and the next part changes sides. Each part makes one point.
3. **Give a figure.** One comparison that a reader can check, with where it comes from.
4. **Gather the small things.** What matters less stands side by side, three to a row, each with a picture, a name and one line.
5. **Answer.** The questions people ask before they decide, cost first.
6. **Close.** One sentence to remember, then the same action as at the start.

## Rules

- **Two tones, one sentence each:** The first sentence is ink, the second recede, at the same size and weight. See Highlight in text, in Foundations. Read only the dark ones and you still have the whole page.
- **One action:** The same button at the top, in the bar and at the end, with the same words. Nothing else on the page is filled with tintColor except what a figure is about.
- **Show the app, not a drawing of an idea:** Every claim has a screen beside it. A phone is a plain frame of ours, with no maker's marks.
- **Room does the sorting:** Between two parts there are 96 to 160 points and no line. One panel lies under the opening picture, and at most one part is dark.
- **It moves once:** A part rises 24 points into place when it is first seen, its lines 70 ms apart, and then it stays. With Reduce Motion it is simply there.
- **It holds without a mouse or a script:** Every part is real headings, lists and links in reading order. Nothing important waits for a scroll.

## Type

Only for pages like this. It follows the room a part has, and the reader's text size.

hero: 42 to 64 pt, 600, leading 1.06. The first sentence of a page

statement: 31 to 46 pt, 600, leading 1.09. One thing at a time

aside: 26 to 30 pt, 600, leading 1.2. Beside figures and questions

## As read, and here

Measured on an existing landing page at 1440 and 500 points. Its words, pictures and mark are not used.

| Part | As read | Here | From |
| --- | --- | --- | --- |
| Page width | 1120 pt | 1120 pt | page.width |
| First sentence | 64 / 68 pt, semibold; about 42 pt on a phone | 42 to 64 pt, 600 | page.hero |
| Other sentences | 46 / 50 pt; about 31 pt on a phone | 31 to 46 pt, 600 | page.statement |
| Rest of the thought | A mid grey, about 3.9 to 1 on white | recede, at least 3 to 1 | Foundations |
| Word above | One accent colour | tint-ink | Foundations |
| Bar | As wide as the page, then a floating capsule about 700 × 56 pt | The same, 12 pt from the top, on the close spring | page.bar |
| Behind a phone | A soft oval glow | Nothing, or one plain panel | No ovals, no background behind a component |
| Panels | Corners of about 40 pt | 40 pt, continuous | page.corner |
| Pictures of small things | 357 pt wide, 24 pt apart, three to a row | The same; corners from the 4:3 card | Foundations |
| Questions | Rows of 65 pt with a line between | 64 pt rows, opening in place | UI SDK's Accordion |
| Last sentence | Fills from a faint grey, word by word | Fills from soft, so it can always be read | Chosen |
| Arriving | Up about 25 pt while fading in | 24 pt, spring of 0.6 s without bounce | page.arrive |

## In an app

These parts are for the web only. An app says the same things with the system's own: its store page, and first screens in the system's text styles.

## Parts

- Statement: `references/components/statement.md`
- Phone frame: `references/components/phone-frame.md`
- Site bar: `references/components/site-bar.md`
- Split section: `references/components/split-section.md`
- Bar figures: `references/components/bar-figures.md`
- Feature grid: `references/components/feature-grid.md`
- Questions: `references/components/questions.md`
- Closing section: `references/components/closing-section.md`
- Site footer: `references/components/site-footer.md`

## Code

- A whole page made of the parts: `assets/web/sample.js`
- Its style sheet: `assets/web/sample.css`
