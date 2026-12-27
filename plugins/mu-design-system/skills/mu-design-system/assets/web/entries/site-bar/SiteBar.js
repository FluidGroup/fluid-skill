// The bar of a page. At the top it is part of the page; once the page moves it draws in and floats.
// Needs tokens.js and DesignPlayground.js. All of it follows one number, 0 at the top and 1 floating.
(function (root, factory) {
  const make = factory(root.DesignPlayground, root.Tokens);
  if (typeof module === "object" && module.exports) module.exports = make;
  else root.SiteBar = make;
})(typeof self === "undefined" ? this : self, function (kit, Tokens) {
  "use strict";
  const el = (tag, className, ...children) => { const node = document.createElement(tag); if (className) node.className = className; node.append(...children.filter((child) => child != null && child !== false)); return node; };

  const { bar } = Tokens.page, { motion } = Tokens;

  const properties = (() => {
    const { define, flag, text, list, part, event } = typeof Properties === "undefined" ? require("../../properties.js") : Properties;
    return define("SiteBar", {
      follow: flag("Floats by itself once the page is scrolled", "state"),
      floating: flag("Starts afloat", "state"),
      name: text("The name of the app"),
      href: text("Where the name leads", "#"),
      mark: part("The app\u2019s mark"),
      links: list("The parts of the page, each a label and an address", "[[label, href], ...]", []),
      action: part("The one button"),
      onSelect: event("Hears every link before it is followed"),
    }, { speed: () => 1, still: false });
  })();

  /**
   * `links` is [[label, href], ...] and `action` the one button. With `follow` it floats by itself when the
   * window scrolls; otherwise call `setFloating`. `still` draws one end with no motion.
   */
  function create(given) {
    const { name, href, mark, links, action, follow, floating, onSelect, speed, still } = properties.read(given);
    const home = el("a", "sb-home", mark, el("span", "", name));
    home.href = href;
    const nav = el("nav", "sb-links", ...links.map(([title, to]) => { const link = el("a", "", title); link.href = to; return link; }));
    nav.setAttribute("aria-label", name);
    const edge = document.createElementNS("http://www.w3.org/2000/svg", "svg"), line = document.createElementNS("http://www.w3.org/2000/svg", "path");
    edge.classList.add("sb-edge");
    edge.setAttribute("aria-hidden", "true");
    edge.append(line);
    const face = el("div", "sb-face", edge, home, links.length > 0 && nav, action);
    const element = el("header", "sb", face);
    element.dataset.slot = "site-bar";
    for (const link of [home, ...nav.children]) link.addEventListener("click", (event) => onSelect(link.getAttribute("href"), event));

    const spot = new kit.SpringGroup({ p: floating ? 1 : 0 }, motion.close);
    const reduced = () => Boolean(globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches);
    function draw() {
      const room = element.clientWidth;
      if (!room) return;
      const p = Math.max(0, spot.value.p), height = face.offsetHeight || bar.height;
      // At the top it is as wide as the text of the page, floating as wide as it needs to be.
      const wide = Math.min(room - 2 * 16, Tokens.page.width), narrow = Math.min(room - 2 * bar.top, bar.width);
      const width = wide + (narrow - wide) * p;
      face.style.width = `${width.toFixed(2)}px`;
      face.style.transform = `translateY(${(bar.top * p).toFixed(2)}px)`;
      face.style.setProperty("--p", Math.min(1, p).toFixed(4));
      kit.setCorners(face, width, height, Infinity);
      edge.setAttribute("viewBox", `0 0 ${width.toFixed(2)} ${height}`);
      line.setAttribute("d", kit.continuousPath(width, height, Infinity, { inset: 0.5 }));
    }
    const loop = kit.createLoop((dt) => {
      spot.step(dt);
      const done = spot.settled(0.001);
      if (done) spot.jump(spot.target);
      draw();
      return !done;
    }, { speed });
    function setFloating(next) {
      const p = next ? 1 : 0;
      element.toggleAttribute("data-floating", next);
      if (spot.target.p === p) return;
      const { push, use, ...spring } = motion.close;
      if (still || reduced()) { spot.jump({ p }); draw(); return; }
      spot.to({ p }, spring, { p: spot.velocity.p + push * 0.4 * (p - spot.value.p) });
      loop.start();
    }
    element.toggleAttribute("data-floating", floating);
    if (follow) {
      const read = () => { if (!element.isConnected) removeEventListener("scroll", read); else setFloating(scrollY > bar.after); };
      addEventListener("scroll", read, { passive: true });
    }
    if (typeof ResizeObserver !== "undefined") new ResizeObserver(draw).observe(element);
    return { element, setFloating, draw, get p() { return spot.value.p; } };
  }

  return { create, properties };
});
