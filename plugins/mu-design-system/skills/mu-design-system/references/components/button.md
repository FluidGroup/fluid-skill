<!-- Made from the page. Do not edit here. -->

# Button

Three strengths, and one kind that lies above content, in two shapes. It can also stay on, and say how many there are. All colour comes from tintColor: change it with the dot in the bar. The buttons on this page are the same component.

- **Level:** Primitive
- **Used in:** Filter chips, Code block, Dialog
- **Source:** Made for this system, plus two screenshots

## Properties

| Property | Controls | What it decides | Values | Starts as | On iOS |
| --- | --- | --- | --- | --- | --- |
| kind | Look | How much it asks for attention | filled, soft, plain, floating | filled | .buttonStyle |
| size | Look | Height, padding and label | compact, regular, large | large | .controlSize |
| shape | Look | The corners | capsule, rounded | capsule | .buttonBorderShape |
| iconOnly | Look | The label is only spoken, and the button as wide as it is high | true, false | false | .labelStyle(.iconOnly) |
| key | Look | Shows the key that does the same. A dialog listens for it; anywhere else the screen has to | esc, return | None | .keyboardShortcut |
| chosen | State | Whether it is on now. On or off then decides the face, in place of kind | true, false, or null for one that does not stay on | None | Toggle, isOn: |
| disabled | State | Cannot be pressed | true, false | false | .disabled |
| label | Content | The words, or what is spoken for an icon alone | Text | Needed | Text |
| icon | Content | A drawing before the label | A path on a 20 × 20 grid | None | Label |
| count | Content | How many there are, after the label | A number | None | Text in the label |
| href | Content | Makes it a link to there | Text | None | Link |
| onPress | Event | Runs when it is pressed. While its promise is open, no other press counts | A function | Nothing | action |

## On each platform

### iOS

System

- **Built from:** Button with .borderedProminent (filled), .bordered (soft), .borderless (plain) and, from iOS 26, .glassProminent (floating). One that stays on is Toggle with .button
- **Leans on or sets:** The tint, the border shape, the control size, and a black label on pale tints
- **Ours:** Nothing. Drawing, press, hover and focus are the system's

### Android

System

- **Built from:** Material 3: Button (filled), FilledTonalButton (soft), TextButton (plain), ExtendedFloatingActionButton (floating). One that stays on is ToggleButton
- **Leans on or sets:** Colours, through the theme's colour roles. The shape is Material's own full one or the theme's medium corner; heights and ripple stay Material's
- **Ours:** Nothing

### Web

Custom

- **Built from:** Button of UI SDK, around a native button. One that stays on is its Toggle
- **Leans on or sets:** Pressing, on and off, disabled and pending come from UI SDK
- **Ours:** The look: faces, two continuous shapes, three heights, press spring

## Adapted to the system

- **Original**: As measured from the screenshot
- **This system**: floating, tintColor set to a near gold

| Part | Original | This system |
| --- | --- | --- |
| Face | Deep gold #9b6805 | float (a deep shade of tintColor) |
| Rim | Bright gold #b57700, about 1 pt inside | rim, 1 pt inside |
| Label | White, 13 pt, fairly heavy | on-float, label |
| Height | About 29 pt | compact 28 pt (36 and 44 pt too) |
| Side padding | About 12.5 pt | 12 pt |
| Corners | Capsule | Continuous capsule |
| Pressed | Not visible in a screenshot | Same as the other buttons |

## States

- **Kinds**: filled, soft, plain, floating
- **Pressed**: 97%, opacity 80%
- **Disabled**: Loses its colour
- **Stays on**: Off, on, each with a count
- **Rounded**: Corners of 8, 11, 14 pt
- **Heights**: 28, 36, 44 pt
- **Icon only**: A circle, icon in the centre

## What makes it work

- **Strength is in the face:** filled is tintColor itself, soft a thin mix of it, plain no face at all. Size and weight never carry the difference.
- **Above content: deep face, lit rim:** floating puts a deep shade of tintColor inside a slightly brighter rim of the same colour. The face is deep enough for white text, even with yellow. The hover capsule uses the same colours.
- **Meaning before look:** kind, size and shape are properties: they say how a button looks. What it is for is said one layer up, in Semantics, and a place there decides the shape: rounded in a box such as a dialog, a capsule elsewhere.
- **Stays on, or not:** chosen makes it a button that is on or off. Off it has the quiet face of what can be chosen, on it is filled. A row of them where one is on is the filter chips.
- **The label fits the colour:** tintColor stays exactly as picked and the label adapts: white as long as white is seen better, black on bright colours such as yellow.
- **Pale tints still read:** Labels of soft and plain are the tint made darker in light mode and lighter in dark mode, until they read.
- **Disabled means no tint:** If it has the tint, it can be pressed. That holds across the whole screen.
- **Small but easy to hit:** At 28 and 36 pt the look stays the same while the area a finger can press grows to 44 pt.

## Values

| Part | Value | Basis |
| --- | --- | --- |
| Height | compact 28 pt, regular 36 pt, large 44 pt | Foundations |
| Side padding | 12, 16, 24 pt; one that stays on 12, 12, 16 | Foundations |
| Label to count | 8 pt, the count in regular weight | Foundations |
| Label | label at 28 pt, control at 36 and 44 pt | Foundations |
| Shape: capsule | Continuous, at least 1.8 times as wide as high | Foundations |
| Shape: rounded | Continuous, 8, 11, 14 pt by height: about a third of it, as measured in a dialog | Foundations |
| Icon only | As wide as it is high, no side padding: a circle, or a rounded square | Chosen |
| Colour | tint-color, on-tint-color, tint-fill, tint-ink, float, rim, on-float; off: fill and ink | Foundations |
| Names of the kinds | filled, soft, plain, floating | Chosen |
| Pressed | Shrinks to 97%, opacity 80% | Chosen |
| Press spring | press | Foundations |
| Disabled | Face fill, label soft | Chosen |
| Reduce Motion | No shrinking, only opacity | Chosen |

## Code

- iOS: `assets/ios/ActionButton.swift`
- Android: `assets/android/ActionButton.kt`
- Web, the markup underneath in short, not the component: `assets/web/snippets/ActionButton.html`
- Web, the component: `assets/web/entries/button/ActionButton.css`
- Web, the component: `assets/web/entries/button/ActionButton.js`
- On the web it also needs the files every page needs, listed in `SKILL.md`
