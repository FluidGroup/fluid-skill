<!-- Made from the page. Do not edit here. -->

# Colour swatches

A few good colours, and any other. This one is a sample and changes only itself. The dot in the bar opens the same component, and that one recolours the page.

- **Level:** Component
- **Source:** Made for this page

## Properties

| Property | Controls | What it decides | Values | Starts as |
| --- | --- | --- | --- | --- |
| custom | Look | Any other colour can be picked too | true, false | true |
| value | State | The colour that is chosen | A colour | The first |
| options | Content | The colours to choose from, each a name, a light and a dark value | [[name, light, dark], ...] | Needed |
| label | Content | Spoken for the row | Text | Needed |
| onChange | Event | Gets the colour of a new choice | A function | Nothing |

## On each platform

### iOS

System + custom

- **Built from:** ColorPicker for any colour. iOS has nothing for a few chosen ones
- **Leans on or sets:** The label
- **Ours:** The row of presets: buttons with the selected trait, 44 pt each, the tick of SF Symbols

### Android

Custom

- **Built from:** Material 3 has no colour picker
- **Leans on or sets:** Radio button semantics for TalkBack, Material's ripple and 48 dp to press
- **Ours:** The row of wells and the name under it

### Web

Custom

- **Built from:** Radio group of UI SDK for the presets, and the browser's colour input under a well of ours
- **Leans on or sets:** The value, one stop for Tab, and the arrow keys come from UI SDK
- **Ours:** The wells, the tick that fits the colour, the name

## States

- **Chosen**: A tick on the colour itself
- **On a bright colour**: The tick turns black
- **Your own**: The last well takes the colour
- **Presets only**: No colour of your own

## What makes it work

- **The tick fits the colour:** It is white or black, whichever is seen better, by the same rule as the text on a button.
- **The name is written out:** Name and value stand under the row, so the choice doesn't rest on telling two colours apart.
- **28 pt to see, 44 pt to press:** The wells are small and calm, but their areas touch, so there are no dead gaps between them.
- **The real picker lies unseen on top:** Browsers draw a colour input in their own ways, an oval among them. Here the well is drawn and the real input covers it, transparent.
- **Swatches or colour capsules:** Swatches for a setting, with any other colour too. Colour capsules for the colours a thing comes in.

## Values

| Part | Value | Basis |
| --- | --- | --- |
| Well | Circle, 28 pt | Foundations |
| Pressable area | 44 pt | Foundations |
| Name | small; the value in soft | Foundations |
| Tick | on-tint-color, 16 pt, line 2 pt | Foundations |
| Presets | The seven tints of the foundations | Foundations |
| Pressed | Shrinks to 97% | Chosen |
| Focus ring | Inside the edge: ink 2 pt, then ground 2 pt | Chosen |
| Reduce Motion | No shrinking | Chosen |

## Code

- iOS: `assets/ios/ColorSwatches.swift`
- Web, the markup underneath in short, not the component: `assets/web/snippets/ColorSwatches.html`
- Web, the component: `assets/web/entries/color-swatches/ColorSwatches.css`
- Web, the component: `assets/web/entries/color-swatches/ColorSwatches.js`
- On the web it also needs the files every page needs, listed in `SKILL.md`
