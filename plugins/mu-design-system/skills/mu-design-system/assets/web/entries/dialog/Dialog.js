// A question that has to be answered before anything else goes on.
// Needs tokens.js, semantics.js, DesignPlayground.js (continuous corners) and ActionButton.
// Behaviour: <ui-alert-dialog> of UI SDK. The looks are ours, and the answers are ActionButtons.
(function (root, factory) {
  const make = factory(root.DesignPlayground, root.Tokens, root.Semantics, root.ActionButton);
  if (typeof module === "object" && module.exports) module.exports = make;
  else root.Dialog = make;
})(typeof self === "undefined" ? this : self, function (kit, Tokens, Semantics, ActionButton) {
  "use strict";

  const el = (tag, className, ...children) => { const node = document.createElement(tag); node.className = className; node.append(...children); return node; };

  const properties = (() => {
    const { define, choice, text, list, part, event } = typeof Properties === "undefined" ? require("../../properties.js") : Properties;
    return define("Dialog", {
      shape: choice(["rounded", "capsule"], "rounded", "The corners of its buttons"),
      title: text("The question"),
      text: text("What happens, in a line", ""),
      icon: part("A mark above the question"),
      answers: list("The answers, each a label and a meaning", "[{ label, meaning, value, aside }, ...]"),
      onAnswer: event("Gets the value of the answer, or null after Escape"),
    }, { still: null, speed: () => 1, parts: {} });
  })();

  /**
   * Where the focus starts, and so what Return does: the answer that says yes. Where one of the answers removes
   * something for good, it is the one that leaves everything as it was, or none, so Return never destroys.
   */
  function startsAt(answers) {
    const first = (wanted) => answers.findIndex(({ meaning }) => meaning === wanted);
    return first("destructive") < 0 ? first("confirm") : first("cancel");
  }

  /**
   * What is seen, in place. `answers` is [{ label, meaning, value, aside }, ...] in reading order. `meaning` is
   * one of the actions in semantics.js, which decides how the answer looks; `aside` puts it at the other side.
   * `parts` are the tags for the title, the text and around each answer.
   */
  function panel(given) {
    const { title, text, icon, answers, shape, still, onAnswer, speed, parts } = properties.read(given);
    const start = startsAt(answers);
    const buttons = answers.map(({ label, value = label, meaning = "secondary", aside = false }, i) => {
      const made = ActionButton.create({ ...Semantics.button(meaning, "box"), shape, label, still: still && "rest", speed, onPress: () => onAnswer(value) });
      let node = made.element;
      if (parts.answer) { // UI SDK's own wrapper takes the place of the button's
        node = document.createElement(parts.answer);
        node.setAttribute("value", value);
        node.append(made.button);
      }
      if (i === start) made.button.dataset.first = "";
      if (aside) made.button.classList.add("dlg-aside");
      return { ...made, node };
    });
    const words = [el(parts.title ?? "p", "dlg-title", title), text && el(parts.text ?? "p", "dlg-text", text)].filter(Boolean);
    const face = el("div", "dlg-face", ...(icon ? [el("span", "dlg-icon", icon)] : []), ...words, el("div", "dlg-answers", ...buttons.map(({ node }) => node)));
    face.dataset.corner = String(Tokens.corner.card[0]);
    const element = el(parts.element ?? "div", "dlg", face);
    if (still) element.setAttribute("aria-hidden", "true");
    return { element, buttons, setShape: (next) => { for (const button of buttons) button.setShape(next); } };
  }

  /**
   * The same over the page. Append `element` somewhere, then call `open()`. `onAnswer` gets the value of the
   * answer, or null when it was left with Escape. A press outside does nothing: it is a question.
   */
  function create(given) {
    const { onAnswer } = properties.read(given);
    const root = document.createElement("ui-alert-dialog");
    const made = panel({ ...given, parts: { element: "ui-alert-dialog-content", title: "ui-alert-dialog-title", text: "ui-alert-dialog-description", answer: "ui-alert-dialog-close" } });
    const dim = el("ui-alert-dialog-backdrop", "dlg-dim");
    dim.hidden = made.element.hidden = true;
    made.element.classList.add("dlg-over");
    made.element.setAttribute("initial-focus", made.buttons.some(({ button }) => "first" in button.dataset) ? "[data-first]" : "content"); // "content" is the dialog itself
    root.append(dim, made.element);
    root.addEventListener("openchange", (event) => {
      if (event.target !== root) return;
      if (event.detail.value) requestAnimationFrame(() => kit.continuousCorners(root)); // it has no size until it opens
      else onAnswer(event.detail.returnValue || null);
    });
    const open = () => { root.open = true; requestAnimationFrame(() => kit.continuousCorners(root)); };
    return { element: root, open };
  }

  return { panel, create, properties };
});
