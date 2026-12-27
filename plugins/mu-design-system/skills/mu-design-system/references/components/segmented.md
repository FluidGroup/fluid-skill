<!-- Made from the page. Do not edit here. -->

# Segmented control

One choice out of a few. A quiet highlight marks it, and every label keeps its colour. Press a choice and the highlight slides there, or drag it. On a keyboard, use the arrow keys.

- **Level:** Primitive
- **Used in:** Split section
- **Source:** Made for this system

## Properties

| Property | Controls | What it decides | Values | Starts as | On iOS |
| --- | --- | --- | --- | --- | --- |
| size | Look | Height and label | compact, regular, large | large | .controlSize |
| equal | Look | Every choice as wide as the others | true, false | false | Always, by the system |
| disabled | State | Cannot be pressed | true, false | false | .disabled |
| value | State | The choice that is made | One of the choices | The first | selection: |
| options | Content | The choices, each a label and a value | [[label, value], ...] | Needed | The tagged content |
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
- **Ours:** The highlight, which can be dragged, and the lines between the choices

## States

- **Chosen**: A step lighter than the track
- **On its way**: The line it passes is gone
- **Disabled**: The words step back
- **Heights**: 28, 36 pt

## What makes it work

- **A highlight, not a fill:** The chosen one is only a step lighter than the track, so words and icons on it need no other colour. tintColor is left for what matters more, like the main button.
- **Lines between the others:** A thin line parts two choices when neither is chosen. It fades as the highlight comes near, and returns behind it.
- **Press or drag:** The highlight stays right under the finger, and settles on the nearest choice when let go.
- **The highlight fits each word:** When words differ in length, the width changes on the way. Choices can also share one width.
- **When it has to be clearer:** With more contrast asked for, the highlight gets an outline and the lines their full strength. A screen reader is told which one is chosen.
- **Change your mind midway:** Press another choice while it moves and it turns from where it is, at the speed it has.

## Values

| Part | Value | Basis |
| --- | --- | --- |
| Height | compact 28 pt, regular 36 pt, large 44 pt | Foundations |
| Gap around the highlight | 4 pt, concentric with the track | Foundations |
| Highlight width | The word and 16 pt on each side, at least 1.8 times the height | Foundations |
| Label | label at 28 pt, control at 36 and 44 pt | Foundations |
| Colour | lift on fill; every label in ink | Foundations |
| Slide spring | close (the one that does not overshoot) | Foundations |
| Lines | 1 pt wide, half the height, soft at 35%; gone beside the highlight, whole from 12 pt away | Chosen |
| Held | The highlight shrinks to 96% | Chosen |
| Drag starts | After 4 pt | Chosen |
| Reduce Motion | The highlight moves at once | Chosen |

## Code

- iOS: `assets/ios/SegmentedControl.swift`
- Web, the markup underneath in short, not the component: `assets/web/snippets/SegmentedControl.html`
- Web, the component: `assets/web/entries/segmented/SegmentedControl.css`
- Web, the component: `assets/web/entries/segmented/SegmentedControl.js`
- On the web it also needs the files every page needs, listed in `SKILL.md`
