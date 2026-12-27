<!-- Made from the page. Do not edit here. -->

# Questions

What people ask before they decide. An answer opens in place, and several can stay open.

- **Level:** Page part
- **Made of:** Statement
- **Source:** Read from an existing landing page; the words and screens are made up

## Properties

| Property | Controls | What it decides | Values | Starts as |
| --- | --- | --- | --- | --- |
| open | State | The question that starts open, from 0 | A number | None |
| statement | Content | The words before them | What Statement takes | None |
| items | Content | The questions, each with its answer | [[question, answer], ...] | Needed |

## On each platform

### iOS

Web only

- **In an app instead:** DisclosureGroup in a List

### Android

Web only

- **In an app instead:** A ListItem with AnimatedVisibility

### Web

Custom

- **Built from:** Accordion of UI SDK, around native buttons in headings
- **Leans on or sets:** Opening, its state and its height come from UI SDK
- **Ours:** The rows, the sign and the text

## States

- **Closed**: Rows of 64 pt
- **One open**: The plus turns into a cross

## What makes it work

- **Cost first:** The question most people have comes first, then doubts, then details.
- **Several stay open:** Opening one closes none, so two answers can be compared and nothing jumps away under the finger.
- **Findable:** Answers are in the page from the start, and each question is a heading a screen reader can go to.
- **Short:** An answer that needs more than three sentences is a page of its own.

## Values

| Part | Value | Basis |
| --- | --- | --- |
| Row | 64 pt, line between, all of it can be pressed | Pages |
| Question | strong at 500 | Foundations |
| Answer | body, soft, at most 40 em | Foundations |
| Sign | Turns 45° on the open spring | Foundations |
| Reduce Motion | Opens at once | Chosen |

## Code

- Web, the markup underneath in short, not the component: `assets/web/snippets/Questions.html`
- Web, the component: `assets/web/entries/questions/Questions.css`
- Web, the component: `assets/web/entries/questions/Questions.js`
- On the web it also needs the files of Statement (`references/components/statement.md`), before its own, and the files every page needs, listed in `SKILL.md`
