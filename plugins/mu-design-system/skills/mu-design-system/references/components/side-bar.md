<!-- Made from the page. Do not edit here. -->

# Sidebar

Every place there is, in one list that stays while the page changes. The one beside this page is the same component.

- **Level:** Component
- **Source:** Made for this page

## Properties

| Property | Controls | What it decides | Values | Starts as |
| --- | --- | --- | --- | --- |
| across | Look | Links side by side where there is room, for a list above what it opens | true, false | false |
| current | State | The place you are in | One of the addresses | None |
| label | Content | Spoken for the list | Text | Needed |
| groups | Content | Groups of links, each with a title. One without a title comes first | [{ title, items: [[label, href], ...] }, ...] | Needed |
| onSelect | Event | Hears every link before it is followed | A function | Nothing |

## On each platform

### iOS

System

- **Built from:** NavigationSplitView with a List and its sections; TabView with .sidebarAdaptable where there are few places
- **Leans on or sets:** Titles, symbols and the tint. No background of our own, so that Liquid Glass shows
- **Ours:** Nothing

### Android

System

- **Built from:** On a large screen NavigationRail, or PermanentNavigationDrawer for many places; ModalNavigationDrawer on a phone
- **Leans on or sets:** Colours, through the theme
- **Ours:** Nothing

### Web

Custom

- **Built from:** Native links and lists in a nav element, and a native popover when there is little room
- **Leans on or sets:** The browser's own links, history and focus
- **Ours:** The layout, and the mark on the current place

## States

- **First place**: Marked with the quiet tint
- **Inside a group**: The mark moves, nothing else does

## What makes it work

- **One mark:** The current place has a quiet tint behind it and tint-ink on it. Everything else is soft.
- **Places first, parts after:** The main places stand at the top without a heading, so they are always there. The groups follow in the order the system is built in.
- **It keeps up:** While you read Foundations, the mark follows the section you are in, and the list scrolls to keep it in view.
- **Little room:** Under 64 rem the list leaves the side and opens from a button in the bar. It closes when you choose.
- **Room to press:** Rows are 28 pt with a mouse and 44 pt with a finger.

## Values

| Part | Value | Basis |
| --- | --- | --- |
| Row | 28 pt, 44 with a finger | Foundations |
| Text | small; group titles 600 | Foundations |
| Mark | tint-fill and tint-ink, corner 8 pt | Foundations |
| Between groups | 24 pt | Foundations |
| Width here | 15 rem | Chosen |

## Code

- iOS: `assets/ios/SideBar.swift`
- Web, the markup underneath in short, not the component: `assets/web/snippets/SideBar.html`
- Web, the component: `assets/web/entries/side-bar/SideBar.css`
- Web, the component: `assets/web/entries/side-bar/SideBar.js`
- On the web it also needs the files every page needs, listed in `SKILL.md`
