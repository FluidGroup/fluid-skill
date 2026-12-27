<!-- Made from the page. Do not edit here. -->

# Segmented control

One choice out of a few. Press a choice and the marker slides there, or drag the marker itself. On a keyboard, use the arrow keys.

- **Level:** Primitive
- **Used in:** Split section
- **Source:** Made for this system

## Properties

| Property | Controls | What it decides | Values | Starts as | In SwiftUI |
| --- | --- | --- | --- | --- | --- |
| kind | Look | How much it asks for attention | filled, soft | filled | The system’s own look |
| size | Look | Height and label | compact, regular, large | large | .controlSize |
| equal | Look | Every choice as wide as the others | true, false | false | Always, by the system |
| disabled | State | Cannot be pressed | true, false | false | .disabled |
| value | State | The choice that is made | One of the choices | The first | selection: |
| options | Content | The choices, each a label and a value | A list | Needed | The tagged content |
| label | Content | Spoken for the whole control | Text | None | The title |
| onChange | Event | Gets the value of a new choice | A function | Nothing | .onChange(of:) |

## On each platform

### iOS

System

- **Built from:** Picker with .segmented; .menu at the accessibility text sizes
- **Leans on or sets:** The labels. The marker keeps the system's colour
- **Ours:** Nothing

### Android

System

- **Built from:** Material 3's connected button group, built from ToggleButton; it replaces the older segmented button
- **Leans on or sets:** Colours, through the theme
- **Ours:** Nothing

### Web

Custom

- **Built from:** Segmented control of UI SDK
- **Leans on or sets:** The value, one stop for Tab, and the arrow keys come from UI SDK
- **Ours:** The marker: it can be dragged, and labels change colour at its edge

## States

- **Kinds**: filled, soft
- **On its way**: Labels change at the marker's edge
- **Disabled**: Loses its colour
- **Heights**: 28, 36 pt

## What makes it work

- **Labels change at the edge:** The marker carries a copy of the labels that stands still. As it passes over a word, the colour changes exactly at its edge.
- **Press or drag:** The marker stays right under the finger, and settles on the nearest choice when let go.
- **The marker fits each word:** When words differ in length, the width changes on the way. Choices can also share one width.
- **Two strengths:** filled for the main switch of a screen, soft for settings that stand in a row. Scale and Speed on this page are soft.
- **Change your mind midway:** Press another choice while it moves and it turns from where it is, at the speed it has.

## Values

| Part | Value | Basis |
| --- | --- | --- |
| Height | compact 28 pt, regular 36 pt, large 44 pt | Foundations |
| Gap around the marker | 4 pt in filled (concentric with the track), none in soft | Foundations |
| Marker width | The word and 16 pt on each side, at least 1.8 times the height | Foundations |
| Label | label at 28 pt, control at 36 and 44 pt | Foundations |
| Colour | tint-color in filled, tint-fill in soft | Foundations |
| Slide spring | close (the one that does not overshoot) | Foundations |
| Kinds and names | filled, soft | Chosen |
| Held | The marker shrinks to 96% | Chosen |
| Drag starts | After 4 pt | Chosen |
| Reduce Motion | The marker moves at once | Chosen |

## Code

- iOS: SwiftUI: `assets/swift/SegmentedControl.swift`
- Web, in short: `assets/web/snippets/SegmentedControl.html`
- Web, the component: `assets/web/entries/segmented/SegmentedControl.css`
- Web, the component: `assets/web/entries/segmented/SegmentedControl.js`
