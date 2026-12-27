// One colour out of a row: the chosen one is a capsule, the others are circles. A last circle with a plus can
// take any colour at all. The tintColor choices of this page are made here too. Needs tokens.js and
// DesignPlayground.js (springs, continuous corners). What one gives up in width the other takes, so the row
// keeps its length and only the colours between the two move.
// Behaviour: <ui-radio-group> and <ui-radio> of UI SDK, so the row is one stop for Tab and the arrow keys choose.
// Any other colour comes from the browser's own colour input.
(function (root, factory) {
  const node = typeof module === "object";
  const make = factory(node ? require("../../DesignPlayground.js") : root.DesignPlayground, node ? require("../../tokens.js") : root.Tokens);
  if (typeof module === "object" && module.exports) module.exports = make;
  else root.ColorCapsules = make;
})(typeof self === "undefined" ? this : self, function (kit, Tokens) {
  "use strict";

  const { motion } = Tokens;
  const OWN = "Your colour";
  const PLUS = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 3.5V12.5M3.5 8H12.5"/></svg>';
  /**
   * A paint as #rrggbb, the only thing the browser's colour input takes, as it looks inside `place` right now:
   * names, short forms and light-dark() are worked out by the browser. A gradient gives its first #rrggbb, or grey.
   */
  function plain(paint, place) {
    const probe = document.createElement("span");
    probe.style.color = paint;
    if (!probe.style.color) return /#[0-9a-f]{6}\b/i.exec(paint)?.[0] ?? "#808080"; // not a single colour
    place.append(probe);
    const seen = getComputedStyle(probe).color;
    probe.remove();
    const pen = Object.assign(document.createElement("canvas"), { width: 1, height: 1 }).getContext("2d");
    pen.fillStyle = seen;
    pen.fillRect(0, 0, 1, 1);
    return `#${[...pen.getImageData(0, 0, 1, 1).data].slice(0, 3).map((part) => part.toString(16).padStart(2, "0")).join("")}`;
  }
  /** How far each one is on its way to a capsule, 0 to 1, with the choice at `index`, which may lie between two. */
  const sharesAt = (count, index) => Array.from({ length: count }, (_, i) => Math.max(0, 1 - Math.abs(i - index)));

  const properties = (() => {
    const { define, choice, flag, text, list, event, other } = typeof Properties === "undefined" ? require("../../properties.js") : Properties;
    return define("ColorCapsules", {
      size: choice(["compact", "regular", "large"], "regular", "Height. A circle is as wide, the chosen one twice as wide"),
      named: flag("The name of the chosen colour stands above the row", "look", true),
      custom: flag("Any other colour can be picked too, from a circle with a plus at the end", "look"),
      value: { ...other("One of the values, or with custom any #rrggbb", undefined, "The colour that is chosen", "state"), startsAs: "The first" },
      options: list("The colours, each a name, a paint and, if you like, a value (the name, if left out) and a note beside the name. A paint is a colour or a gradient", "[[name, paint, value, note], ...]"),
      label: text("Spoken for the row"),
      onChange: event("Gets the value of a new choice; for a colour of one's own, #rrggbb"),
    }, { speed: () => 1, still: null });
  })();

  /**
   * `options` is [[name, paint, value, note], ...]. The paint of a thing is the same in light and dark; a colour
   * of the page can be `light-dark(#0a5bd6, #3f8cff)`.
   * `still` is an index, 0.5 for halfway, drawn with no interaction.
   * Call `kit.continuousCorners` once it is on the page; it follows the widths from then on.
   */
  function create(given) {
    const valueOf = ([name, , value = name]) => value;
    const { label, options, value = valueOf(given.options[0]), size, named, custom, onChange, speed, still } = properties.read(given);
    const make = (tag, className, ...children) => { const node = document.createElement(tag); node.className = className; node.append(...children); return node; };
    const live = still === null;
    const last = options.length; // where the reader's own colour stands, after all the others
    const isColour = (value) => typeof value === "string" && /^#[0-9a-f]{6}$/i.test(value);
    let mine = null; // the reader's own colour, while it is the choice
    let open = custom;
    /** Where a value stands, or -1. Takes a colour of one's own in. */
    const find = (value) => { const at = options.findIndex((option) => valueOf(option) === value); if (at >= 0 || !open || !isColour(value)) return at; mine = value; return last; };
    let index = Math.max(0, find(value));
    if (!live) index = Math.round(still);

    const face = (paint) => { const node = make("i", "cc-face"); node.dataset.corner = "capsule"; if (paint) node.style.setProperty("--paint", paint); return node; };
    const faces = [...options.map(([, paint]) => face(paint)), face()];
    faces[last].innerHTML = PLUS;
    const picks = options.map(([name], i) => {
      const pick = make(live ? "ui-radio" : "span", "cc-pick", faces[i]);
      if (!live) return pick;
      pick.setAttribute("value", String(i));
      pick.setAttribute("aria-label", name);
      pick.addEventListener("pointerdown", () => pick.style.setProperty("--press-time", `${0.2 / speed()}s`));
      return pick;
    });
    const field = make(live ? "label" : "span", "cc-pick cc-own", faces[last]);
    const input = live ? document.createElement("input") : null;
    if (input) {
      input.type = "color";
      // Just before it opens, since light and dark can have changed: it starts from the colour that is chosen.
      input.addEventListener("click", () => { input.value = index === last ? mine : plain(options[index][1], element); });
      input.addEventListener("input", () => { mine = input.value; choose(last); onChange(mine); });
      field.append(input);
    }
    const group = make(live ? "ui-radio-group" : "div", "cc-set", ...picks);
    const row = make("div", "cc-row", group, field);
    const title = make("p", "");
    title.hidden = !named;
    field.hidden = !custom;
    const element = make("div", `ccaps ${size}`, title, row);

    const shares = new kit.SpringGroup({ ...sharesAt(last + 1, still ?? index) }, motion.close);
    const reduced = () => Boolean(globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches);
    // Never narrower than a circle: an oval would show, however briefly.
    const draw = () => faces.forEach((face, i) => { face.style.width = `calc(var(--own) * ${(1 + Math.max(0, shares.value[i])).toFixed(4)})`; });
    const loop = kit.createLoop((dt) => {
      shares.step(dt);
      const done = shares.settled(0.001);
      if (done) shares.jump(shares.target);
      draw();
      return !done;
    }, { speed });

    /** Brings the chosen one into sight with a part of the next one, so that a press at the edge leads further. */
    function reveal(behavior) {
      const height = faces[0].offsetHeight, room = row.clientWidth;
      if (!height || row.scrollWidth <= room) return;
      const gap = Tokens.space[0], edge = parseFloat(getComputedStyle(row).paddingLeft) || Tokens.space[1], more = Tokens.space[1] + height / 2;
      const from = edge + index * (height + gap), to = from + 2 * height; // where it will be, not where it is
      // Counted from where the row starts. Written from right to left, a browser counts the same way below zero.
      const way = getComputedStyle(row).direction === "rtl" ? -1 : 1, now = row.scrollLeft * way;
      const next = Math.max(0, Math.min(from - more, Math.max(to + more - room, now)));
      if (next !== now) row.scrollTo?.({ left: next * way, behavior });
    }
    /** The name and its note, the colour in the last circle, and what the input is called. */
    function tell() {
      const isMine = index === last, [name, , , note] = isMine ? [OWN, mine, , mine] : options[index];
      title.replaceChildren(name, ...(note ? [make("span", "", note)] : []));
      field.classList.toggle("chosen", isMine);
      if (isMine) faces[last].style.setProperty("--paint", mine); else { mine = null; faces[last].style.removeProperty("--paint"); }
      if (!input) return;
      input.setAttribute("aria-label", isMine ? `${OWN}, ${mine}, chosen` : "Choose your own colour");
    }
    /** Tells the group without it answering: a value that is set makes no event. */
    const mark = () => { if (live) group.value = index === last ? null : String(index); };
    function choose(next) {
      index = next;
      mark();
      tell();
      const target = { ...sharesAt(last + 1, index) };
      if (reduced()) { shares.jump(target); draw(); reveal("auto"); return; }
      // From the widths and the speeds they have now. All follow one spring, so together they stay as long as before.
      const { push, use, ...spring } = motion.close;
      shares.to(target, spring, Object.fromEntries(Object.keys(target).map((i) => [i, shares.velocity[i] + push * (target[i] - shares.value[i])])));
      loop.start();
      reveal("smooth");
    }

    tell();
    draw();
    if (live) {
      group.setAttribute("aria-label", label);
      mark();
      group.addEventListener("valuechange", ({ detail }) => { const next = Number(detail.value); if (detail.value === null || next === index) return; choose(next); onChange(valueOf(options[next])); });
      title.setAttribute("aria-hidden", "true"); // the row says the name itself
      if (typeof ResizeObserver !== "undefined") new ResizeObserver(() => reveal("auto")).observe(row);
    } else element.setAttribute("aria-hidden", "true");

    return {
      element,
      select: (next) => { const at = find(next); if (at >= 0) choose(at); },
      setSize: (next) => { element.className = `ccaps ${next}`; },
      setNamed: (next) => { title.hidden = !next; },
      setCustom: (next) => { open = next; field.hidden = !next; if (!next && index === last) choose(0); },
      get value() { return index === last ? mine : valueOf(options[index]); },
      get shares() { return Object.values(shares.value); },
    };
  }

  return { create, sharesAt, properties };
});
