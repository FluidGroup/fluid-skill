<!-- Made from the page. Do not edit here. -->

# Phone frame

A plain phone to show a screen in. It is nobody's product: a rim, a bezel and a screen whose corners share one centre.

- **Level:** Page part
- **Source:** Read from an existing landing page; the words and screens are made up

## Properties

| Property | Controls | What it decides | Values | Starts as |
| --- | --- | --- | --- | --- |
| screen | Content | What is on the screen, laid out on 260 × 560 points | An element | Needed |
| label | Content | Says in words what the picture shows | Text | Needed |

## On each platform

### iOS

Web only

- **In an app instead:** The app itself. In its first screens show the real view, not a phone

### Android

Web only

- **In an app instead:** The app itself. In its first screens show the real view, not a phone

### Web

Custom

- **Built from:** One element with the role of a picture and a sentence that describes it
- **Leans on or sets:** The browser's accessible name
- **Ours:** Everything drawn

## States

- **A list**: The next step takes the tint
- **One large thing**: Read from across a room

## What makes it work

- **Three corners, one centre:** 52 pt outside, 50 for the bezel, 42 for the screen. Each is the one around it minus the gap.
- **No maker's marks:** No buttons, island or logo. The screen is the point, and the page does not promise a certain phone.
- **Live, not a picture file:** The screen is made of elements, so it follows the tint and dark mode with the rest of the page.
- **Said in words:** For a screen reader the whole phone is one picture, with a sentence that says what is on it.

## Values

| Part | Value | Basis |
| --- | --- | --- |
| Size | 280 × 580 pt; the screen is 260 × 560 pt | Chosen |
| Corners | 52, 50 and 42 pt, concentric | Foundations |
| Rim and bezel | 2 and 8 pt, a grey and near black that never take the tint | Pages |
| Text size | Does not follow the reader's, as in any picture | Chosen |

## Code

- Web, the markup underneath in short, not the component: `assets/web/snippets/PhoneFrame.html`
- Web, the component: `assets/web/entries/phone-frame/PhoneFrame.css`
- Web, the component: `assets/web/entries/phone-frame/PhoneFrame.js`
- On the web it also needs the files every page needs, listed in `SKILL.md`
