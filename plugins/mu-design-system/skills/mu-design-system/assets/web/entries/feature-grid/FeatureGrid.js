// Several small things of equal weight: pictures with a name and a line, or tiles with a sign and a name.
// Needs tokens.js and DesignPlayground.js.
(function (root, factory) {
  const make = factory(root.DesignPlayground, root.Tokens);
  if (typeof module === "object" && module.exports) module.exports = make;
  else root.FeatureGrid = make;
})(typeof self === "undefined" ? this : self, function (kit, Tokens) {
  "use strict";
  const el = (tag, className, ...children) => { const node = document.createElement(tag); if (className) node.className = className; node.append(...children.filter((child) => child != null && child !== false)); return node; };

  const kinds = ["pictures", "tiles"];

  const properties = (() => {
    const { define, choice, number, list } = typeof Properties === "undefined" ? require("../../properties.js") : Properties;
    return define("FeatureGrid", {
      kind: choice(["pictures", "tiles"], "pictures", "Pictures with a name and a line, or a sign and a name"),
      level: number("The level of its headings", 3),
      items: list("The things, each with a title and a picture or an icon", "[{ picture, title, text }, ...] or, as tiles, [{ icon, title }, ...]"),
    });
  })();

  /** Pictures: `items` is [{ picture, title, text }, ...]. Tiles: [{ icon, title }, ...], `icon` as the d of a path on a 20 x 20 grid. */
  function create(given) {
    const { items, kind, level } = properties.read(given);
    const element = el("div", `fg fg-${kind}`, el("div", "fg-items", ...items.map(({ picture, icon, title, text }) => {
      const name = el(`h${level}`, "fg-title", title);
      let item;
      if (kind === "tiles") {
        const sign = el("span", "fg-sign");
        sign.innerHTML = '<svg viewBox="0 0 20 20" aria-hidden="true"><path/></svg>';
        sign.querySelector("path").setAttribute("d", icon);
        item = el("article", "fg-tile", sign, name);
        item.dataset.corner = String(Tokens.corner.card[0]);
        sign.dataset.corner = String(Tokens.concentric(Tokens.corner.card[0], 8));
      } else {
        const stage = el("div", "fg-stage", picture);
        stage.dataset.corner = String(Tokens.corner.card[0]);
        item = el("article", "", stage, name, el("p", "fg-text", text));
      }
      item.dataset.arrive = "";
      return item;
    })));
    element.dataset.slot = "feature-grid";
    return { element };
  }

  return { create, kinds, properties };
});
