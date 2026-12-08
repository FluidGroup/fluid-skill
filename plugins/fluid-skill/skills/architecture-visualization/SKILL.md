---
name: architecture-visualization
description: >-
  Map the types in one area of a Swift codebase, and the stored properties
  through which they hold each other, as an interactive board: cards for
  classes, structs, enums, actors and protocols, solid arrows for strong and
  dashed for weak references, strong reference cycles in red, shared ownership
  and roots. The user rewires references, switches let/var/weak, adds or removes
  types and properties, and exports the difference from the starting point as a
  prompt with a Swift skeleton diff, which you then apply to the code. Use
  whenever the user wants to visualize, map, draw or redesign the architecture,
  object graph, ownership or dependencies between types, asks "who holds whom",
  hunts retain cycles, or wants an editable UML-like class diagram, even if they
  don't say "architecture".
metadata:
  github-path: plugins/fluid-skill/skills/architecture-visualization
  github-ref: refs/heads/main
  github-repo: https://github.com/FluidGroup/fluid-skill
---
# Architecture visualization

An architecture board is **the ownership graph of a Swift module, made editable**.
Each card is a type and each row one of its stored properties; an arrow runs from
the property to the type it holds. Strong references are solid, weak and unowned
ones dashed, and a strong cycle that includes a class or actor turns red. The user
redesigns by moving arrows, and the board turns those edits into a change request
you can apply.

`scripts/build_board.py` validates a JSON description of the types and writes one
self-contained `index.html` from `assets/board.html`. The page loads React Flow and
ELK.js from jsDelivr, lays the cards out automatically, keeps the user's edits in
the browser and exports them as a prompt. `assets/example.json` is a complete
example. Requires Python 3; paths below are relative to this skill's directory.

The board shows structure. For behaviour over time, such as an ordering bug or a
request flow, use `sequence-visualization`. When you change code from an exported
prompt, apply `coding-aesthetics` and `ios-coding-aesthetics`.

## Workflow

1. **Fix the scope and the question.** Name the module, folder or feature, and
   what the board should answer: who owns the session, where the cycle is, how to
   split a type that holds everything. Five to twenty-five types read well; past
   forty, split the board or leave out leaf value types. Use `"lang": "ja"` when
   the user writes in Japanese, otherwise `"en"`.
2. **Extract the stored properties.** Read the source and write `board.json` in a
   scratch directory, never in the repository. Follow
   [references/extraction.md](references/extraction.md): stored properties only,
   Swift's own modifiers, each type named `Module::Type` with nested types by their
   full dotted name (`PodcastKit::Player.State`), and property
   types written so they resolve to cards. Put where the data came from in
   `source` (path, commit, date): the board is a snapshot, and the exported prompt
   repeats it.
3. **Build.**
   ```sh
   python3 scripts/build_board.py <scratch>/board.json --out <scratch>/board
   ```
   Invalid data stops the build with a list of problems. A successful build prints
   the counts, the strong cycles, the classes held strongly by more than one type
   and the types nothing holds. Check them against what you read in the code: an
   unexpected root usually means a misspelt or unqualified type name, and a
   missing reference means a type string that does not resolve to a card.
4. **Check the page.** Open `index.html` in a browser you can drive (it also works
   straight from disk), wait for the automatic layout, and look: every card
   present, arrows where the code has references, no console errors.
5. **Deliver.** Publish `index.html` as an artifact when artifact tools are
   available; it is one file. Otherwise give its path. In the reply, lead with what
   the board found (cycles, shared ownership, roots, anything surprising), then
   one line on use: drag a row's dot onto another type to change what it holds,
   switch `let`/`var`/`weak var` from the row's menu, and press **Export as
   prompt** when done.
6. **Apply an exported prompt.** When the user pastes one back, it lists the
   changes per type with before and after declarations, the reference and cycle
   changes, a Swift skeleton diff, and the source snapshot. Re-read the current
   code first: the board holds only stored properties and may be older than the
   code. Change the initializers, call sites and tests the new ownership requires,
   and say which parts of the request you could not apply as drawn and why.
