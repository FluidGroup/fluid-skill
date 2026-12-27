<!-- Made from the page. Do not edit here. -->

# Filter chips

A row of buttons that stay on, one at a time. It narrows a list to one kind, and says how many there are before you press. The filters above the gallery are the same component.

- **Level:** Component
- **Made of:** Button
- **Source:** Made for this page

## Properties

| Property | Controls | What it decides | Values | Starts as |
| --- | --- | --- | --- | --- |
| size | Look | Height and label | compact, regular, large | large |
| disabled | State | Cannot be pressed | true, false | false |
| value | State | The filter that is on | One of the filters | The first |
| options | Content | The filters, each a label, a value and, if you like, how many it finds | [[label, value, count], ...] | Needed |
| label | Content | Spoken for the whole row | Text | None |
| onChange | Event | Gets the value of a new filter | A function | Nothing |

## On each platform

### iOS

System + custom

- **Built from:** Toggle with .button for each, since iOS has no chip
- **Leans on or sets:** The tint, a capsule border shape, and the count in the label
- **Ours:** The row, and that one is always on

### Android

System

- **Built from:** A row of Material 3's FilterChip
- **Leans on or sets:** Colours, through the theme, and the count in the label. The corners stay Material's
- **Ours:** Nothing

### Web

Custom

- **Built from:** The button of this system, one for each filter
- **Leans on or sets:** On, off and events come from UI SDK, through the button
- **Ours:** The row, and that one is always on

## States

- **One on**: It takes tintColor
- **Pressed**: As the button
- **Disabled**: Loses its colour
- **Lower**: 36 pt, for a row of settings

## What makes it work

- **Buttons in a row:** Look, press and count all come from the button. What this adds is the row, and that one of them is on.
- **The number comes first:** Each chip carries its count in a lighter weight, so an empty or tiny result is no surprise.
- **One at a time:** Choosing a chip lets go of the others. All is a chip too, so there is always one on and always a way back.
- **Chosen means tint:** Only the chip that is on has tintColor. The rest share the quiet fill of things to choose.
- **Chips or a segmented control:** Use chips when the choices are many, differ in length or wrap to a second line. For two to four fixed choices, use the segmented control.

## Values

| Part | Value | Basis |
| --- | --- | --- |
| Chip | The button with chosen set: 28, 36, 44 pt | Button |
| Between chips | 4 pt | Foundations |
| Always one on | The first, unless told otherwise | Chosen |

## Code

- iOS: `assets/ios/FilterChips.swift`
- Web, the markup underneath in short, not the component: `assets/web/snippets/FilterChips.html`
- Web, the component: `assets/web/entries/filter-chips/FilterChips.css`
- Web, the component: `assets/web/entries/filter-chips/FilterChips.js`
- On the web it also needs the files of Button (`references/components/button.md`), before its own, and the files every page needs, listed in `SKILL.md`
