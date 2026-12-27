<!-- Made from the page. Do not edit here. -->

# Dialog

A question that has to be answered first. Its buttons are the system's own, with shape set to rounded, so they sit quietly inside its corners.

- **Level:** Component
- **Made of:** Button
- **Source:** One screenshot

## Properties

| Property | Controls | What it decides | Values | Starts as |
| --- | --- | --- | --- | --- |
| shape | Look | The corners of its buttons | rounded, capsule | rounded |
| title | Content | The question | Text | Needed |
| text | Content | What happens, in a line | Text | None |
| icon | Content | A mark above the question | An element | None |
| answers | Content | The answers, each a label and a meaning | [{ label, meaning, value, aside }, ...] | Needed |
| onAnswer | Event | Gets the value of the answer, or null after Escape | A function | Nothing |

## On each platform

### iOS

System

- **Built from:** alert(_:isPresented:actions:message:), with .dialogSuppressionToggle for an answer to keep
- **Leans on or sets:** The words, the roles and the default answer. The system chooses the shape of its buttons
- **Ours:** Nothing

### Android

System

- **Built from:** AlertDialog of Material 3, with TextButtons
- **Leans on or sets:** The words, an icon, and the colours through the theme
- **Ours:** Nothing

### Web

Custom

- **Built from:** Alert dialog of UI SDK, in the browser's top layer
- **Leans on or sets:** Focus kept inside and given back, Escape, and a page that holds still come from UI SDK
- **Ours:** The look: surface, corners, the row of answers, opening and closing

## Adapted to the system

- **Original**: As measured from the screenshot
- **This system**: Buttons with shape: rounded

| Part | Original | This system |
| --- | --- | --- |
| Buttons | 34 pt high, corners of about 11 pt | regular 36 pt, shape: rounded, 11 pt |
| Main answer | Red #ce281f | filled, in tintColor |
| Other answers | Grey #2e2e2e | soft |
| Keys | ESC in a frame, a return arrow | key: esc, return |
| Dialog's corner | About 18 pt | card, 22 pt |
| Surface | #1c1c1c, dark only | surface, light and dark |
| Title | About 18 pt, bold | strong, 16 pt |
| Text | About 13 pt | small, 14 pt |
| Margin | 24 pt | 24 pt |
| Between answers | 8 pt | 8 pt |
| Opening and closing | Not visible in a screenshot | Grows from 96% on open, leaves faster |

## States

- **shape: rounded**: The start value here
- **shape: capsule**: Same dialog, one property changed
- **Two answers**: No aside, no icon

## Over a page

Quit Loaf?

A timer is still running.

Delete this recipe?

Your notes on it go too.

## What makes it work

- **Answers have a meaning:** An answer is told to be confirm, cancel, destructive or secondary, and that it stands in a box. Its colour, its corners and the key on it follow from that.
- **Shape says where a button lives:** Half of 36 pt is 18 pt, nearly the corner of the dialog itself. As capsules the buttons compete with it; at 11 pt they read as things inside it.
- **Not concentric, and that is right:** The buttons lie 24 pt in and the dialog's corner is 22 pt, so there is no shared centre. They take their own corner, by their height.
- **One group, one shape:** All answers have the same shape. What tells them apart is kind: one filled, the rest soft.
- **The aside stands apart:** An answer that changes the future, not only this moment, goes to the other side.
- **Return never deletes:** The focus starts on the answer that says yes, so Return gives it. With a destructive answer it starts on the one that leaves everything as it was. Deleting takes a press, or Tab first.
- **The keys are shown:** Escape and Return are on the buttons they press, only where there is a mouse, and so most likely a keyboard.
- **No red:** tintColor marks the main answer. On iOS an answer with the destructive role is red by the system.

## Values

| Part | Value | Basis |
| --- | --- | --- |
| Width | 424 pt as in the screenshot, less where there is no room | Measured |
| Corners | card, 22 pt; buttons rounded, 11 pt | Foundations |
| Margin | 24 pt | Foundations |
| Buttons | regular 36 pt, 8 pt apart | Foundations |
| Title and text | strong, then small in soft, 4 pt apart | Foundations |
| Opening | From 96%, spring open | Foundations |
| Closing | 0.15 s, to 96% | Chosen |
| What is behind | Black, 40% | Chosen |
| Reduce Motion | Only opacity | Chosen |

## Code

- iOS: `assets/ios/Dialog.swift`
- Web, the markup underneath in short, not the component: `assets/web/snippets/Dialog.html`
- Web, the component: `assets/web/entries/dialog/Dialog.css`
- Web, the component: `assets/web/entries/dialog/Dialog.js`
- On the web it also needs the files of Button (`references/components/button.md`), before its own, and the files every page needs, listed in `SKILL.md`
