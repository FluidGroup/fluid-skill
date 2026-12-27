// The 4:3 card: something live on a plain surface, with its name under it.
// Needs tokens.js. Call `Card.settle` once it is on the page, before it is first painted.
(function (root, factory) {
  const make = factory(root.DesignPlayground, root.Tokens);
  if (typeof module === "object" && module.exports) module.exports = make;
  else root.Card = make;
})(typeof self === "undefined" ? this : self, function (kit, Tokens) {
  "use strict";
  // Everything is composed at 400 x 300 points and scaled as a whole, so a card, a large view and a
  // state are the same picture at different sizes.
  const FRAME = { width: 400, height: 300, margin: 28, largest: 2 };
  const el = (tag, className, ...children) => { const node = document.createElement(tag); node.className = className; node.append(...children); return node; };

  /** The reader's text size, 1 when it is normal. */
  const textScale = () => (parseFloat(getComputedStyle(document.documentElement).fontSize) || 16) / 16;

  /**
   * How much something is enlarged on the card: at most twice, and always inside the margin. With larger
   * text the content is larger itself, so it is enlarged less and the picture stays whole.
   */
  const enlargement = ([width, height], text = textScale()) => Math.min(FRAME.largest / text,
    (FRAME.width - 2 * FRAME.margin) / (width * text), (FRAME.height - 2 * FRAME.margin) / (height * text));

  const extents = new WeakMap();
  const fit = (frame, width = frame.clientWidth) => {
    if (width) frame.style.setProperty("--fit", width / FRAME.width);
    if (extents.has(frame)) frame.style.setProperty("--fitted", String(enlargement(extents.get(frame))));
  };
  const frames = typeof ResizeObserver === "undefined" ? null
    : new ResizeObserver((sizes) => { for (const { target, contentRect } of sizes) fit(target, contentRect.width); });

  const face = (className, ...children) => {
    const node = el("div", `stage ${className}`, ...children);
    node.dataset.corner = String(Tokens.corner.card[0]);
    node.dataset.slot = "card-stage";
    return node;
  };

  /**
   * The picture alone. `extent` is [width, height], the largest the content ever gets. `tone` is
   * "ground" for a card on the page and "surface" for one that lies on a surface itself.
   */
  function stage({ content, extent, id = "", size = "small", tone = "ground" }) {
    const scaled = el("div", "scaled", content);
    const node = face(`${size}${tone === "surface" ? " on-surface" : ""}`, el("div", "canvas", scaled));
    if (id) node.dataset.stage = id;
    extents.set(node, extent);
    fit(node);
    frames?.observe(node);
    return node;
  }

  const properties = (() => {
    const { define, choice, text, part, other, NEEDED } = typeof Properties === "undefined" ? require("../../properties.js") : Properties;
    return define("Card", {
      size: choice(["small", "large"], "small", "In a grid, or the one a page is about"),
      tone: choice(["ground", "surface"], "ground", "What it lies on"),
      content: part("What is shown, live", NEEDED),
      extent: other("Width and height in points", NEEDED, "The largest the content ever gets"),
      title: text("Its name"),
      detail: text("A few words after the name", ""),
      href: text("Where it leads"),
      heading: text("The level of the name", "h3"),
      id: text("Names the picture, so that it can grow into another", ""),
    });
  })();

  /** The picture with a title and a detail. The link covers the card; what is on it stays touchable. */
  function create(given) {
    const { title, detail, href, heading, ...picture } = properties.read(given);
    const link = el("a", "card-link", title);
    link.href = href;
    const card = el("article", "card", stage(picture), el("div", "card-about", el(heading, "card-title", link), el("p", "card-detail", detail)));
    card.dataset.slot = "card";
    return card;
  }

  /** Words where the picture would be. */
  const note = ({ title, detail }) => el("aside", "card", face("note on-surface", el("h3", "card-title", title), el("p", "card-detail", detail)));

  /** Sizes every card and corner in `root` at once; again after the text size changed. */
  function settle(root = document) {
    for (const frame of root.querySelectorAll(".canvas")) fit(frame.parentNode);
    kit.continuousCorners(root);
  }

  return { create, stage, note, settle, enlargement, FRAME, properties };
});
