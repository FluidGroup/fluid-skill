#!/usr/bin/env python3
"""Record an iOS Simulator run and turn it into an E2E-style video report.

Usage (one session directory per run):

  e2e_report.py start  --out DIR --title "Checkout flow" [--device NAME|UDID] [--app "MyApp 1.4 (Debug)"] [--lang ja]
  e2e_report.py case   --out DIR "Sign in with a saved account" [--expect "Home tab appears"]
  e2e_report.py step   --out DIR "Tap Sign In"            # immediately before the action
  e2e_report.py check  --out DIR pass "Home tab is visible" [--metric "Launch=1.2 s"] [--shot]
  e2e_report.py note   --out DIR "Keyboard covered the field on first focus"
  e2e_report.py summary --out DIR "Two of three implementations jumped by ~529 pt ..."
  e2e_report.py stop   --out DIR
  e2e_report.py build  --out DIR [--hold 2.5] [--pad 0.4] [--height 1280]
  e2e_report.py export --out DIR [--size 1280x720] [--scale 1.5] [--fps 30]

`build` cuts the idle time between actions out of the raw recording, so the
video only holds the moments around each step and check, and writes
DIR/report/index.html next to DIR/report/video.mp4. Requires Xcode (simctl)
and ffmpeg. Standard library only.

`export` renders the built page itself to DIR/report/report.mp4, the same
layout as a video, for places that only take a video, such as a pull request.
It needs Node.js; on first use it installs Playwright and its headless
Chromium into a cache folder.
"""

from __future__ import annotations

import argparse
import json
import os
import shutil
import signal
import subprocess
import sys
import time
from datetime import datetime
from pathlib import Path

HERE = Path(__file__).resolve().parent
TEMPLATE = HERE.parent / "assets" / "report.html"
DATA_MARKER = "/*__REPORT_DATA__*/null"


# ---------------------------------------------------------------- session io

def session_path(out: Path) -> Path:
    return out / "session.json"


def load_session(out: Path) -> dict:
    path = session_path(out)
    if not path.exists():
        sys.exit(f"No session in {out}. Run `start` first.")
    return json.loads(path.read_text())


def save_session(out: Path, session: dict) -> None:
    session_path(out).write_text(json.dumps(session, indent=2, ensure_ascii=False))


def append_event(out: Path, event: dict) -> dict:
    session = load_session(out)
    event["t"] = round(time.time() - session["t0"], 3)
    with (out / "events.jsonl").open("a") as file:
        file.write(json.dumps(event, ensure_ascii=False) + "\n")
    return event


def read_events(out: Path) -> list[dict]:
    path = out / "events.jsonl"
    if not path.exists():
        return []
    return [json.loads(line) for line in path.read_text().splitlines() if line.strip()]


# ------------------------------------------------------------------ devices

def resolve_device(query: str | None) -> dict:
    listing = json.loads(
        subprocess.check_output(["xcrun", "simctl", "list", "devices", "-j"])
    )
    devices = [
        {**device, "runtime": runtime.rsplit(".", 1)[-1]}
        for runtime, entries in listing["devices"].items()
        for device in entries
    ]
    booted = [device for device in devices if device["state"] == "Booted"]

    if query:
        matches = [d for d in booted if query in (d["udid"], d["name"])]
        if not matches:
            sys.exit(f"No booted simulator matches {query!r}.")
        return matches[0]

    if len(booted) == 1:
        return booted[0]
    names = ", ".join(f"{d['name']} ({d['udid']})" for d in booted) or "none"
    sys.exit(f"Pass --device; booted simulators: {names}.")


# ----------------------------------------------------------------- commands

def cmd_start(args: argparse.Namespace) -> None:
    out: Path = args.out
    if session_path(out).exists() and not args.force:
        sys.exit(f"{out} already holds a session. Use a new --out or pass --force.")
    out.mkdir(parents=True, exist_ok=True)
    (out / "events.jsonl").unlink(missing_ok=True)
    (out / "shots").mkdir(exist_ok=True)

    device = resolve_device(args.device)
    raw = out / "raw.mp4"
    log = (out / "record.log").open("w")
    recorder = subprocess.Popen(
        ["xcrun", "simctl", "io", device["udid"], "recordVideo",
         "--codec=h264", "--force", str(raw)],
        stdout=log, stderr=subprocess.STDOUT, start_new_session=True,
    )

    # simctl prints "Recording started" once the first frame is captured;
    # that moment is t = 0 of the raw file.
    deadline = time.time() + 20
    while time.time() < deadline:
        if "Recording started" in (out / "record.log").read_text():
            break
        if recorder.poll() is not None:
            sys.exit("recordVideo exited early:\n" + (out / "record.log").read_text())
        time.sleep(0.05)
    else:
        recorder.terminate()
        sys.exit("Timed out waiting for recordVideo to start.")

    save_session(out, {
        "title": args.title,
        "app": args.app,
        "lang": args.lang,
        "device": f"{device['name']} · {device['runtime'].replace('-', ' ', 1).replace('-', '.')}",
        "udid": device["udid"],
        "pid": recorder.pid,
        "t0": time.time(),
        "created": datetime.now().astimezone().isoformat(timespec="seconds"),
    })
    print(f"Recording {device['name']} into {raw}")


