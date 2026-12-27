<!-- Made from the page. Do not edit here. -->

# Site bar

At the top it is part of the page. Once the page moves, it draws in to a floating capsule and lets the page through. Open the sample page and scroll to see it.

- **Level:** Page part
- **Source:** Read from an existing landing page; the words and screens are made up

## Properties

| Property | Controls | What it decides | Values | Starts as |
| --- | --- | --- | --- | --- |
| follow | State | Floats by itself once the page is scrolled | true, false | false |
| floating | State | Starts afloat | true, false | false |
| name | Content | The name of the app | Text | Needed |
| href | Content | Where the name leads | Text | # |
| mark | Content | The app’s mark | An element | None |
| links | Content | The parts of the page, each a label and an address | [[label, href], ...] | Empty |
| action | Content | The one button | An element | None |
| onSelect | Event | Hears every link before it is followed | A function | Nothing |

## On each platform

### iOS

Web only

- **In an app instead:** NavigationStack and .toolbar, which float and show glass by themselves

### Android

Web only

- **In an app instead:** TopAppBar with a scroll behaviour

### Web

Custom

- **Built from:** A header with native links, and the button of this system
- **Leans on or sets:** The browser's own links and scrolling
- **Ours:** The drawing in, the glass and the edge

## States

- **At the top**: As wide as the page
- **Floating**: 700 pt at most, 12 pt from the top

## What makes it work

- **One number moves all of it:** Width, distance from the top, glass and edge follow the same value from 0 to 1, so nothing arrives before the rest.
- **It turns back midway:** Scroll up while it draws in and it opens again from where it is.
- **The button sits in the curve:** 36 pt high in a bar of 56, 10 pt from the edge: the two capsules share a centre.
- **The mark stays clear of the curve:** The mark has no capsule of its own, so it starts 22 pt in, more than the button's 10. That is where it sits evenly once it is blurred; see Balance without a shared centre, in Foundations.
- **Little room:** On a phone only the name and the action stay. The page is short enough to be its own menu.
- **Less glass:** With Reduce Transparency the floating bar is solid.

## Values

| Part | Value | Basis |
| --- | --- | --- |
| Height | 56 pt | Pages |
| Width | The page's, then 700 pt at most | Pages |
| Floats after | 32 pt of scrolling, 12 pt from the top | Pages |
| Spring | close | Foundations |
| Glass | surface at 78%, blur 20 pt | Chosen |
| Edge | line, 1 pt | Foundations |
| Inside, floating | 22 pt before the mark, 10 pt after the button | Foundations |
| Action | filled, 36 pt | Foundations |

## Code

- Web, the markup underneath in short, not the component: `assets/web/snippets/SiteBar.html`
- Web, the component: `assets/web/entries/site-bar/SiteBar.css`
- Web, the component: `assets/web/entries/site-bar/SiteBar.js`
- On the web it also needs the files every page needs, listed in `SKILL.md`
