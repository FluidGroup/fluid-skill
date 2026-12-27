<!-- Made from the page. Do not edit here. -->

# Filter chip

Narrows a list to one kind, and says how many there are before you press. The filters above the gallery and the tags beside each component are the same component.

- **Level:** Primitive
- **Source:** Made for this page

## Properties

| Property | Controls | What it decides | Values | Starts as | In SwiftUI |
| --- | --- | --- | --- | --- | --- |
| size | Look | Height and side padding | regular, large | large | .controlSize |
| chosen | State | Whether it filters now | true, false, or null for a tag | false | isOn: |
| disabled | State | Cannot be pressed | true, false | false | .disabled |
| label | Content | The words | Text | Needed | Text |
| count | Content | How many there are, after the label | A number | None | Text in the label |
| onPress | Event | Asks for a change. The chip changes when setChosen is called | A function | Nothing | action |

## On each platform

### iOS

System

- **Built from:** Toggle with .button, since iOS has no chip
- **Leans on or sets:** The tint, a capsule border shape, and the count in the label
- **Ours:** Nothing

### Android

System

- **Built from:** FilterChip of Material 3; AssistChip for a tag that only leads somewhere
- **Leans on or sets:** Colours, through the theme, and the count in the label. The corners stay Material's
- **Ours:** Nothing

### Web

Custom

- **Built from:** Toggle of UI SDK, or its Button for a tag
- **Leans on or sets:** Pressed state and events come from UI SDK
- **Ours:** The look, and the count

## States

- **One chosen**: The chosen chip takes tintColor
- **Pressed**: 97%
- **Disabled**: Loses its colour
- **Tags**: 36 pt, no count, never chosen

## What makes it work

- **The number comes first:** Each chip carries its count in a lighter weight, so an empty or tiny result is no surprise.
- **One at a time:** Choosing a chip lets go of the others. All is a chip too, so there is always one chosen and always a way back.
- **Chosen means tint:** Only the chosen chip has tintColor. The rest share the quiet fill of things to press.
- **A chip or a segmented control:** Use chips when the choices are many, differ in length or wrap to a second line. For two to four fixed choices, use the segmented control.

## Values

| Part | Value | Basis |
| --- | --- | --- |
| Height | regular 36 pt, large 44 pt | Foundations |
| Side padding | 12, 16 pt | Foundations |
| Label | control; the count in regular weight | Foundations |
| Label to count | 8 pt | Foundations |
| Between chips | 4 pt | Foundations |
| Corners | Continuous capsule, at least 1.8 times as wide as high | Foundations |
| Colour | fill and ink; chosen: tint-color and on-tint-color | Foundations |
| Pressed | Shrinks to 97% | Chosen |
| Reduce Motion | No shrinking | Chosen |

## Code

- iOS: SwiftUI: `assets/swift/FilterChip.swift`
- Web, in short: `assets/web/snippets/FilterChip.html`
- Web, the component: `assets/web/entries/filter-chip/FilterChip.css`
- Web, the component: `assets/web/entries/filter-chip/FilterChip.js`
