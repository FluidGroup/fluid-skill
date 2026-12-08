#!/usr/bin/env python3
"""Build an architecture board page from a JSON description of Swift types.

Usage:

  build_board.py DATA.json --out DIR

Validates DATA.json, writes DIR/index.html from assets/board.html with the data
embedded, and prints what the board will flag: strong reference cycles that
include a class or actor, classes held strongly by more than one type, and
types nothing holds. The page is one self-contained file; it loads React Flow
and ELK.js from jsDelivr. Standard library only.

DATA.json:

  {
    "title": "Podcast app: who holds whom",
    "lang": "en",                      # "en" or "ja": the page's UI language
    "source": "Sources/App at 1a2b3c4, 2026-12-07",
    "types": [
      {
        "name": "Player",              # nested types use the full dotted name
        "kind": "class",               # class | struct | enum | actor | protocol
        "note": "optional one line",
        "properties": [
          {"name": "state", "type": "Player.State", "mod": "var", "private": true}
        ]                              # mod: let | var | weak var | unowned let | case
      }
    ]
  }
"""

from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path

KINDS = ("class", "struct", "enum", "actor", "protocol")
MODS = ("let", "var", "weak var", "unowned let", "case")
LANGS = ("en", "ja")
PLACEHOLDER = "/*BOARD_DATA*/"
TEMPLATE = Path(__file__).resolve().parent.parent / "assets" / "board.html"
TOKEN = re.compile(r"[A-Za-z_][A-Za-z0-9_]*::[A-Za-z_][A-Za-z0-9_.]*|[A-Za-z_][A-Za-z0-9_.]*")


def validate(data: object) -> list[str]:
    errors: list[str] = []
    if not isinstance(data, dict):
        return ["the top level must be an object with a \"types\" array"]

    if data.get("lang", "en") not in LANGS:
        errors.append(f"lang must be one of {', '.join(LANGS)}")
    for key in ("title", "source"):
        if not isinstance(data.get(key, ""), str):
            errors.append(f"{key} must be a string")

    types = data.get("types")
    if not isinstance(types, list) or not types:
        errors.append("types must be a non-empty array")
        return errors

    seen: set[str] = set()
    for index, item in enumerate(types):
        where = f"types[{index}]"
        if not isinstance(item, dict):
            errors.append(f"{where} must be an object")
            continue

        name = item.get("name")
        if not isinstance(name, str) or not name.strip():
            errors.append(f"{where}.name is missing")
        elif name in seen:
            errors.append(f"{where}.name {name!r} appears twice")
        else:
            seen.add(name)
            where = f"{name!r}"

        if item.get("kind") not in KINDS:
            errors.append(f"{where}.kind must be one of {', '.join(KINDS)}")

        properties = item.get("properties", [])
        if not isinstance(properties, list):
            errors.append(f"{where}.properties must be an array")
            continue

        names: set[str] = set()
        for row in properties:
            if not isinstance(row, dict) or not isinstance(row.get("name"), str) or not row["name"]:
                errors.append(f"{where} has a property without a name")
                continue
            if row["name"] in names:
                errors.append(f"{where}.{row['name']} appears twice")
            names.add(row["name"])
            if not isinstance(row.get("type", ""), str):
                errors.append(f"{where}.{row['name']}.type must be a string")
            if row.get("mod", "let") not in MODS:
                errors.append(f"{where}.{row['name']}.mod must be one of {', '.join(MODS)}")

    return errors


def resolve(token: str, names: list[str]) -> str | None:
    """Match a type token the same way the page does."""

    if token in names:
        return token
    if "::" in token:
        return None
    exact = [n for n in names if bare(n) == token]
    if exact:
        return exact[0] if len(exact) == 1 else None
    candidates = [n for n in names if bare(n).split(".")[-1] == token or bare(n).endswith("." + token)]
    return candidates[0] if len(candidates) == 1 else None


def bare(name: str) -> str:
    """The name without its `Module::` prefix."""

    return name.split("::", 1)[1] if "::" in name else name