def cmd_case(args: argparse.Namespace) -> None:
    append_event(args.out, {"type": "case", "name": args.name, "expect": args.expect})


def cmd_step(args: argparse.Namespace) -> None:
    append_event(args.out, {"type": "step", "caption": args.caption})


def cmd_check(args: argparse.Namespace) -> None:
    metrics = {}
    for item in args.metric or []:
        key, _, value = item.partition("=")
        metrics[key.strip()] = value.strip()
    event = {"type": "check", "result": args.result, "text": args.text, "metrics": metrics}

    if args.shot:
        session = load_session(args.out)
        index = sum(1 for e in read_events(args.out) if e["type"] == "check") + 1
        shot = args.out / "shots" / f"check-{index:02d}.png"
        subprocess.run(
            ["xcrun", "simctl", "io", session["udid"], "screenshot", str(shot)],
            check=True, capture_output=True,
        )
        event["shot"] = shot.name
    append_event(args.out, event)


def cmd_summary(args: argparse.Namespace) -> None:
    session = load_session(args.out)
    session["overview"] = args.text
    save_session(args.out, session)


def cmd_note(args: argparse.Namespace) -> None:
    append_event(args.out, {"type": "note", "text": args.text})


def cmd_stop(args: argparse.Namespace) -> None:
    session = load_session(args.out)
    append_event(args.out, {"type": "end"})
    pid = session.get("pid")
    if pid:
        try:
            os.kill(pid, signal.SIGINT)  # SIGINT lets simctl finalize the file
        except ProcessLookupError:
            pass
        for _ in range(200):
            try:
                os.kill(pid, 0)
            except ProcessLookupError:
                break
            time.sleep(0.05)
        session["pid"] = None
        save_session(args.out, session)
    print(f"Stopped. Raw video: {args.out / 'raw.mp4'}")


# -------------------------------------------------------------------- build

def probe_duration(path: Path) -> float:
    output = subprocess.check_output([
        "ffprobe", "-v", "error", "-show_entries", "format=duration",
        "-of", "default=nw=1:nk=1", str(path),
    ])
    return float(output.strip())


def group_cases(events: list[dict]) -> list[dict]:
    cases: list[dict] = []
    for event in events:
        if event["type"] == "case":
            cases.append({
                "name": event["name"], "expect": event.get("expect"),
                "t": event["t"], "steps": [], "checks": [], "notes": [],
            })
            continue
        if event["type"] == "end" or not cases:
            continue
        bucket = {"step": "steps", "check": "checks", "note": "notes"}[event["type"]]
        cases[-1][bucket].append(event)

    for case in cases:
        results = [check["result"] for check in case["checks"]]
        case["result"] = (
            "fail" if "fail" in results else "pass" if results else "unverified"
        )
    return cases


def activity_times(raw: Path, threshold: float = 0.002) -> list[float]:
    """Times where the screen visibly changes, from ffmpeg's scene score.

    The threshold ignores a blinking text cursor but catches taps, scrolls,
    transitions and typed characters.
    """
    scores = raw.parent / "scene-scores.txt"
    subprocess.run([
        "ffmpeg", "-y", "-v", "quiet", "-i", str(raw), "-vf",
        f"scale=320:-2,select='gte(scene,0)',metadata=print:key=lavfi.scene_score:file={scores}",
        "-f", "null", "-",
    ], check=True)
    times, current = [], None
    for line in scores.read_text().splitlines():
        if "pts_time:" in line:
            current = float(line.rsplit("pts_time:", 1)[1].split()[0])
        elif "scene_score=" in line and current is not None:
            if float(line.rsplit("=", 1)[1]) > threshold:
                times.append(current)
    return sorted(times)


