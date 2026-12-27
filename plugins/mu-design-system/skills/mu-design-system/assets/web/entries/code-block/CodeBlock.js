// The code block: a note, a button that copies, and the code. Needs tokens.js and ActionButton.
(function (root, factory) {
  const make = factory(root);
  if (typeof module === "object" && module.exports) module.exports = make;
  else root.CodeBlock = make;
})(typeof self === "undefined" ? this : self, function (root) {
  "use strict";
  const { ActionButton, Semantics, Tokens } = root;

  const properties = (() => {
    const { define, choice, flag, text } = typeof Properties === "undefined" ? require("../../properties.js") : Properties;
    return define("CodeBlock", {
      tone: choice(["ground", "surface"], "ground", "What it lies on"),
      wrap: flag("Long lines go on below, for text that is read", "look"),
      whole: flag("As high as its text, without scrolling inside", "look"),
      copy: flag("A button that copies all of it", "look", true),
      text: text("The code", ""),
      note: text("A line above it"),
    });
  })();

  /** `tone` is "ground" on the page and "surface" on a surface. The code scrolls once it is higher
   * than 480 points, unless it is `whole`; `wrap` is for text that is read, not run. */
  function create(given) {
    const { text, note, tone, wrap, whole, copy: copies } = properties.read(given);
    const element = document.createElement("div");
    element.className = "code-block";
    element.dataset.slot = "code-block";
    const head = document.createElement("div"), words = document.createElement("p"), block = document.createElement("pre"), code = document.createElement("code");
    head.className = "code-head";
    words.className = "code-note";
    words.textContent = note;
    block.className = `code-text${tone === "surface" ? " quiet" : ""}${wrap ? " wrapped" : ""}${whole ? " unfolded" : ""}`;
    block.tabIndex = 0; // it scrolls, so it can be reached from the keyboard
    block.dataset.corner = String(Tokens.corner.medium[0]);
    let back = 0;
    const copy = ActionButton.create({ ...Semantics.button("primary"), label: "Copy", onPress: async () => {
      try { await navigator.clipboard.writeText(code.textContent); copy.setLabel("Copied"); }
      catch { copy.setLabel("Select the text to copy"); }
      clearTimeout(back);
      back = setTimeout(() => copy.setLabel("Copy"), 1600);
    } });
    const setText = (next) => { code.textContent = next; };
    setText(text);
    block.append(code);
    head.append(words, ...(copies ? [copy.element] : []));
    element.append(head, block);
    return { element, setText };
  }

  return { create, properties };
});
