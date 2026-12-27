// The last of a page: who made it, where else to go, and what has to be said. Needs tokens.js.
(function (root, factory) {
  const make = factory(root.DesignPlayground, root.Tokens);
  if (typeof module === "object" && module.exports) module.exports = make;
  else root.SiteFooter = make;
})(typeof self === "undefined" ? this : self, function (kit, Tokens) {
  "use strict";
  const el = (tag, className, ...children) => { const node = document.createElement(tag); if (className) node.className = className; node.append(...children.filter((child) => child != null && child !== false)); return node; };

  const properties = (() => {
    const { define, text, list, part, event } = typeof Properties === "undefined" ? require("../../properties.js") : Properties;
    return define("SiteFooter", {
      name: text("The name of the app"),
      mark: part("The app\u2019s mark"),
      line: text("Who made it, in a line", ""),
      groups: list("Groups of links, each with a title", "[[title, [[label, href], ...]], ...]", []),
      legal: text("What has to be said", ""),
      onSelect: event("Hears every link before it is followed"),
    });
  })();

  /** `groups` is [[title, [[label, href], ...]], ...]. */
  function create(given) {
    const { name, mark, line, groups, legal, onSelect } = properties.read(given);
    const element = el("footer", "sf", el("div", "sf-inner",
      el("div", "sf-own", el("p", "sf-name", mark, name), line && el("p", "", line)),
      ...groups.map(([title, links]) => {
        const nav = el("nav", "sf-group", el("p", "sf-title", title), el("ul", "", ...links.map(([label, href]) => {
          const link = el("a", "", label);
          link.href = href;
          link.addEventListener("click", (event) => onSelect(href, event));
          return el("li", "", link);
        })));
        nav.setAttribute("aria-label", title);
        return nav;
      }),
      legal && el("p", "sf-legal", legal)));
    element.dataset.slot = "site-footer";
    return { element };
  }

  return { create, properties };
});
