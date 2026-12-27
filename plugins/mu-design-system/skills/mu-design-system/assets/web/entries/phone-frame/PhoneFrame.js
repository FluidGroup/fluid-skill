// A phone to show a screen in. Drawn, and nobody's product: a rim, a bezel and a screen around one centre.
// Needs tokens.js and DesignPlayground.js (continuous corners). It is a picture, so it keeps one size.
(function (root, factory) {
  const make = factory(root.DesignPlayground, root.Tokens);
  if (typeof module === "object" && module.exports) module.exports = make;
  else root.PhoneFrame = make;
})(typeof self === "undefined" ? this : self, function (kit, Tokens) {
  "use strict";
  const el = (tag, className, ...children) => { const node = document.createElement(tag); if (className) node.className = className; node.append(...children.filter((child) => child != null && child !== false)); return node; };

  const SIZE = { width: 280, height: 580, corner: 52, rim: 2, bezel: 8 };

  const properties = (() => {
    const { define, text, part, NEEDED } = typeof Properties === "undefined" ? require("../../properties.js") : Properties;
    return define("PhoneFrame", {
      screen: part("What is on the screen, laid out on 260 \u00d7 560 points", NEEDED),
      label: text("Says in words what the picture shows"),
    });
  })();

  /** `screen` is any element; it is laid out on 260 x 560 points. `label` says in words what the picture shows. */
  function create(given) {
    const { screen, label } = properties.read(given);
    const { corner, rim, bezel } = SIZE;
    const glass = el("div", "ph-screen", screen), body = el("div", "ph-bezel", glass), element = el("div", "ph-frame", body);
    element.dataset.corner = String(corner);
    body.dataset.corner = String(Tokens.concentric(corner, rim));
    glass.dataset.corner = String(Tokens.concentric(corner, rim + bezel));
    element.dataset.slot = "phone-frame";
    element.setAttribute("role", "img");
    element.setAttribute("aria-label", label);
    const show = (next) => glass.replaceChildren(next);
    return { element, show, describe: (text) => element.setAttribute("aria-label", text) };
  }

  return { create, SIZE, properties };
});
