// The system's filter chip. Needs tokens.js and DesignPlayground.js (continuous corners).
// The gallery's filters and the tags of an entry are made here too.
// Behaviour: <ui-toggle> of UI SDK around a native button, and <ui-button> for a tag. The looks are ours.
(function (root, factory) {
  const make = factory();
  if (typeof module === "object" && module.exports) module.exports = make;
  else root.FilterChip = make;
})(typeof self === "undefined" ? this : self, function () {
  "use strict";

  const sizes = ["regular", "large"];

  const properties = (() => {
    const { define, choice, flag, number, text, event, other } = typeof Properties === "undefined" ? require("../../properties.js") : Properties;
    return define("FilterChip", {
      size: choice(sizes, "large", "Height and side padding"),
      chosen: other("true, false, or null for a tag", false, "Whether it filters now", "state"),
      disabled: flag("Cannot be pressed"),
      label: text("The words"),
      count: number("How many there are, after the label"),
      onPress: event("Asks for a change. The chip changes when setChosen is called"),
    }, { speed: () => 1, still: null });
  })();

  /**
   * `chosen` is true or false for a chip that filters, and null for a tag that only leads somewhere.
   * The caller decides what a press does, and calls `setChosen`. `still` ("rest" or "pressed") draws
   * one state with no interaction. Call `kit.continuousCorners` once it is on the page.
   */
  function create(given) {
    const { label, count, size, chosen, disabled, onPress, speed, still } = properties.read(given);
    const element = document.createElement(still ? "span" : "button");
    element.dataset.corner = "capsule";
    const host = still ? element : document.createElement(chosen === null ? "ui-button" : "ui-toggle");
    if (host !== element) host.append(element);
    element.append(label);
    if (count !== null) {
      const number = document.createElement("small");
      number.textContent = String(count);
      element.append(number);
    }
    let now = { size, chosen };
    const draw = () => {
      element.className = `fchip ${now.size}${still === "pressed" ? " pressed" : ""}${still && now.chosen ? " chosen" : ""}`;
      if (!still && now.chosen !== null) host.pressed = now.chosen;
    };
    const setSize = (next) => { now.size = next; draw(); };
    const setChosen = (next) => { now.chosen = next; draw(); };
    const setDisabled = (next) => { host.toggleAttribute(still ? "data-disabled" : "disabled", next); };
    draw();
    setDisabled(disabled);
    if (still) element.setAttribute("aria-hidden", "true");
    else {
      element.type = "button";
      // A press only asks: the chip changes when the caller says so.
      if (chosen === null) host.addEventListener("action", onPress);
      else host.addEventListener("pressedchange", (event) => { onPress(event); if (now.chosen !== event.detail.value) event.preventDefault(); });
      element.addEventListener("pointerdown", () => element.style.setProperty("--press-time", `${0.2 / speed()}s`));
    }
    return { element: host, button: element, setSize, setChosen, setDisabled };
  }

  return { create, sizes, properties };
});
