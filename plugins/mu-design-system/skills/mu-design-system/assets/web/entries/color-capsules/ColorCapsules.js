// One colour out of a row: the chosen one is a capsule, the others are circles. Needs tokens.js and
// DesignPlayground.js (springs, continuous corners). What one gives up in width the other takes, so the row
// keeps its length and only the colours between the two move.
// Behaviour: <ui-radio-group> and <ui-radio> of UI SDK, so the row is one stop for Tab and the arrow keys choose.
(function (root, factory) {
  const node = typeof module === "object";
  const make = factory(node ? require("../../DesignPlayground.js") : root.DesignPlayground, node ? require("../../tokens.js") : root.Tokens);
  if (typeof module === "object" && module.exports) module.exports = make;
  else root.ColorCapsules = make;
})(typeof self === "undefined" ? this : self, function (kit, Tokens) {
  "use strict";

  const { motion } = Tokens;
  /** How far each one is on its way to a capsule, 0 to 1, with the choice at `index`, which may lie between two. */
  const sharesAt = (count, index) => Array.from({ length: count }, (_, i) => Math.max(0, 1 - Math.abs(i - index)));

  const properties = (() => {
    const { define, choice, flag, text, list, event, other } = typeof Properties === "undefined" ? require("../../properties.js") : Properties;
    return define("ColorCapsules", {
      size: choice(["compact", "regular", "large"], "regular", "Height. A circle is as wide, the chosen one twice as wide"),
      named: flag("The name of the chosen colour stands above the row", "look", true),
      value: { ...other("One of the values", undefined, "The colour that is chosen", "state"), startsAs: "The first" },
      options: list("The colours, each a name, a paint and, if it is not the name, a value. A paint is a colour or a gradient", "[[name, paint, value], ...]"),
      label: text("Spoken for the row"),
      onChange: event("Gets the value of a new choice"),
    }, { speed: () => 1, still: null });
  })();

  /**
   * `options` is [[name, paint, value], ...]. A paint belongs to the thing, so it is the same in light and dark.
   * `still` is an index, 0.5 for halfway, drawn with no interaction.
   * Call `kit.continuousCorners` once it is on the page; it follows the widths from then on.
   */
  function create(given) {
    const own = ([name, , value = name]) => value;
    const { label, options, value = own(given.options[0]), size, named, onChange, speed, still } = properties.read(given);
    const make = (tag, className, ...children) => { const node = document.createElement(tag); node.className = className; node.append(...children); return node; };
    const live = still === null;
    let index = live ? Math.max(0, options.findIndex((option) => own(option) === value)) : Math.round(still);

    const faces = options.map(([, paint]) => { const face = make("i", "cc-face"); face.dataset.corner = "capsule"; face.style.setProperty("--paint", paint); return face; });
    const picks = options.map(([name], i) => {
      const pick = make(live ? "ui-radio" : "span", "cc-pick", faces[i]);
      if (!live) return pick;
      pick.setAttribute("value", String(i));
      pick.setAttribute("aria-label", name);
      pick.addEventListener("pointerdown", () => pick.style.setProperty("--press-time", `${0.2 / speed()}s`));
      return pick;
    });
    const row = make(live ? "ui-radio-group" : "div", "cc-row", ...picks);
    const title = make("p", "");
    title.hidden = !named;
    const element = make("div", `ccaps ${size}`, title, row);

    const shares = new kit.SpringGroup({ ...sharesAt(options.length, still ?? index) }, motion.close);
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
      const gap = Tokens.space[0], edge = Tokens.space[1], more = edge + height / 2;
      const from = edge + index * (height + gap), to = from + 2 * height; // where it will be, not where it is
      // Counted from where the row starts. Written from right to left, a browser counts the same way below zero.
      const way = getComputedStyle(row).direction === "rtl" ? -1 : 1, now = row.scrollLeft * way;
      const next = Math.max(0, Math.min(from - more, Math.max(to + more - room, now)));
      if (next !== now) row.scrollTo?.({ left: next * way, behavior });
    }
    function choose(next) {
      index = next;
      title.textContent = options[index][0];
      const target = { ...sharesAt(options.length, index) };
      if (reduced()) { shares.jump(target); draw(); reveal("auto"); return; }
      // From the widths and the speeds they have now. All follow one spring, so together they stay as long as before.
      const { push, use, ...spring } = motion.close;
      shares.to(target, spring, Object.fromEntries(Object.keys(target).map((i) => [i, shares.velocity[i] + push * (target[i] - shares.value[i])])));
      loop.start();
      reveal("smooth");
    }

    title.textContent = options[index][0];
    draw();
    if (live) {
      row.setAttribute("aria-label", label);
      row.value = String(index);
      row.addEventListener("valuechange", ({ detail }) => { const next = Number(detail.value); if (next === index) return; choose(next); onChange(own(options[next])); });
      title.setAttribute("aria-hidden", "true"); // the row says the name itself
      if (typeof ResizeObserver !== "undefined") new ResizeObserver(() => reveal("auto")).observe(row);
    } else element.setAttribute("aria-hidden", "true");

    return {
      element,
      select: (next) => { const at = options.findIndex((option) => own(option) === next); if (at < 0) return; row.value = String(at); choose(at); },
      setSize: (next) => { element.className = `ccaps ${next}`; },
      setNamed: (next) => { title.hidden = !next; },
      get value() { return own(options[index]); },
      get shares() { return Object.values(shares.value); },
    };
  }

  return { create, sharesAt, properties };
});
