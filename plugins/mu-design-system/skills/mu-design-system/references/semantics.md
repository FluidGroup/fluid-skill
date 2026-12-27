<!-- Made from the page. Do not edit here. -->

# Semantics

The layer on top. It gives looks and colours their meaning, so that a screen says what a thing is and the system decides how that looks.

## Three layers

### Semantics

What it means: primary, cancel, destructive, in a dialog, text-secondary. The only layer a screen has to speak.

### Properties

How it can look: kind, size, shape. Every component has its own, and they carry no meaning.

### Foundations

The values: tintColor, 36 pt, a corner of 11 pt. They know nothing about buttons.

Each layer speaks only to the one below it. A screen says cancel; semantics turns that into soft and rounded; the button turns those into colours and points. So a look can change without touching a screen, and a screen can be read without seeing it.

## Actions

What a button does for the person. Two meanings may look alike and still stay apart: a destructive button is filled like a primary one here, but an iPhone is told that it is destructive.

- **primary**: kind: filled. What this screen is for. At most one on a screen
- **secondary**: kind: soft. Another way on, next to it or on its own
- **quiet**: kind: plain. There when it is looked for, silent otherwise
- **confirm**: kind: filled, key: return. Says yes to a question. Return does it too
- **cancel**: kind: soft, key: esc. Leaves everything as it was. Escape does it too
- **destructive**: kind: filled. Removes something that does not come back. The label says what

| Meaning | On this system | iOS | Android |
| --- | --- | --- | --- |
| primary | kind: filled | .borderedProminent | Button |
| secondary | kind: soft | .bordered | FilledTonalButton |
| quiet | kind: plain | .borderless | TextButton |
| confirm | kind: filled, key: return | .keyboardShortcut(.defaultAction) | confirmButton of a dialog |
| cancel | kind: soft, key: esc | role: .cancel | dismissButton of a dialog |
| destructive | kind: filled | role: .destructive | Button, with the words that say it |

## Places

Where it stands. The place decides size and shape, and has the last word over the meaning.

- **page**: size: large, shape: capsule. On its own, with room around it
- **row**: size: regular, shape: capsule. In a row with other things: a bar, a list of settings
- **box**: size: regular, shape: rounded. Among other things in a box with corners of its own: a dialog, a form
- **over**: kind: floating, size: compact, shape: capsule. Above content that moves under it

## Choices

- **view**: Segmented control. Changes what the screen shows
- **setting**: Segmented control. Changes how it is shown. Can stand in a row with others
- **filter**: Filter chips. Narrows down what is listed, to one kind at a time

## Colours by meaning

A colour is named for what it says, never for how it looks. Components use these names only. Several may share a value today and part tomorrow.

- **text**: ink. Read this. Words and icons
- **text-secondary**: soft. Explains, labels, waits to be filled in
- **text-receding**: recede. Stands back around a highlight, in large text only
- **background**: ground. What everything lies on
- **container**: surface. Holds things that belong together
- **container-inner**: fill. A container inside a container
- **control**: fill. Can be pressed, chosen or typed in
- **selection**: lift. The one chosen among its neighbours. Quiet: words and icons on it keep their colour
- **separator**: line. Two things, not one
- **comparison**: line. What an emphasised figure is measured against
- **focus**: ink. The keyboard is here
- **emphasis**: tintColor. This is the one: the main action, a filter that is on, the figure that counts
- **on-emphasis**: on-tint-color. Words and icons on emphasis
- **emphasis-soft**: tint-fill. Emphasis that can stand beside others: another action, the place you are in
- **emphasis-text**: tint-ink. Emphasised words, on their own or on emphasis-soft
- **disabled**: fill. Not now
- **on-disabled**: soft. Words and icons on what is disabled
- **over**: float. Lies above content that moves
- **on-over**: on-float. Words and icons on what floats
- **over-rim**: rim. The light on its edge
- **over-line**: edge. Where it ends and the content begins

| Meaning | On the web | Value | Colour role in Material 3 |
| --- | --- | --- | --- |
| text | --color-text | ink | onSurface |
| text-secondary | --color-text-secondary | soft | onSurfaceVariant |
| text-receding | --color-text-receding | recede | onSurfaceVariant |
| background | --color-background | ground | surface |
| container | --color-container | surface | surfaceContainer |
| container-inner | --color-container-inner | fill | surfaceContainerHigh |
| control | --color-control | fill | surfaceVariant |
| selection | --color-selection | lift | surfaceBright |
| separator | --color-separator | line | outlineVariant |
| comparison | --color-comparison | line | outlineVariant |
| focus | --color-focus | ink | Set by the system |
| emphasis | --color-emphasis | tint-color | primary |
| on-emphasis | --color-on-emphasis | on-tint-color | onPrimary |
| emphasis-soft | --color-emphasis-soft | tint-fill | secondaryContainer |
| emphasis-text | --color-emphasis-text | tint-ink | onSecondaryContainer |
| disabled | --color-disabled | fill | Set by the system |
| on-disabled | --color-on-disabled | soft | Set by the system |
| over | --color-over | float | primary of the floating button |
| on-over | --color-on-over | on-float | Its content colour |
| over-rim | --color-over-rim | rim | None |
| over-line | --color-over-line | edge | None |

## Properties of each component

Every property of every component, from the components themselves. The page of each one says what they do, and lets you try them.

| Component | Look | State | Content |
| --- | --- | --- | --- |
| Search field | size | disabled | value, placeholder, label, id |
| Segmented control | size, equal | disabled, value | options, label |
| Button | kind, size, shape, iconOnly, key | chosen, disabled | label, icon, count, href |
| Filter chips | size | disabled, value | options, label |
| Colour swatches | custom | value | options, label |
| Top bar | – | current | label, home, name, links, leading, search, trailing |
| Sidebar | across | current | label, groups |
| Card | size, tone | – | content, extent, title, detail, href, heading, id |
| Table | quiet, strong | – | heads, rows |
| Code block | tone, wrap, whole, copy | – | text, note |
| Colour capsules | size, named | value | options, label |
| Dialog | shape | – | title, text, icon, answers |
| Hover capsule | – | – | label, icon |

## Using and adding meanings

1. **Say the meaning first.** Look for a meaning and a place that fit. That is enough for almost everything.
2. **Set a property where none fits.** One screen may need something of its own. Properties given after the meaning win.
3. **Name it the second time.** The same properties for the same reason in two places are a meaning without a name. Give it one here.
4. **Name what it says.** cancel, not grey. text-secondary, not light. The name has to stay true when the look changes.

On the web: the meaning is spread first, the rest follows.

```
ActionButton.create({ ...Semantics.button("cancel", "box"), label: "Cancel" });

.note { color: var(--color-text-secondary); }
```

## Code

- iOS: `assets/ios/Semantics.swift`
- Web: `assets/web/semantics.js`
