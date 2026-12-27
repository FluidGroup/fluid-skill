// A few amounts beside each other, one of them the point. Needs tokens.js and DesignPlayground.js.
(function (root, factory) {
  const make = factory(root.DesignPlayground, root.Tokens);
  if (typeof module === "object" && module.exports) module.exports = make;
  else root.BarFigures = make;
})(typeof self === "undefined" ? this : self, function (kit, Tokens) {
  "use strict";
  const el = (tag, className, ...children) => { const node = document.createElement(tag); if (className) node.className = className; node.append(...children.filter((child) => child != null && child !== false)); return node; };

  const properties = (() => {
    const { define, number, text, list } = typeof Properties === "undefined" ? require("../../properties.js") : Properties;
    return define("BarFigures", {
      strong: number("The row the figure is about, from 0", 0, "look"),
      title: text("What is compared"),
      rows: list("The bars, each a name, an amount and the amount in words", "[[name, amount, words], ...]"),
      source: text("Where the numbers are from", ""),
    });
  })();

  /** `rows` is [[name, amount, the amount in words], ...]; `strong` is the row the figure is about. `source` says where the numbers are from. */
  function create(given) {
    const { title, rows, strong, source } = properties.read(given);
    const most = Math.max(...rows.map(([, amount]) => amount));
    const list = el("dl", "bf-rows", ...rows.map(([name, amount, text], i) => {
      const bar = el("i", "bf-bar");
      bar.style.width = `${(amount / most) * 100}%`;
      bar.dataset.corner = "capsule";
      return el("div", `bf-row${i === strong ? " bf-strong" : ""}`, el("dt", "", name), el("dd", "", el("span", "bf-track", bar), el("span", "bf-text", text)));
    }));
    const element = el("figure", "bf", el("p", "bf-title", title), list, source && el("p", "bf-source", source));
    element.dataset.corner = String(Tokens.page.corner);
    element.dataset.slot = "bar-figures";
    element.dataset.arrive = "";
    return { element };
  }

  return { create, properties };
});
