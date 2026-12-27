# mu-design-system

MuDesignSystem as a skill: values, properties, meanings and components for iOS, Android and
the web, so that Claude builds with them in any project.

```text
/plugin marketplace add FluidGroup/fluid-skill
/plugin install mu-design-system@fluid-skill
```

Without installing anything: the page shows the same as plain text for an AI, at
https://claude.ai/artifact/U8vmbqMHXnEryYa5k5CwUa#llms

Claude can read it from that address. The page is drawn by scripts, so an AI that only fetches an
address finds nothing there: copy the text from the page for it, or give it `SKILL.md` from this folder.

**Generated, do not edit here.** The source is the page https://claude.ai/artifact/U8vmbqMHXnEryYa5k5CwUa, and its files
make this folder with `skill/build.js`. Corrections go to the page.

| In the skill | What it holds |
| --- | --- |
| `SKILL.md` | The order of work, meanings, rules, the list of parts |
| `references/` | The page in words: foundations, semantics, landing pages, one file per part |
| `assets/ios`, `assets/android` | The code for apps. Not compiled yet |
| `assets/web` | The code the page runs, with `example.html` |

The UI SDK bundled in `assets/web/vendor` is Vercel's, under Apache-2.0, licence beside it.