def references(types: list[dict]) -> list[tuple[str, str, str, bool]]:
    names = [t["name"] for t in types]
    edges = []
    for item in types:
        for row in item.get("properties", []):
            if "->" in row.get("type", ""):
                continue  # a stored closure holds what it captures, not its signature's types
            targets: list[str] = []
            for token in TOKEN.findall(row.get("type", "")):
                target = resolve(token, names)
                if target and target != item["name"] and target not in targets:
                    targets.append(target)
            weak = "weak" in row.get("mod", "") or "unowned" in row.get("mod", "")
            edges.extend((item["name"], row["name"], target, weak) for target in targets)
    return edges


def strong_cycles(types: list[dict], edges: list[tuple[str, str, str, bool]]) -> list[list[str]]:
    """Tarjan's strongly connected components over strong references."""

    graph: dict[str, list[str]] = {t["name"]: [] for t in types}
    for source, _, target, weak in edges:
        if not weak:
            graph[source].append(target)

    kinds = {t["name"]: t["kind"] for t in types}
    index: dict[str, int] = {}
    low: dict[str, int] = {}
    stack: list[str] = []
    on_stack: set[str] = set()
    components: list[list[str]] = []

    def visit(node: str) -> None:
        index[node] = low[node] = len(index)
        stack.append(node)
        on_stack.add(node)
        for target in graph[node]:
            if target not in index:
                visit(target)
                low[node] = min(low[node], low[target])
            elif target in on_stack:
                low[node] = min(low[node], index[target])
        if low[node] == index[node]:
            component = []
            while True:
                member = stack.pop()
                on_stack.discard(member)
                component.append(member)
                if member == node:
                    break
            components.append(component)

    sys.setrecursionlimit(max(1000, len(graph) * 4))
    for name in graph:
        if name not in index:
            visit(name)

    return [
        list(reversed(c))
        for c in components
        if len(c) > 1 and any(kinds[m] in ("class", "actor") for m in c)
    ]


def summarize(data: dict) -> str:
    types = data["types"]
    edges = references(types)
    cycles = strong_cycles(types, edges)

    holders: dict[str, set[str]] = {t["name"]: set() for t in types}
    held: set[str] = set()
    for source, _, target, weak in edges:
        held.add(target)
        if not weak:
            holders[target].add(source)

    shared = [
        f"{t['name']} <- {len(holders[t['name']])}"
        for t in types
        if t["kind"] in ("class", "actor") and len(holders[t["name"]]) > 1
    ]
    roots = [t["name"] for t in types if t["name"] not in held]
    property_count = sum(len(t.get("properties", [])) for t in types)

    lines = [
        f"{len(types)} types, {property_count} properties, {len(edges)} references "
        f"({sum(1 for e in edges if e[3])} weak or unowned)",
        "Strong cycles: " + ("; ".join(" <-> ".join(c) for c in cycles) or "none"),
        "Held strongly by more than one type: " + (", ".join(shared) or "none"),
        "Held by nothing: " + (", ".join(roots) or "none"),
    ]
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description="Build an architecture board page.")
    parser.add_argument("data", type=Path, help="JSON file describing the types")
    parser.add_argument("--out", type=Path, required=True, help="directory for index.html")
    args = parser.parse_args()

    try:
        data = json.loads(args.data.read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError) as error:
        print(f"error: cannot read {args.data}: {error}", file=sys.stderr)
        return 1

    errors = validate(data)
    if errors:
        print(f"error: {args.data} is not a valid board:", file=sys.stderr)
        for message in errors:
            print(f"  - {message}", file=sys.stderr)
        return 1

    template = TEMPLATE.read_text(encoding="utf-8")
    if template.count(PLACEHOLDER) != 1:
        print(f"error: {TEMPLATE} must contain {PLACEHOLDER} exactly once", file=sys.stderr)
        return 1

    embedded = json.dumps(data, ensure_ascii=False, separators=(",", ":"))
    embedded = embedded.replace("<", "\\u003c")
    page = template.replace(PLACEHOLDER, embedded)

    args.out.mkdir(parents=True, exist_ok=True)
    target = args.out / "index.html"
    target.write_text(page, encoding="utf-8")

    print(summarize(data))
    print(f"Wrote {target}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
