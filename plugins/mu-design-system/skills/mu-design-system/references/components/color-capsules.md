<!-- Made from the page. Do not edit here. -->

# Colour capsules

One colour out of a few, and any other if you like. The chosen one stretches from a circle into a capsule, so the choice shows without a ring or a tick. The dot in the bar opens the same component, and that one recolours the page.

- **Level:** Component
- **Source:** A screenshot and the page it is from

## Properties

| Property | Controls | What it decides | Values | Starts as |
| --- | --- | --- | --- | --- |
| size | Look | Height. A circle is as wide, the chosen one twice as wide | compact, regular, large | regular |
| named | Look | The name of the chosen colour stands above the row | true, false | true |
| custom | Look | Any other colour can be picked too, from a circle with a plus at the end | true, false | false |
| value | State | The colour that is chosen | One of the values, or with custom any #rrggbb | The first |
| options | Content | The colours, each a name, a paint and, if you like, a value (the name, if left out) and a note beside the name. A paint is a colour or a gradient | [[name, paint, value, note], ...] | Needed |
| label | Content | Spoken for the row | Text | Needed |
| onChange | Event | Gets the value of a new choice; for a colour of one's own, #rrggbb | A function | Nothing |

## On each platform

### iOS

System + custom

- **Built from:** ColorPicker at the end of the row, for any other colour. iOS has nothing for a few chosen ones
- **Leans on or sets:** The label, and the picker as the system draws it
- **Ours:** The row: buttons with the selected trait, 44 pt to press, the shapes, the widths on one spring, the name

### Android

Custom

- **Built from:** Material 3 has no colour picker
- **Leans on or sets:** Radio button semantics for TalkBack, Material's ripple and 48 dp to press
- **Ours:** The shapes, the widths, the name

### Web

Custom

- **Built from:** Radio group of UI SDK, and the browser's colour input under a circle of ours
- **Leans on or sets:** The value, one stop for Tab, and the arrow keys come from UI SDK
- **Ours:** The shapes, the widths on one spring, the name, bringing the choice into sight

## Adapted to the system

- **Original**: As measured from the screenshot
- **This system**: Foundation values only

| Part | Original | This system |
| --- | --- | --- |
| Circles | 36 pt on a phone, 24 pt on a wide page | regular, 36 pt |
| Chosen | 72 pt wide, 52 pt on a wide page | Two heights, 72 pt |
| Between them | 4 pt | 4 pt |
| Ends | Half circles | Continuous capsule |
| Edge | None: the white end of the metal melts into the page | A faint line inside, ink at 12% |
| Name | About 16 pt semibold, #222 | strong, in ink |
| Mark on the choice | None, only the shape | Same |
| More than fit | Run off the edge | Same; the choice comes into sight with a part of the next |
| Change of shape | Not visible in a still | Spring close, chosen here |

## States

- **A pale one**: The faint line holds its edge
- **On its way**: Halfway between two
- **A finish**: A paint can be a gradient
- **Your own**: The last circle takes it
- **For a setting**: Compact, as in this page's bar
- **More than fit**: Live: scroll it sideways, or press one at the edge

## What makes it work

- **The shape says which:** Nothing is laid over the colour, so it is seen as it is, and the choice doesn't rest on telling two colours apart.
- **The row keeps its length:** One gives up as much width as the other takes, on the same spring. The colours between them slide over; everything outside stays where it is.
- **More than fit:** The row runs off the edge and scrolls. A press on one that is partly hidden brings it into sight with a part of the next. Set --cc-edge to the margin of the page and the row runs to the edge of the screen, in line with the name.
- **Never an oval:** While it changes it is always a capsule with full ends. It stops at the circle and does not swing past it.
- **A thing's colour or a setting:** The colour of a thing is the same in light and dark. A colour of the page, such as tintColor, has one for each, and its paint says so with light-dark().
- **Any other colour:** The plus opens the browser's or the system's own picker. The colour that is picked fills the last circle, which stretches like the others. Another press changes it.
- **The real picker lies unseen on top:** Browsers draw a colour input in their own ways, an oval among them. Here the circle is drawn and the real input covers it, transparent.

## Values

| Part | Value | Basis |
| --- | --- | --- |
| Circle | 36 pt (regular) | Measured, and in the foundations |
| Chosen | 72 pt, two heights | Measured |
| Between them | 4 pt | Measured, and in the foundations |
| Pressable area | 44 pt high with a finger | Foundations |
| Name | strong, 4 pt above | Foundations |
| Note beside the name | small, in soft: the value of a colour of your own | Foundations |
| Any other | fill, with a plus of 16 pt in ink | Foundations |
| Edge | ink at 12%, 1 pt | Chosen |
| Change of shape | close, on both at once | Foundations |
| Pressed | Shrinks to 97% | Chosen |
| Focus ring | Inside the edge: ink 2 pt, then ground 2 pt | Chosen |
| Reduce Motion | The widths change at once | Chosen |

## Code

- iOS: `assets/ios/ColorCapsules.swift`
- Web, the markup underneath in short, not the component: `assets/web/snippets/ColorCapsules.html`
- Web, the component: `assets/web/entries/color-capsules/ColorCapsules.css`
- Web, the component: `assets/web/entries/color-capsules/ColorCapsules.js`
- On the web it also needs the files every page needs, listed in `SKILL.md`
