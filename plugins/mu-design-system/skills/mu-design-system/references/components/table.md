<!-- Made from the page. Do not edit here. -->

# Table

Short facts side by side. The values, the comparisons and the list of what is not used on this page are this table.

- **Level:** Component
- **Source:** Made for this page

## Properties

| Property | Controls | What it decides | Values | Starts as |
| --- | --- | --- | --- | --- |
| quiet | Look | Columns that stay in the background | Numbers of columns, from 0 | Empty |
| strong | Look | Picks out single cells | A function of a cell | None |
| heads | Content | The words over the columns | [word, ...] | Needed |
| rows | Content | The rows. The first cell of each names it. A cell is text, or an element such as a link | [[cell, ...], ...] | Needed |

## On each platform

### iOS

System

- **Built from:** Table on iPad and Mac; List with LabeledContent on iPhone
- **Leans on or sets:** Text styles, and which columns step back
- **Ours:** Nothing

### Android

Custom

- **Built from:** Material 3 has no table. A few facts are ListItems; more are a LazyColumn of rows
- **Leans on or sets:** ListItem's text styles and dividers, headings marked for TalkBack
- **Ours:** Columns of one width, on large screens

### Web

Custom

- **Built from:** A native table element. UI SDK has no plain table and none is needed
- **Leans on or sets:** The browser's own table semantics
- **Ours:** The look, and columns that step back

## States

- **A quiet column**: The basis steps back
- **Comparison**: The original steps back
- **Long text**: Wraps inside its column

## What makes it work

- **Lines, and nothing else:** A thin line under each row is enough to follow it across. No boxes, no stripes, no colour behind the head.
- **Quiet columns:** The column that only explains is soft, so the eye goes to the one that answers.
- **One cell can speak up:** A single cell takes a heavier weight when it differs from the rest, such as a value that was chosen and not measured.
- **Digits of one width:** Numbers line up from row to row.

## Values

| Part | Value | Basis |
| --- | --- | --- |
| Text | small, digits of one width | Foundations |
| Cell padding | 12 pt above, below and after | Foundations |
| Line | line, 1 pt | Foundations |
| Head and quiet columns | soft | Foundations |
| The cell that speaks up | Weight 600 | Chosen |

## Code

- iOS: `assets/ios/DataTable.swift`
- Web, the markup underneath in short, not the component: `assets/web/snippets/DataTable.html`
- Web, the component: `assets/web/entries/table/DataTable.css`
- Web, the component: `assets/web/entries/table/DataTable.js`
- On the web it also needs the files every page needs, listed in `SKILL.md`
