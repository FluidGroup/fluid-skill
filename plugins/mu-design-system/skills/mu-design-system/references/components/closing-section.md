<!-- Made from the page. Do not edit here. -->

# Closing section

One last sentence that fills with ink as you read it, then the same action as at the start.

- **Level:** Page part
- **Made of:** Statement
- **Source:** Read from an existing landing page; the words and screens are made up

## Properties

| Property | Controls | What it decides | Values | Starts as |
| --- | --- | --- | --- | --- |
| sentence | Content | The last thing said. It fills as it is read | Text | Needed |
| statement | Content | The words under it | What Statement takes | None |
| mark | Content | The app’s mark | An element | None |
| actions | Content | Buttons under the words | [element, ...] | Empty |

## On each platform

### iOS

Web only

- **In an app instead:** A last screen with one .borderedProminent button

### Android

Web only

- **In an app instead:** A last screen with one Button

### Web

Custom

- **Built from:** A section with a paragraph, the statement and the action
- **Leans on or sets:** The browser's own scrolling
- **Ours:** The filling, and the layout

## States

- **Just seen**: All words soft
- **Read**: All words ink

## What makes it work

- **It follows the page, not a clock:** The share that is ink follows how far the sentence has moved up. Scroll back and it goes back.
- **Always readable:** Words start in soft, which has at least 4.5 to 1. Someone who never scrolls slowly loses nothing.
- **The same words on the button:** The action is the one from the top of the page. A new one here would be a second question.

## Values

| Part | Value | Basis |
| --- | --- | --- |
| Sentence | statement, at most 960 pt wide | Pages |
| Words on their way | Three at a time | Chosen |
| Filled | Between 85% and 50% of the window's height | Chosen |
| Mark | 96 pt | Chosen |
| Reduce Motion | All ink from the start | Chosen |

## Code

- Web, the markup underneath in short, not the component: `assets/web/snippets/ClosingSection.html`
- Web, the component: `assets/web/entries/closing-section/ClosingSection.css`
- Web, the component: `assets/web/entries/closing-section/ClosingSection.js`
- On the web it also needs the files of Statement (`references/components/statement.md`), before its own, and the files every page needs, listed in `SKILL.md`
