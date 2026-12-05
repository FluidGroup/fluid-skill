---
name: e2e-video-report
description: >-
  Drive an iOS app in the Simulator yourself and report what you verified like an
  E2E test run: one screen recording cut into test cases, captions for every
  action, pass/fail per case with measured numbers and notes, presented as an HTML
  player with a green/red case timeline and a results panel. Use whenever the user
  asks to run, try, smoke-test, QA, verify or demo an iOS app or a change in the
  Simulator and wants evidence, asks for a "test report", "E2E result video",
  "recording of what you checked", or a report like Devin's, even if they don't
  say "E2E".
metadata:
  github-path: plugins/fluid-skill/skills/e2e-video-report
  github-ref: refs/heads/main
  github-repo: https://github.com/FluidGroup/fluid-skill
---
# E2E video report

Turn a hands-on Simulator run into something a reviewer can check in a minute:
**what was tested, what happened on screen, and what passed or failed, with numbers.**
The recording is the evidence; the cases, checks and notes are the claims laid
over it.

`scripts/e2e_report.py` records the Simulator with `simctl`, logs each case,
action and check against the recording clock, and builds `report/index.html` with
`report/video.mp4`. The builder cuts the idle time between actions, so a
ten-minute agent session becomes a short video that only holds the moments that
matter. Requires Xcode and `ffmpeg`; the script itself is standard-library Python.
`export` additionally renders the page to an MP4 for pull requests, using Node.js.
Paths below are relative to this skill's directory.

## Workflow

1. **Write the test plan first.** List the cases you will run: a short name, the
   expected result, and any number worth measuring (launch time, item count,
   time until the screen settles). Keep each case to one behaviour. Show the plan
   to the user when they asked for specific scenarios; otherwise proceed.
2. **Prepare a known state.** Build and install the app, pick the Simulator, and
   terminate the app so the first case starts cold. Decide where the session
   lives: a scratch directory, never the repository.
3. **Start recording.**
   ```sh
   S=<scratch>/e2e-run
   python3 scripts/e2e_report.py start --out $S --title "Checkout smoke test" \
     --device "<simulator name or UDID>" --app "MyApp 2.3 (Debug)" --lang ja
   ```
   `--lang` sets the report's UI language (`en` or `ja`); match the user's language.
4. **Run each case.**
   - `case --out $S "Sign in" --expect "Home tab appears"` opens a case.
   - `step --out $S "Tap Sign In"` names the next action. Send it **in the same
     message as that one Simulator action**, so the mark lands just before it, and
     never put two step/action pairs in one message: calls in a message can run
     together, and a later mark would land before an earlier action. The builder
     snaps each step to the first screen change after its mark.
   - Look at a screenshot after the action. Then record the outcome:
     `check --out $S pass "Home tab is selected" --metric "settled=1.2 s" --shot`.
     `--shot` saves a Simulator screenshot beside the check; use it for every
     failure and for the final state of important cases.
   - `note --out $S "..."` records an observation that is not a pass/fail claim:
     a suspicion, a workaround, something to confirm with the user.
5. **Summarize, stop and build.** Write two to four sentences on what the run
   found, as Devin-style reports do: the result, what held, and what failed and why.
   ```sh
   python3 scripts/e2e_report.py summary --out $S "8 of 9 cases passed. ..."
   python3 scripts/e2e_report.py stop --out $S
   python3 scripts/e2e_report.py build --out $S
   ```
   `build` prints the summary and the path of `report/index.html`.
6. **Check the report before delivering.** Open it, scrub to each case and confirm
   the captions sit on the right moments and the video shows what each check
   claims. If a step snapped to the wrong change, raise `--hold` or rerun that case.
