# fluid-skill

FluidGroup's nine skills cover coding, native Apple UI design, maintainability,
animated sequence visualizations, editable architecture boards, reuse of FluidGroup and VergeGroup packages and
E2E-style video reports of Simulator runs.
Install the plugin or select individual skills.

| Skill | When to use it |
| --- | --- |
| [coding-aesthetics](plugins/fluid-skill/skills/coding-aesthetics/SKILL.md) | Decide API shape, state ownership, concurrency and verification in any language. |
| [ios-coding-aesthetics](plugins/fluid-skill/skills/ios-coding-aesthetics/SKILL.md) | Apply those principles to Swift packages, SwiftUI, UIKit and AppKit. |
| [web-coding-aesthetics](plugins/fluid-skill/skills/web-coding-aesthetics/SKILL.md) | Design web components, loading states and client/server boundaries. |
| [ui-design](plugins/fluid-skill/skills/ui-design/SKILL.md) | Design native Apple interfaces and compare legal layouts on a fixed grid. |
| [long-term-maintainability](plugins/fluid-skill/skills/long-term-maintainability/SKILL.md) | Review what a change makes easier or harder to maintain. |
| [sequence-visualization](plugins/fluid-skill/skills/sequence-visualization/SKILL.md) | Animate how events and state move between components, step by step, and export video. |
| [architecture-visualization](plugins/fluid-skill/skills/architecture-visualization/SKILL.md) | Map which types hold which, find strong cycles, redesign by rewiring, and export the change as a prompt. |
| [fluid-libraries](plugins/fluid-skill/skills/fluid-libraries/SKILL.md) | Use an existing FluidGroup or VergeGroup package before building a feature from scratch. |
| [e2e-video-report](plugins/fluid-skill/skills/e2e-video-report/SKILL.md) | Drive an iOS app in the Simulator and report it like an E2E run: video, captions, pass/fail and metrics. |

A second plugin holds a design system, installed on its own. It is only listed here and
lives in [muukii/mu-ui](https://github.com/muukii/mu-ui), next to its Swift package:

| Skill | When to use it |
| --- | --- |
| [mu-design-system](https://github.com/muukii/mu-ui/blob/main/plugins/mu-design-system/skills/mu-design-system/SKILL.md) | Build UI with MuDesignSystem: values, meanings and components for iOS, Android and the web. |

It is generated from the [MuDesignSystem page](https://claude.ai/artifact/U8vmbqMHXnEryYa5k5CwUa).
Corrections go to the page.

## Install

**Claude Code** — run these in the chat:

```text
/plugin marketplace add FluidGroup/fluid-skill
/plugin install fluid-skill@fluid-skill
/plugin install mu-design-system@fluid-skill
```

To get new versions by themselves, open `/plugin`, choose this marketplace under
**Marketplaces** and turn on auto-update. It starts off.

**Codex** — from a local clone:

```sh
codex plugin marketplace add "$PWD"
codex plugin add fluid-skill@fluid-skill
codex plugin add mu-design-system@fluid-skill
```

**Skills CLI** — install all nine, or omit `--skill '*'` to choose:

```sh
npx skills add FluidGroup/fluid-skill --skill '*'
npx skills add muukii/mu-ui
```

For clients that load a [portable plugin](https://agent-plugins.org/specification)
directly, use [plugins/fluid-skill](plugins/fluid-skill) as the plugin root.
The [UI evaluation guide](evals/ui-design/README.md) describes the repository-only
fixtures and how to type-check the bundled Swift examples.
