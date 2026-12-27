<!-- Made from the page. Do not edit here. -->

# Search field

Finds as you type, with no button to press. The field in the bar is the same component; the / key moves there from anywhere on this page.

- **Level:** Primitive
- **Used in:** Top bar
- **Source:** Made for this page

## Properties

| Property | Controls | What it decides | Values | Starts as | On iOS |
| --- | --- | --- | --- | --- | --- |
| size | Look | Height and side padding | regular, large | large | Set by the system |
| disabled | State | Cannot be typed in | true, false | false | .disabled |
| value | Content | The text in it | Text | None | text: |
| placeholder | Content | The word in the empty field | Text | Search | prompt: |
| label | Content | Spoken for the field | Text | Search | The prompt |
| id | Content | Its id in the page | Text | None | – |
| onInput | Event | Gets the text at every change | A function | Nothing | .onChange(of:) |

## On each platform

### iOS

System

- **Built from:** .searchable(text:), which the system places by itself
- **Leans on or sets:** The prompt, and suggestions where they help
- **Ours:** Nothing. A search inside a sheet or a form uses it too, in a NavigationStack of its own

### Android

System

- **Built from:** SearchBar of Material 3, or DockedSearchBar on a large screen
- **Leans on or sets:** The placeholder and the colours, through the theme
- **Ours:** Nothing

### Web

Custom

- **Built from:** Input, Input group and Input clear of UI SDK, around a native input
- **Leans on or sets:** Clearing, Escape and returning the focus come from UI SDK
- **Ours:** The look, the focus ring inside, and / to get there

## States

- **Empty**: Placeholder in soft
- **Focused**: The ring is inside the field
- **Typed**: Text in ink
- **Disabled**: Text and icon in soft

## What makes it work

- **The whole capsule is the target:** A press anywhere, the magnifier included, puts the cursor in the text.
- **Cleared in one press:** Once there is text, a cross stands at the end. It empties the field and leaves the cursor in it.
- **The ring lies inside:** The focus ring is ink, 2 pt, drawn inside the edge, so nothing around the field moves or gets cut.
- **No tint:** Searching is always possible and nothing is chosen yet, so the field stays quiet and leaves tintColor to the results.
- **16 pt text:** On an iPhone, a web page zooms in when the text of a field is smaller.

## Values

| Part | Value | Basis |
| --- | --- | --- |
| Height | regular 36 pt, large 44 pt | Foundations |
| Side padding | 12, 16 pt | Foundations |
| Icon to text | 8 pt | Foundations |
| Text | body, 16 pt | Foundations |
| Corners | Continuous capsule | Foundations |
| Colour | fill, ink, soft | Foundations |
| Icon | 20 pt, line 1.7 pt | Chosen |
| Focus ring | 2 pt, 4 pt inside the edge | Chosen |
| Width in the bar | At most 340 pt | Chosen |

## Code

- iOS: `assets/ios/SearchField.swift`
- Web, the markup underneath in short, not the component: `assets/web/snippets/SearchField.html`
- Web, the component: `assets/web/entries/search-field/SearchField.css`
- Web, the component: `assets/web/entries/search-field/SearchField.js`
- On the web it also needs the files every page needs, listed in `SKILL.md`