7. **Rebuild instead of patching.** After the code changes, or when the user
   wants to continue from a new state, extract fresh data and build again. The
   board's **JSON** button produces the same format as `board.json`, so a
   redesigned board can come back to you and be rebuilt.

## Data format

```json
{
  "title": "Podcast app: who holds whom",
  "lang": "en",
  "source": "Sources/App at 1a2b3c4, 2026-12-07",
  "types": [
    {
      "name": "PodcastKit::Player",
      "kind": "class",
      "note": "One per window",
      "properties": [
        { "name": "state", "type": "Player.State", "mod": "var", "private": true },
        { "name": "delegate", "type": "(any PlayerDelegate)?", "mod": "weak var" }
      ]
    }
  ]
}
```

| Field | Meaning |
| --- | --- |
| `title` | The page's heading and tab title. |
| `lang` | `en` or `ja`: the page's interface and the exported prompt's language. |
| `source` | Where the data came from: path, commit, date. |
| `types[].name` | The module, `::`, then the type name; nested types use the full dotted name, such as `PodcastKit::Player.State`. |
| `types[].kind` | `class`, `struct`, `enum`, `actor` or `protocol`. |
| `types[].note` | Optional single line: the type's role, or something the board cannot show. |
| `properties[].name` | Property or case name. |
| `properties[].type` | The type as written, such as `[Episode.ID: Episode]`; a case's payload without parentheses; empty for a case without one. |
| `properties[].mod` | `let`, `var`, `weak var`, `unowned let` or `case`. |
| `properties[].private` | `true` for `private` and `fileprivate`. |

A property references every card whose name appears in its type, so `[Episode]`,
`Episode?` and `Task<Episode, Never>` all point at `Episode`. A name is a run of
letters, digits, `_` and `.`, optionally after `Module::`, so a dotted name is one
name: `Player.State` points at `Player.State`, never at `Player`. A name matches a
card with the same full name; a name without `::` then matches the one card whose
name without its module is the same (`Player` matches `PodcastKit::Player`), and
failing that the one card whose name ends with it (`State` matches
`PodcastKit::Player.State` only while no other card ends in `State`). When two
modules have a type of the same name, write the module in the property's type. A type that contains
`->` is a stored closure and references nothing: what a closure holds is what it
captures, which its signature does not show.

## The board

- **Cards.** A kind menu, the name, then one row per property: a `+`/`−`
  visibility toggle, a declaration menu, the name and the type. Words in the type
  that name a card are underlined in that card's colour. Names and types are read
  only; structure changes through the menus, rewiring, and adding and removing.
- **Rewiring.** Drag a row's dot onto another card, or an arrowhead onto a new
  target. Dropping a row's dot on empty space creates a type there.
- **Colour.** Blue for reference types, yellow for value types, magenta for
  protocols, red only for strong cycles that include a class or actor. Lines and
  dots take the colour of the type being held.
- **Inspector.** Selecting a card lists what holds it and what it holds; the
  checks list cycles, shared classes and roots, each a button that jumps there.
  Holders are counted per card, so an enum that carries a class in a case
  counts as a holder of its own beside the class that owns the enum.
- **Changes.** Differences from the baseline show on the cards (new and changed
  badges, green and amber rows, struck-through removed rows) and in the side panel.
  **Set as baseline** starts a new comparison; **Reset to source** returns to the
  built data.
- **Exports.** A Markdown prompt with a `diff` block, a Swift skeleton, and JSON.
- **Storage.** Edits stay in the browser's localStorage, keyed by the data, so a
  rebuild with different data starts a fresh board.

## Limits

- Swift semantics and stored properties only. Retain cycles through closures that
  capture `self`, through running Tasks, through singletons, or through
  notification and observation tokens are invisible to the board; when you find
  one, say so in the type's `note` and in your reply.
- A property that holds its own type (`var next: Node?`) draws no arrow, so a
  type that holds itself is never flagged.
- Generic parameters and type aliases resolve only by name.
- The page needs network access to jsDelivr and Google Fonts.
