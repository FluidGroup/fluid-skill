<!-- Made from the page. Do not edit here. -->

# Split section

Words on one side and the thing itself on the other. The next one changes sides. With two views, a switch under the picture turns once by itself to show that it can.

- **Level:** Page part
- **Made of:** Segmented control, Statement
- **Source:** Read from an existing landing page; the words and screens are made up

## Properties

| Property | Controls | What it decides | Values | Starts as |
| --- | --- | --- | --- | --- |
| side | Look | Where the picture stands | start, end | end |
| panel | Look | A surface under the picture, or a dark one under everything | none, picture, whole | none |
| statement | Content | The words | What Statement takes | Needed |
| actions | Content | Buttons under the words | [element, ...] | Empty |
| meta | Content | One small line under the buttons | Text | None |
| picture | Content | The thing itself | An element | None |
| views | Content | Several pictures with a switch, each a label and an element | [[label, element], ...] | None |
| onView | Event | Gets the number of the picture that is shown | A function | Nothing |

## On each platform

### iOS

Web only

- **In an app instead:** One screen per point in a TabView with .page

### Android

Web only

- **In an app instead:** HorizontalPager with one point per page

### Web

Custom

- **Built from:** A section with the statement, a figure, and the segmented control of this system for two views
- **Leans on or sets:** UI SDK, through the segmented control
- **Ours:** The layout, the panels and the arrival

## States

- **Opening**: The picture on a panel, one action
- **The dark one**: At most once on a page
- **On a phone**: Words first, whatever the side

## What makes it work

- **One point per part:** One statement, at most three points and one picture. A second point is a second part.
- **Sides change, order does not:** The words come first in the page's order on either side, so a phone and a screen reader get them first.
- **The switch turns once:** 1.6 s after the picture is seen it shows the second view, unless you were faster. With Reduce Motion it waits for you.
- **Dark by scheme, not by hand:** The dark part sets the colour scheme for what is in it, and every colour brings its dark twin. On a dark page it is a raised panel instead.

## Values

| Part | Value | Basis |
| --- | --- | --- |
| Columns | Two of one width, 64 pt apart; one under 47 rem of room | Pages |
| Panel | surface, corner 40 pt | Pages |
| Action | 32 pt under the words; the small line 16 pt under it | Foundations |
| Switch | soft, 36 pt, 24 pt under the picture | Foundations |
| Arriving | 24 pt up, 70 ms from one line to the next | Pages |

## Code

- Web, the markup underneath in short, not the component: `assets/web/snippets/SplitSection.html`
- Web, the component: `assets/web/entries/split-section/SplitSection.css`
- Web, the component: `assets/web/entries/split-section/SplitSection.js`
- On the web it also needs the files of Segmented control (`references/components/segmented.md`) and Statement (`references/components/statement.md`), before its own, and the files every page needs, listed in `SKILL.md`
