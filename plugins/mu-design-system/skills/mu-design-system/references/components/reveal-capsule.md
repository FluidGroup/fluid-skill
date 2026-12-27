<!-- Made from the page. Do not edit here. -->

# Hover capsule

Rest the mouse on it and a label opens between the icon and the arrow. Tab on a keyboard and a press with a finger show the same label.

- **Level:** Component
- **Source:** Two screenshots and a recording

## Properties

| Property | Controls | What it decides | Values | Starts as |
| --- | --- | --- | --- | --- |
| label | Content | The words that open | Text | Needed |
| icon | Content | What is always seen | The inside of a 16 × 16 SVG | Needed |
| onPress | Event | Runs when it is pressed | A function | Nothing |

## On each platform

### iOS

Custom

- **Built from:** For a pointer, on iPad and Mac. With a finger, use a Button whose label is always shown
- **Leans on or sets:** A system Button inside, so VoiceOver, keyboard and focus work as usual
- **Ours:** The face, the opening width and its spring

### Android

Custom

- **Built from:** The nearest part is ExtendedFloatingActionButton, which opens its label with expanded. With a finger, use that
- **Leans on or sets:** The button role, and Material's hover and focus events
- **Ours:** The face, the opening width and its spring, for a pointer

### Web

Custom

- **Built from:** A primitive of our own, defined with UI SDK's definePrimitive, since it ships nothing like it
- **Leans on or sets:** Changes with a reason, as in every UI SDK part: hover, focus or press
- **Ours:** What opens it and when, the face, the width and its spring

## Adapted to the system

- **Original**: As measured from the recording
- **This system**: Foundation values only

| Part | Original | This system |
| --- | --- | --- |
| Face, rim, hairline | Brownish black #1e1814, #352f2b, #0f0c0a | float, rim, edge (shaded by tintColor) |
| Label and arrow | 13 pt Medium, #bcbab9 | label, on-float |
| Height | 27 pt | compact 28 pt |
| Side padding | 10.5 and 13.2 pt | 12 and 14 pt |
| Corners | Continuous capsule | Same |
| Motion | How it opens and closes in the recording | Kept, as the foundations' open and close |
| Icon | A site's mark | A neutral picture |

## States

- **Closed**: 52 × 28 pt
- **Open**: About 130 × 28 pt

## Width over time

### Open: a little too far, then back

### Close: stops without overshoot

## What makes it work

- **The centre stays put:** It opens 39 pt to each side at once. The mouse stays inside, and once it leaves, the shrinking shape does not chase it.
- **One number moves:** Outline, visible part of the label and position of the arrow all follow from the same width in every frame, so nothing drifts apart when it turns back midway.
- **The label appears, never stretches:** It stands 8 pt from the icon and shows once the arrow has passed. The 20 pt next to the arrow are faded, and the fade is gone just before it is fully open.
- **Waits to open, not to close:** In the recording it opens about 0.25 s after the mouse arrives and closes as soon as it leaves. Passing over does not open it.
- **Fast from the first frame:** It does not ease in: the first frame already covers a good part of the way. The spring starts with a push to match.
- **Rims from one curve:** Hairline, rim and face are insets of one continuous curve, so the rim is even around the ends.

## Values

| Part | Value | Basis |
| --- | --- | --- |
| Height | 28 pt (compact) | Foundations |
| Width | 52 pt → about 130 pt (follows the label) | From the foundations' spacing |
| Face, rim, hairline | float, rim 1 pt, edge 0.5 pt | Foundations |
| Icon | 16 pt, corner mark, 12 pt from the left | Foundations |
| Label | label, on-float | Foundations |
| Open spring | open | Foundations (fitted to the recording) |
| Close spring | close | Foundations (fitted to the recording) |
| Wait before opening | 0.25 s | Foundations (fitted to the recording) |
| Turned back midway | Goes on from its width and speed, no wait | Chosen |
| Pressed | Shrinks to 97%, the arrow drops 1 pt | Chosen |
| With a finger | Opens on press, closes 1.2 s after release | Chosen |
| Reduce Motion | The width changes at once, the label fades in over 0.15 s | Chosen |

## Code

- iOS: `assets/ios/RevealCapsule.swift`
- Web, the markup underneath in short, not the component: `assets/web/snippets/RevealCapsule.html`
- Web, the component: `assets/web/entries/reveal-capsule/RevealCapsule.css`
- Web, the component: `assets/web/entries/reveal-capsule/RevealCapsule.js`
- On the web it also needs the files every page needs, listed in `SKILL.md`
