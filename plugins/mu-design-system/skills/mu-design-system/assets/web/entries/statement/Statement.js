// What one part of a page says: a word above, one sentence in ink, the rest of the thought in recede.
// Needs tokens.js. Plain headings and lists; there is no behaviour in it.
(function (root, factory) {
  const make = factory(root.DesignPlayground, root.Tokens);
  if (typeof module === "object" && module.exports) module.exports = make;
  else root.Statement = make;
})(typeof self === "undefined" ? this : self, function (kit, Tokens) {
  "use strict";
  const el = (tag, className, ...children) => { const node = document.createElement(tag); if (className) node.className = className; node.append(...children.filter((child) => child != null && child !== false)); return node; };

  const sizes = ["hero", "statement", "aside"];

  const properties = (() => {
    const { define, choice, flag, number, text, list } = typeof Properties === "undefined" ? require("../../properties.js") : Properties;
    return define("Statement", {
      size: choice(["hero", "statement", "aside"], "statement", "How large the sentence is"),
      centred: flag("Centred instead of from the left", "look"),
      lead: text("The sentence to remember"),
      rest: text("The rest of the thought, a step back", ""),
      eyebrow: text("A word above", ""),
      points: list("Claims, each with an answer", "[[claim, answer], ...]", []),
      note: text("A small line at the end", ""),
      level: { ...number("The level of its heading"), start: undefined, startsAs: "1 for a hero, else 2" },
    });
  })();

  /**
   * `lead` is the sentence to remember and `rest` finishes the thought; both are one heading. `points` is
   * [[question or claim, answer], ...]. `level` is the heading's place in the page, 1 for its first.
   */
  function create(given) {
    const { eyebrow, lead, rest, points, note, size, level = given.size === "hero" ? 1 : 2, centred } = properties.read(given);
    const heading = el(`h${level}`, "st-heading", el("span", "st-lead", lead), rest && " ", rest && el("span", "st-rest", rest));
    const parts = [
      eyebrow && el("p", "st-eyebrow", eyebrow), heading,
      points.length > 0 && el("ul", "st-points", ...points.map(([claim, text]) => el("li", "", el("b", "", claim), ` ${text}`))),
      note && el("p", "st-note", note),
    ].filter(Boolean);
    for (const part of parts) part.dataset.arrive = "";
    const element = el("div", `st size-${size}${centred ? " centred" : ""}`, ...parts);
    element.dataset.slot = "statement";
    return { element, heading };
  }

  return { create, sizes, properties };
});
