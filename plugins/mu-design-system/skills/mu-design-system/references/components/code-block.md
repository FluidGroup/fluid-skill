<!-- Made from the page. Do not edit here. -->

# Code block

Code to take away: a line that says what it is, a button that copies all of it, and the code itself. The iOS, Android and web versions on this page are shown in it.

- **Level:** Component
- **Made of:** Button
- **Source:** Made for this page

## Properties

| Property | Controls | What it decides | Values | Starts as |
| --- | --- | --- | --- | --- |
| tone | Look | What it lies on | ground, surface | ground |
| wrap | Look | Long lines go on below, for text that is read | true, false | false |
| whole | Look | As high as its text, without scrolling inside | true, false | false |
| copy | Look | A button that copies all of it | true, false | true |
| text | Content | The code | Text | None |
| note | Content | A line above it | Text | Needed |

## On each platform

### iOS

Custom

- **Built from:** iOS has no code block. The copy button is the system's
- **Leans on or sets:** Text that can be selected, in the system's monospaced design, and a system ScrollView
- **Ours:** The surface and its order: note, button, code

### Android

Custom

- **Built from:** Material 3 has no code block. The copy button is Material's
- **Leans on or sets:** SelectionContainer and the system's monospaced family
- **Ours:** The surface and its order: note, button, code

### Web

Custom

- **Built from:** Native pre, and Button of UI SDK
- **Leans on or sets:** Selection and scrolling are the browser's; pressing comes from UI SDK
- **Ours:** The surface, and Copied in place of Copy

## States

- **On a surface**: The block takes fill
- **Long lines**: Code scrolls sideways
- **Text to read**: wrap: long lines go on below

## What makes it work

- **Copying is the main thing:** The button is filled, the strongest there is, because most people come here for the code and not to read it.
- **It says that it worked:** Copy becomes Copied for 1.6 seconds. If the browser doesn't allow copying, it asks you to select the text.
- **Long code stays short:** The block stops at 480 pt and scrolls inside, from the keyboard too. A text that is read can wrap and take the height it needs.
- **One colour:** The code isn't coloured. tintColor marks what can be pressed, and code can't be.

## Values

| Part | Value | Basis |
| --- | --- | --- |
| Corners | medium, 14 pt, continuous | Foundations |
| Colour | surface on the page, fill on a surface | Foundations |
| Padding | 24 pt | Foundations |
| Code | The system's monospaced font, 13 pt, leading 1.65 | Chosen |
| Highest | 480 pt | Chosen |
| Copied stays | 1.6 s | Chosen |

## Code

- iOS: `assets/ios/CodeBlock.swift`
- Web, the markup underneath in short, not the component: `assets/web/snippets/CodeBlock.html`
- Web, the component: `assets/web/entries/code-block/CodeBlock.css`
- Web, the component: `assets/web/entries/code-block/CodeBlock.js`
- On the web it also needs the files of Button (`references/components/button.md`), before its own, and the files every page needs, listed in `SKILL.md`