def anchor_steps(events: list[dict], activity: list[float], duration: float) -> None:
    """Move each step onto the screen change it caused.

    A `step` mark is written just before the agent sends the action, so the
    visible change lands a moment later. Snap to the first change between the
    mark and the next event, and remember how long the motion lasted.
    """
    for index, event in enumerate(events):
        if event["type"] != "step":
            continue
        limit = events[index + 1]["t"] if index + 1 < len(events) else duration
        burst = [t for t in activity if event["t"] <= t < limit]
        if not burst:
            event["action"], event["settled"] = event["t"], None
            continue
        end = burst[0]
        for t in burst[1:]:
            if t - end > 1.0:
                break
            end = t
        event["action"], event["settled"] = burst[0], end


def keep_windows(events: list[dict], duration: float, pad: float, hold: float) -> list[list[float]]:
    """Spans of the raw video worth keeping: the moments around each action."""
    spans = []
    for event in events:
        if event["type"] == "step":
            action, settled = event["action"], event["settled"]
            end = action + hold if settled is None else min(max(settled + 0.8, action + 1.2), action + 8)
            spans.append([action - pad, end])
        elif event["type"] == "check":
            # The verified state is the settled screen just before the check.
            spans.append([event["t"] - 1.4, event["t"] + 0.1])

    merged: list[list[float]] = []
    for start, end in sorted(spans):
        start, end = max(0.0, start), min(duration, end)
        if end - start < 0.1:
            continue
        if merged and start <= merged[-1][1] + 0.05:
            merged[-1][1] = max(merged[-1][1], end)
        else:
            merged.append([start, end])
    return merged or [[0.0, duration]]


def make_mapper(windows: list[list[float]]):
    def to_output(t: float) -> float:
        offset = 0.0
        for start, end in windows:
            if t < start:
                return round(offset, 3)
            if t <= end:
                return round(offset + t - start, 3)
            offset += end - start
        return round(offset, 3)
    return to_output


def render_video(raw: Path, windows: list[list[float]], target: Path, height: int) -> None:
    count = len(windows)
    labels = "".join(f"[s{i}]" for i in range(count))
    parts = [
        # simctl writes frames only when the screen changes: hold the last frame
        # past the end and resample to a constant rate before cutting.
        f"[0:v]tpad=stop_mode=clone:stop_duration=30,fps=30,"
        f"scale=-2:'min({height},ih)',split={count}{labels}"
    ]
    for i, (start, end) in enumerate(windows):
        parts.append(f"[s{i}]trim=start={start:.3f}:end={end:.3f},setpts=PTS-STARTPTS[v{i}]")
    parts.append("".join(f"[v{i}]" for i in range(count)) + f"concat=n={count}:v=1:a=0[out]")

    subprocess.run([
        "ffmpeg", "-y", "-v", "error", "-i", str(raw),
        "-filter_complex", ";".join(parts), "-map", "[out]",
        "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "24",
        "-preset", "veryfast", "-movflags", "+faststart", str(target),
    ], check=True)


def cmd_build(args: argparse.Namespace) -> None:
    out: Path = args.out
    session = load_session(out)
    if session.get("pid"):
        sys.exit("The recorder is still running. Run `stop` first.")
    raw = out / "raw.mp4"
    events = read_events(out)
    report = out / "report"
    report.mkdir(exist_ok=True)

    # simctl writes sparse frames with B-frame reordering; across a long idle
    # gap the ffmpeg CLI misreads the MP4's timestamps and shifts later frames.
    # A stream-copy remux to Matroska keeps the true presentation times.
    source = out / "raw.mkv"
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", str(raw), "-c", "copy", str(source)], check=True)

    duration = probe_duration(source)
    anchor_steps(events, activity_times(source), duration)
    windows = keep_windows(events, duration, args.pad, args.hold)
    render_video(source, windows, report / "video.mp4", args.height)
    to_output = make_mapper(windows)
    total = round(sum(end - start for start, end in windows), 3)

    cases = group_cases(events)
    for index, case in enumerate(cases):
        raw_end = cases[index + 1]["t"] if index + 1 < len(cases) else duration
        case["start"], case["end"] = to_output(case["t"]), to_output(raw_end)
        case["wall"] = round(raw_end - case["t"], 1)
        for step in case["steps"]:
            step["at"] = to_output(step["action"] - 0.2)
        for check in case["checks"]:
            check["at"] = to_output(check["t"] - 1.2)
        for note in case["notes"]:
            note["at"] = to_output(note["t"])
        for check in case["checks"]:
            if check.get("shot"):
                (report / "shots").mkdir(exist_ok=True)
                shutil.copy(out / "shots" / check["shot"], report / "shots" / check["shot"])
                check["shot"] = f"shots/{check['shot']}"

    data = {
        "title": session["title"],
        "app": session.get("app"),
        "lang": session.get("lang", "en"),
        "overview": session.get("overview"),
        "device": session["device"],
        "created": session["created"],
        "duration": total,
        "rawDuration": round(duration, 1),
        "summary": {
            key: sum(1 for case in cases if case["result"] == key)
            for key in ("pass", "fail", "unverified")
        },
        "cases": cases,
    }
    (report / "report.json").write_text(json.dumps(data, indent=2, ensure_ascii=False))
    html = TEMPLATE.read_text().replace(
        DATA_MARKER, json.dumps(data, ensure_ascii=False).replace("</", "<\\/")
    )
    (report / "index.html").write_text(html)

    summary = data["summary"]
    print(
        f"{summary['pass']} passed, {summary['fail']} failed, "
        f"{summary['unverified']} unverified · video {total:.1f}s (raw {duration:.1f}s)\n"
        f"Report: {report / 'index.html'}"
    )


