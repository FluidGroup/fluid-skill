// Questions people ask before they decide, each opening its answer in place.
// Behaviour: <ui-accordion> of UI SDK. The looks are ours. Needs tokens.js, DesignPlayground.js and the statement.
(function (root, factory) {
  const make = factory(root.DesignPlayground, root.Tokens, root.Statement);
  if (typeof module === "object" && module.exports) module.exports = make;
  else root.Questions = make;
})(typeof self === "undefined" ? this : self, function (kit, Tokens, Statement) {
  "use strict";
  const el = (tag, className, ...children) => { const node = document.createElement(tag); if (className) node.className = className; node.append(...children.filter((child) => child != null && child !== false)); return node; };

  const properties = (() => {
    const { define, number, list, other } = typeof Properties === "undefined" ? require("../../properties.js") : Properties;
    return define("Questions", {
      open: number("The question that starts open, from 0", null, "state"),
      statement: other("What Statement takes", null, "The words before them"),
      items: list("The questions, each with its answer", "[[question, answer], ...]"),
    }, { still: false });
  })();

  /** `items` is [[question, answer], ...]. `open` is the index of one that starts open. Several can be open at once. */
  function create(given) {
    const { statement, items, open, still } = properties.read(given);
    const list = el(still ? "div" : "ui-accordion", "qs-list", ...items.map(([question, answer], i) => {
      const shown = i === open;
      const sign = el("span", "qs-sign");
      sign.innerHTML = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 4V16M4 10H16"/></svg>';
      const press = el(still ? "span" : "button", "qs-press", el("span", "", question), sign), panel = el(still ? "div" : "ui-accordion-panel", "qs-panel", el("p", "", answer));
      if (still) { panel.hidden = !shown; return el("div", "qs-item", el("h3", "", press), panel); }
      press.type = "button";
      press.setAttribute("aria-expanded", String(shown));
      panel.hidden = !shown;
      const item = el("ui-accordion-item", "qs-item", el("ui-accordion-header", "", el("h3", "", el("ui-accordion-trigger", "", press))), panel);
      item.setAttribute("value", String(i));
      return item;
    }));
    if (!still) {
      list.setAttribute("multiple", "");
      if (open !== null) list.setAttribute("default-value", String(open));
    }
    list.dataset.arrive = "";
    const element = el("section", "qs", el("div", "qs-inner", statement && Statement.create({ size: "aside", ...statement }).element, list));
    if (still) element.setAttribute("aria-hidden", "true");
    element.dataset.slot = "questions";
    return { element };
  }

  return { create, properties };
});
