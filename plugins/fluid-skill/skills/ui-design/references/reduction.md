# Reduction: what the screen says, and what to delete

Read this at step 2 when you decide what the screen says, and at step 8 for the pass before the
gate. A generated screen rarely fails because something is missing. It fails because it explains
itself, says things twice, and adds marks and boxes that carry nothing. Those are cheap to add
and each one looks harmless, so they are removed by a deliberate pass, not by taste.

The project's design system and the platform still come first. A separator, header or secondary
line that a system component draws is not clutter.

## Words

- **A line of text stays if it helps the person act or decide.** Remove the subtitle that
  rephrases the title, the footer that describes the control above it, and the greeting.
- **Say it literally.** A heading names what is under it. No slogans, wordplay or "not just X,
  but Y".
- **One name per thing.** The title, button, menu command, alert and accessibility label use the
  same word for the same object. Use the word the person would use, not the type or endpoint
  name.
- **A button names its action and, where it is not obvious, the object:** "Delete Recording",
  not "OK" or "Submit". Keep the platform's own words for its standard actions (Cancel, Done,
  Edit).
- **One label per field.** Add help text only for an error, or for a requirement the person
  cannot guess.
- **Put a secondary explanation where the platform puts it.** On touch there is no hover: use a
  section footer, or the detail screen. On the Mac a help tag (`.help`, `toolTip`) can name or
  clarify a control. Nothing the person needs is available only on hover.
- **No typographic decoration.** No small label floating above a heading, no capitals typed for
  effect, no "01, 02" on things that are not steps, no ornamental characters. Leave the case of
  a list header to the list style.
- **Do not string metadata together.** Two short facts in one secondary line are normal on these
  platforms. From the third on, the line is a layout that has not been decided: give the value a
  trailing position or a column, or leave it to the detail screen.
- **Never invent facts.** No made-up counts, ratings, percentages, testimonials or streaks. A
  preview needs sample data, but only for fields the product has.

## Each thing once

- A fact appears once per screen. Look for the count in the title and again above the list, the
  date in the section header and again in every row, and the state shown as text, colour and
  badge where one of them would do. (State shown by colour still needs a symbol or text.)
- A count, timestamp or statistic is there because it changes what the person does next. A row
  of summary tiles above a list is the usual one that does not.
- A section with nothing to say on this screen is absent. Show an empty state where the person
  can fill it.

## Boxes, marks and colour

Group with the quietest means that works, in this order: distance, alignment, the system's own
separators or grouped background, and only then a surface of your own.

| Element | Keep it when | Otherwise |
| --- | --- | --- |
| Card or filled surface | It is one object the person opens, moves or compares | Group by distance; do not put cards inside cards, or inside rows of a grouped list |
| Border | A control or surface cannot be told from its background without it | Remove it; a filled surface does not also need an outline |
| Coloured strip along one edge | It encodes a value the person set, such as a calendar's colour | Remove it |
| Badge or pill | It marks an exception the person must notice | Default states and plain metadata are text or nothing. If most rows carry a badge, none does |
| Icon | It tells items apart or is the control's label | Remove it. One icon per row for rhythm is decoration |
| Sparkles symbol, or emoji as an icon | Emoji the person typed is content | Use the SF Symbol for the actual action or object |
| Gradient, glow, pulsing dot | It is the content (artwork, a light scene, a live level), or the one motif on the sheet | Remove it |

Build hierarchy with size, weight and space first. Colour is for meaning and for the accent.

## The pass

Run it on the built screen, before the review gate.

1. **List what is visible**, top to bottom: every line of text, icon, badge, surface and control.
   Use a screenshot if there is one, the source if not.
2. **Decide each one against the One Thing sentence:** keep, merge with the element that already
   says it, move one level down, or remove. "It looks empty without it" is not a reason to keep.
3. **Remove, then look again.** The first round makes the second visible: a surface that now
   holds one line, a header over a single row, a gap that no longer separates anything.
4. **Stop when the next removal would cost the person something.** Sparse is not the goal. The
   screen still has one strong element, and the parts around it still have their spacing, type
   and states.
5. **Remove the code that served only what you removed:** properties, formatters, strings, view
   types and assets with no other use. Search for other uses first, and leave shared code alone.
6. **List what went** in the report, one line per item or group: what, and whether it was
   removed, merged or moved (where to).

### What the pass does not remove

- **Anything the brief or the user asked for.** It can be moved to a labelled place one tap away.
- **A feature.** An action, a setting, or data shown nowhere else is moved, not deleted. If you
  think it should go, say so and leave the decision to the human.
- **Meaning for assistive technology.** When a visible caption goes, the control keeps its
  accessibility label.
- **Text the person relies on in a risky moment:** what a destructive action destroys, how to
  recover from an error, prices and terms, why a permission is requested.
- **What the system component provides.**

### How far it reaches

| Request | The pass |
| --- | --- |
| A fix or tweak | Do not run it. Mention clutter in one sentence if it matters |
| A component or a screen you are building | Run it on what you built |
| A clean-up of an existing screen | It is the job. Keep the structure and navigation unless they are the problem, and do not add features on the way |
| An exploration | Run it on the shared fixture before generating layouts, so every candidate carries the same content; run it again on the prototype |
| A review | Propose the removals; do not make them |

If sibling screens repeat the same element, name them in the report. Change them only if they are
part of the request.