# -------------------------------------------------------------------- export

PLAYWRIGHT_VERSION = "1.65.2"


def playwright_dir() -> Path:
    """A private Playwright install, so export never touches the project."""
    cache = Path(os.environ.get("XDG_CACHE_HOME", Path.home() / "Library" / "Caches"))
    root = cache / "e2e-video-report" / f"playwright-{PLAYWRIGHT_VERSION}"
    if not (root / "node_modules" / "playwright").exists():
        if not shutil.which("npm"):
            sys.exit("export needs Node.js (node and npm on PATH)")
        print(f"Installing Playwright {PLAYWRIGHT_VERSION} into {root} (first export only)", flush=True)
        root.mkdir(parents=True, exist_ok=True)
        subprocess.run(
            ["npm", "install", "--prefix", str(root), "--no-save", "--no-audit", "--no-fund",
             f"playwright@{PLAYWRIGHT_VERSION}"],
            check=True,
        )
    # No-op once the browser is there.
    subprocess.run(
        [str(root / "node_modules" / ".bin" / "playwright"), "install", "--only-shell", "chromium"],
        check=True,
    )
    return root


def cmd_export(args: argparse.Namespace) -> None:
    report = args.out / "report"
    if not (report / "index.html").exists():
        sys.exit("No report yet: run build first")
    width, _, height = args.size.partition("x")
    target = report / "report.mp4"
    env = {**os.environ, "E2E_PLAYWRIGHT_DIR": str(playwright_dir())}
    print(f"Rendering {report / 'index.html'} at {args.size} x{args.scale} ...", flush=True)
    subprocess.run(
        ["node", str(HERE / "export_video.mjs"), str(report), str(target),
         str(args.fps), width, height, str(args.scale)],
        check=True, env=env,
    )
    size = target.stat().st_size / 1_000_000
    print(f"Video: {target} ({probe_duration(target):.1f}s, {size:.1f} MB)")


# ---------------------------------------------------------------------- cli

def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = parser.add_subparsers(dest="command", required=True)

    def command(name: str, handler) -> argparse.ArgumentParser:
        child = sub.add_parser(name)
        child.add_argument("--out", type=Path, required=True, help="session directory")
        child.set_defaults(handler=handler)
        return child

    start = command("start", cmd_start)
    start.add_argument("--title", required=True)
    start.add_argument("--device")
    start.add_argument("--app")
    start.add_argument("--lang", default="en", help="report UI language: en or ja")
    start.add_argument("--force", action="store_true")

    case = command("case", cmd_case)
    case.add_argument("name")
    case.add_argument("--expect")

    step = command("step", cmd_step)
    step.add_argument("caption")

    check = command("check", cmd_check)
    check.add_argument("result", choices=["pass", "fail"])
    check.add_argument("text")
    check.add_argument("--metric", action="append", help='"Name=value", repeatable')
    check.add_argument("--shot", action="store_true", help="save a simulator screenshot")

    note = command("note", cmd_note)
    note.add_argument("text")

    summary = command("summary", cmd_summary)
    summary.add_argument("text", help="a few sentences on what the run found")

    command("stop", cmd_stop)

    build = command("build", cmd_build)
    build.add_argument("--hold", type=float, default=2.5, help="seconds kept after each step")
    build.add_argument("--pad", type=float, default=0.4, help="seconds kept before each step")
    build.add_argument("--height", type=int, default=1280, help="max video height in pixels")

    export = command("export", cmd_export)
    export.add_argument("--size", default="1280x720", help="page size in CSS pixels, WIDTHxHEIGHT")
    export.add_argument("--scale", type=float, default=1.5, help="pixels per CSS pixel (1.5 → 1920x1080)")
    export.add_argument("--fps", type=int, default=30)

    args = parser.parse_args()
    args.out = args.out.expanduser().resolve()
    args.handler(args)


if __name__ == "__main__":
    main()