7. **Export a video when it goes somewhere that only takes video**, such as a
   pull request (see [Video export](#video-export)):
   `python3 scripts/e2e_report.py export --out $S` writes `report/report.mp4`,
   which `gh pr comment <number> --attach report/report.mp4` posts as an inline
   player when the user asks (see [Posting the video to a pull request](#posting-the-video-to-a-pull-request)).
8. **Deliver.** Publish the `report/` folder (`index.html`, `video.mp4`, `shots/`)
   as an artifact when artifact tools are available, otherwise attach or link the
   folder. `index.html` also works opened straight from disk. In the reply, lead
   with the result (“3 passed, 1 failed”), then one line per failure with what
   happened and what you think the cause is.

## Honest results

The report is only useful if a pass means something.

- **Pass** only after you looked at the screen after the action and it matched
  the expectation. A tool call that returned without error is not a pass.
- **Fail** when the expectation was not met, even if the app behaved sensibly.
  Put the possible explanation in a `note` and let the user decide whether the
  expectation was wrong.
- A case with no check is reported as **Unverified**. Use that instead of
  guessing when you could not observe the result (offline backend, missing
  account, hardware feature).
- Metrics are measured values with units, from what you observed: the settle time
  the Simulator tool reports, counts you read off the screen, timings from logs.
  Never estimate a number to fill the panel.

## Writing captions and checks

- Step captions are short imperative actions in the app's own words:
  “Tap Sign In”, “Type "Circle"”, “Swipe the first row left”.
- Check text states the observed fact, not the expectation: “Home tab is
  selected”, “Opened on the Circle detail screen, not the root list”.
- Case names describe the behaviour under test, not the screen: “Search filters
  results”, not “Search screen”.
- Write in the user's language and keep one language per report.

## The report

- **Header**: title, app, device and OS, date, and how much of the raw recording
  is shown.
- **Player**: the condensed recording with nothing laid over it, a timeline whose
  segments are the cases, coloured by result, filling as they play, with ticks
  for steps, and a control bar that names what is happening now (the current
  step, or the ✓/✕ check). Click or drag to scrub; previous/next-case buttons,
  speed, and Space / ← → on the keyboard.
- **Results panel**: passed out of all cases in large type (“8 / 9”), with dot
  counts that jump to the first case of each kind, the `summary` text, then each
  case on a ruled row: its number, name, and checks passed. The playing case,
  and any failed one, opens a tree: each check hangs off a line under the case
  name, with metric chips and screenshots, followed by the expectation, notes
  and steps. The current check is highlighted. Every check and step seeks the
  video.

The page is flat and dark, set in a Gothic (sans-serif) face, in plain CSS. The
highlight's corner radius is concentric with the check icon (icon radius plus
its inset), so keep the two in step if either changes.

`report/report.json` holds the same data for other tools.

## Video export

`export` renders the built page itself, frame by frame, into
`report/report.mp4`: the same layout as `index.html` (header, control bar caption, case
timeline filling as it plays, results panel following the current case), so a
pull request or chat shows the report without the HTML.

- Default output is 1920×1080 at 30 fps (`--size 1280x720 --scale 1.5`). A
  40-second report takes about two minutes and comes out at 2 to 3 MB.
- It needs Node.js. The first export installs a pinned Playwright and its
  headless Chromium into `~/Library/Caches/e2e-video-report/`, never into the
  project.

### Posting the video to a pull request

gh 2.104 and later upload images and video with `--attach`, so the video plays
inline in the pull request without committing it or hosting it anywhere. Check
`gh --version` first; on an older gh, hand the user the file to drag into the
comment box.

- `gh pr comment <number> --body-file body.md --attach report/report.mp4` adds
  a comment with the video. Write the result in the body (“8 of 9 passed”, one
  line per failure) and the player appears after it.
- `gh pr create` and `gh pr edit` take the same `--attach`, appending the video to
  the description. `gh issue comment` does too.
- If the body already references the file, as in `![report](./report/report.mp4)`,
  that spot is replaced by the player instead of appending it. Paths in
  `--body-file` resolve from that file's directory first.
- GitHub takes MP4 up to 10 MB in repositories on free plans and 100 MB on paid
  plans. A default export is 2 to 3 MB; if one is larger, export at `--scale 1`.
- A pull request comment is visible to everyone who can see the repository: post
  only when the user asks for it, otherwise give them the file and the command.

## Command reference

| Command | Arguments |
| --- | --- |
| `start` | `--title`, `--device` (name or UDID; required when several Simulators are booted), `--app`, `--lang` (`en`/`ja`), `--force` |
| `case` | name, `--expect` |
| `step` | caption |
| `check` | `pass` or `fail`, observed text, `--metric "Name=value"` (repeatable), `--shot` |
| `note` | text |
| `summary` | two to four sentences on the whole run |
| `stop` | — |
| `build` | `--hold` seconds kept after a step with no visible change (2.5), `--pad` seconds kept before each action (0.4), `--height` max video height (1280) |
| `export` | `--size` page size in CSS pixels (`1280x720`), `--scale` pixels per CSS pixel (1.5), `--fps` (30) |

Every command takes `--out <session directory>`.

## Limits

- Records the iOS Simulator only (`simctl io recordVideo`). A physical device or a
  macOS app needs another recorder; the event log and report format would stay the
  same.
- The Simulator writes frames only when the screen changes. `build` remuxes the
  raw file before cutting because the ffmpeg CLI misreads its timestamps after a
  long idle gap; keep that step if you change the pipeline.
- Use a Simulator no other session is driving; boot a separate one if needed.
- A non-English software keyboard can rewrite typed text (a Japanese kana keyboard
  drops spaces and leaves marked text until committed). Check typed values before
  the check, or switch the keyboard first.
- The hardware keyboard is usually connected, so typed text appears without the
  on-screen keyboard. Toggle it in the Simulator if the keyboard is part of the
  behaviour under test.
