// The end of a page: one sentence that fills with ink as it is read, then the same action as at the start.
// Needs tokens.js and the statement.
(function (root, factory) {
  const make = factory(root.DesignPlayground, root.Tokens, root.Statement);
  if (typeof module === "object" && module.exports) module.exports = make;
  else root.ClosingSection = make;
})(typeof self === "undefined" ? this : self, function (kit, Tokens, Statement) {
  "use strict";
  const el = (tag, className, ...children) => { const node = document.createElement(tag); if (className) node.className = className; node.append(...children.filter((child) => child != null && child !== false)); return node; };

  /** How much of word `i` of `count` is inked when `p`, 0 to 1, of the sentence has been read. Three words are on their way at a time. */
  const inked = (i, count, p) => Math.max(0, Math.min(1, (p * (count + 3) - i) / 3));

  const properties = (() => {
    const { define, text, list, part, other } = typeof Properties === "undefined" ? require("../../properties.js") : Properties;
    return define("ClosingSection", {
      sentence: text("The last thing said. It fills as it is read"),
      statement: other("What Statement takes", null, "The words under it"),
      mark: part("The app\u2019s mark"),
      actions: list("Buttons under the words", "[element, ...]", []),
    }, { read: null });
  })();

  /** `sentence` is the last thing said. `statement`, `mark` and `actions` stand under it, centred. `read` is a share, 0 to 1, for one still state. */
  function create(given) {
    const { sentence, statement, mark, actions, read } = properties.read(given);
    const words = sentence.split(" ").map((word) => el("span", "", word));
    const line = el("p", "cl-sentence", ...words.flatMap((word) => [word, " "]));
    const element = el("section", "cl", line, statement && el("div", "cl-act", mark, Statement.create({ centred: true, ...statement }).element, actions.length > 0 && el("div", "cl-actions", ...actions)));
    element.dataset.slot = "closing-section";
    const setRead = (p) => words.forEach((word, i) => word.style.setProperty("--ink-share", `${Math.round(inked(i, words.length, p) * 100)}%`));

    const reduced = globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    setRead(read ?? (reduced ? 1 : 0));
    if (read === null && !reduced) {
      let asked = false;
      const measure = () => {
        asked = false;
        if (!element.isConnected) { removeEventListener("scroll", ask); return; }
        const box = line.getBoundingClientRect();
        // From when its first line is well in view to when its last line passes the middle of the window.
        setRead((innerHeight * 0.85 - box.top) / (innerHeight * 0.35 + box.height));
      };
      const ask = () => { if (!asked) { asked = true; requestAnimationFrame(measure); } };
      addEventListener("scroll", ask, { passive: true });
      requestAnimationFrame(measure);
    }
    return { element, setRead };
  }

  return { create, inked, properties };
});
