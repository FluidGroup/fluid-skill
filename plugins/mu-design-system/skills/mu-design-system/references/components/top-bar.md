<!-- Made from the page. Do not edit here. -->

# Top bar

Where you are, where else you can go, and a search. The bar of this page is the same component, with a name in place of the links, since a sidebar holds them there. Press the search to see it open over the links.

- **Level:** Component
- **Made of:** Search field
- **Source:** Made for this page

## Properties

| Property | Controls | What it decides | Values | Starts as |
| --- | --- | --- | --- | --- |
| current | State | The place you are in | One of the addresses | The first link |
| label | Content | Spoken for the links | Text | Needed |
| home | Content | What the mark is called, and where it leads | [label, href] | Needed |
| name | Content | Beside the mark, where a sidebar holds the links | Text | None |
| links | Content | The places, each a label and an address | [[label, href], ...] | Empty |
| leading | Content | Before the mark, such as the button that opens the sidebar | An element | None |
| search | Content | A search field, which takes the free room | An element | None |
| trailing | Content | One more thing at the end | An element | None |
| onSelect | Event | Hears every link before it is followed | A function | Nothing |

## On each platform

### iOS

System

- **Built from:** TabView, with a tab of role .search; NavigationStack and .toolbar inside each tab
- **Leans on or sets:** Titles, symbols and the tint. No background of our own, so that Liquid Glass shows
- **Ours:** Nothing

### Android

System

- **Built from:** TopAppBar with NavigationBar, or NavigationRail on a large screen
- **Leans on or sets:** Colours, through the theme. At most five places
- **Ours:** Nothing

### Web

Custom

- **Built from:** Native links in a nav element, and the search field of this system
- **Leans on or sets:** The browser's own links, history and focus
- **Ours:** The layout, and the search that opens over the links

## States

- **First view**: The current link in ink
- **Second view**: The others in soft
- **Searching**: The search takes the links' place

## What makes it work

- **Ink says where you are:** The current link is ink and the others are soft. Weight and size stay the same, so nothing shifts when you move.
- **No tint on the links:** The bar is always there, so it stays quiet. Only the mark takes tintColor.
- **Narrow, the search opens over the links:** It takes the room that is left and, while it is used, the links' place too. Clear it, and the links are back.
- **Many places:** Three or four links fit here. With more, a sidebar holds them, and the bar keeps the name and the search.
- **It goes by its own width:** The layout follows the space the bar has, not the size of the window. That is why this small one behaves like the bar on a phone.

## Values

| Part | Value | Basis |
| --- | --- | --- |
| Height | 68 pt, links 44 pt | Chosen |
| Links | strong; control when narrow | Foundations |
| Colour | ink and soft on ground | Foundations |
| Mark | 28 pt, corner small, tint-color | Foundations |
| Gaps | 24 pt, 4 pt when narrow | Foundations |
| Narrow | Up to 620 pt; the mark goes at 340 pt | Chosen |
| Search | At most 340 pt wide | Chosen |

## Code

- iOS: `assets/ios/TopBar.swift`
- Web, the markup underneath in short, not the component: `assets/web/snippets/TopBar.html`
- Web, the component: `assets/web/entries/top-bar/TopBar.css`
- Web, the component: `assets/web/entries/top-bar/TopBar.js`
- On the web it also needs the files of Search field (`references/components/search-field.md`), before its own, and the files every page needs, listed in `SKILL.md`
