// The system's colour swatches. Needs tokens.js and DesignPlayground.js (continuous corners).
// The tintColor choices of this page are made here too.
// Behaviour: <ui-radio-group> and <ui-radio> of UI SDK, so the row is one stop for Tab and the arrow keys choose. The looks are ours.
(function (root, factory) {
  const make = factory();
  if (typeof module === "object" && module.exports) module.exports = make;
  else root.ColorSwatches = make;
})(typeof self === "undefined" ? this : self, function () {
  "use strict";

  const TICK = "M3.5 8.5L6.5 11.5L12.5 5", PLUS = "M8 3.5V12.5M3.5 8H12.5";
  const OWN = "Your colour";
  const make = (tag, className = "", ...children) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    node.append(...children);
    return node;
  };
  const well = () => {
    const face = make("i", "well");
    face.dataset.corner = "capsule";
    face.innerHTML = '<svg viewBox="0 0 16 16" aria-hidden="true"><path/></svg>';
    face.querySelector("path").setAttribute("d", TICK);
    return face;
  };

  const properties = (() => {
    const { define, flag, text, list, event, other } = typeof Properties === "undefined" ? require("../../properties.js") : Properties;
    return define("ColorSwatches", {
      custom: flag("Any other colour can be picked too", "look", true),
      value: { ...other("A colour", undefined, "The colour that is chosen", "state"), startsAs: "The first" },
      options: list("The colours to choose from, each a name, a light and a dark value", "[[name, light, dark], ...]"),
      label: text("Spoken for the row"),
      onChange: event("Gets the colour of a new choice"),
    }, { speed: () => 1, still: false });
  })();

  /**
   * A colour is [name, light, dark]. `options` are the ones to choose from, `value` the one chosen now;
   * one with another name is the reader's own. With `custom`, any colour can be picked.
   * Call `kit.continuousCorners` once it is on the page.
   */
  function create(given) {
    const { label, options, value = given.options[0], custom, onChange, speed, still } = properties.read(given);
    let now = value;
    const picks = options.map((option, i) => {
      const pick = make(still ? "span" : "ui-radio", "pick", well());
      pick.style.setProperty("--tint-color", `light-dark(${option[1]}, ${option[2]})`);
      if (still) return pick;
      pick.setAttribute("value", String(i));
      pick.setAttribute("aria-label", option[0]);
      pick.addEventListener("pointerdown", () => pick.style.setProperty("--press-time", `${0.2 / speed()}s`));
      return pick;
    });
    const name = make("p");
    const own = well();
    const field = make(still ? "span" : "label", "custom", own, make("span", "", "Choose your own"));
    const input = still ? null : make("input");
    if (input) {
      input.type = "color";
      input.addEventListener("input", () => { const option = [OWN, input.value, input.value]; setValue(option); onChange(option); });
      field.append(input);
      name.setAttribute("role", "status");
    }
    const row = make(still ? "div" : "ui-radio-group", "row", ...picks);
    if (!still) {
      row.setAttribute("aria-label", label);
      row.addEventListener("valuechange", ({ detail }) => { const option = options[detail.value]; if (option) { setValue(option); onChange(option); } });
    }
    const element = make("div", "swatches", row, name, field);
    if (still) element.setAttribute("aria-hidden", "true");
    else { element.setAttribute("role", "group"); element.setAttribute("aria-label", label); }

    function setValue(next) {
      now = next;
      const [title, light, dark] = now;
      const at = options.findIndex(([option]) => option === title);
      picks.forEach((pick, i) => { pick.classList.toggle("chosen", i === at); });
      if (!still) row.value = at < 0 ? null : String(at);
      name.replaceChildren(title, make("span", "", light === dark ? light : `${light} / ${dark}`));
      field.classList.toggle("chosen", at < 0);
      if (at < 0) field.style.setProperty("--tint-color", `light-dark(${light}, ${dark})`); else field.style.removeProperty("--tint-color");
      own.querySelector("path").setAttribute("d", at < 0 ? TICK : PLUS);
      if (input) input.value = light;
    }
    const setCustom = (shown) => { field.hidden = !shown; };
    setValue(now);
    setCustom(custom);
    return { element, setValue, setCustom };
  }

  return { create, properties };
});
