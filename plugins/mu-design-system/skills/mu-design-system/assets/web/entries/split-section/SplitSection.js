// Words on one side, the thing itself on the other. The next one changes sides.
// Needs tokens.js and DesignPlayground.js, the statement and the segmented control.
(function (root, factory) {
  const make = factory(root.DesignPlayground, root.Tokens, root.Semantics, root.Statement, root.SegmentedControl);
  if (typeof module === "object" && module.exports) module.exports = make;
  else root.SplitSection = make;
})(typeof self === "undefined" ? this : self, function (kit, Tokens, Semantics, Statement, SegmentedControl) {
  "use strict";
  const el = (tag, className, ...children) => { const node = document.createElement(tag); if (className) node.className = className; node.append(...children.filter((child) => child != null && child !== false)); return node; };

  const properties = (() => {
    const { define, choice, text, list, part, event, other, NEEDED } = typeof Properties === "undefined" ? require("../../properties.js") : Properties;
    return define("SplitSection", {
      side: choice(["start", "end"], "end", "Where the picture stands"),
      panel: choice(["none", "picture", "whole"], "none", "A surface under the picture, or a dark one under everything"),
      statement: other("What Statement takes", NEEDED, "The words"),
      actions: list("Buttons under the words", "[element, ...]", []),
      meta: text("One small line under the buttons", ""),
      picture: part("The thing itself"),
      views: list("Several pictures with a switch, each a label and an element", "[[label, element], ...]", null),
      onView: event("Gets the number of the picture that is shown"),
    }, { still: null });
  })();

  /**
   * `statement` is what Statement.create takes. `picture` is an element, or `views` is [[label, element], ...]
   * with a switch under the picture; the switch turns by itself once, when the picture is first seen.
   * `side` is where the picture stands. `panel` puts the picture on a surface; "whole" puts everything on a dark one.
   */
  function create(given) {
    const { statement, actions, meta, picture, views, side, panel, onView, still } = properties.read(given);
    const words = Statement.create(statement);
    const act = actions.length > 0 && el("div", "sp-actions", ...actions), fine = meta && el("p", "sp-meta", meta);
    for (const part of [act, fine]) if (part) part.dataset.arrive = "";
    const stage = el("div", "sp-stage", views ? views[0][1] : picture);
    const show = el("figure", "sp-show", stage);
    show.dataset.arrive = "";
    if (panel === "picture") stage.dataset.corner = String(Tokens.page.corner);

    let control = null;
    if (views) {
      let touched = false;
      const turn = (at) => { stage.replaceChildren(views[at][1]); kit.continuousCorners(stage); onView(at); };
      control = SegmentedControl.create({ ...Semantics.choice("setting", "row"), label: "Compare", options: views.map(([label], i) => [label, i]), still, onChange: (at) => { touched = true; turn(at); } });
      show.append(el("div", "sp-switch", control.element));
      const reduced = globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
      if (still === null && !reduced && typeof IntersectionObserver !== "undefined") {
        const seen = new IntersectionObserver((entries) => {
          if (!entries.some((entry) => entry.isIntersecting)) return;
          seen.disconnect();
          setTimeout(() => { if (!touched && show.isConnected) { control.select(1); turn(1); } }, 1600);
        }, { threshold: 0.6 });
        seen.observe(show);
      }
    }
    const inner = el("div", `sp-inner side-${side}`, el("div", "sp-words", words.element, act, fine), show);
    const element = el("section", `sp panel-${panel}`, inner);
    if (panel === "whole") inner.dataset.corner = String(Tokens.page.corner);
    element.dataset.slot = "split-section";
    return { element, control };
  }

  return { create, properties };
});
