// Filter chips: a row of buttons that stay on, one at a time. Needs ActionButton.
// The gallery's filters are made here too. The chips themselves are buttons; this holds which one is on.
(function (root, factory) {
  const make = factory(root);
  if (typeof module === "object" && module.exports) module.exports = make;
  else root.FilterChips = make;
})(typeof self === "undefined" ? this : self, function (root) {
  "use strict";
  const { ActionButton } = root;

  const properties = (() => {
    const { define, choice, flag, text, list, event, other } = typeof Properties === "undefined" ? require("../../properties.js") : Properties;
    return define("FilterChips", {
      size: choice(["compact", "regular", "large"], "large", "Height and label"),
      disabled: flag("Cannot be pressed"),
      value: { ...other("One of the filters", undefined, "The filter that is on", "state"), startsAs: "The first" },
      options: list("The filters, each a label, a value and, if you like, how many it finds", "[[label, value, count], ...]"),
      label: text("Spoken for the whole row", ""),
      onChange: event("Gets the value of a new filter"),
    }, { speed: () => 1, still: null });
  })();

  /**
   * `options` is [[label, value, count], ...]; the count may be left out. A `value` that none of them has leaves
   * all of them off. `still` ("rest" or "pressed") draws one state with no interaction.
   */
  function create(given) {
    const { label, options, value = given.options[0][1], size, disabled, onChange, speed, still } = properties.read(given);
    const element = document.createElement("div");
    element.className = "fchips";
    let index = options.findIndex(([, own]) => own === value);
    const mark = (next) => { index = next; chips.forEach((chip, i) => chip.setChosen(i === index)); };
    const chips = options.map(([text, own, count = null], i) => ActionButton.create({
      label: text, count, size, disabled, speed, still, chosen: i === index,
      // The one that is on stays on: there is always a filter, and one of them is for everything.
      onPress: () => { if (i === index) return; mark(i); onChange(own); },
    }));
    element.append(...chips.map((chip) => chip.element));
    if (still) element.setAttribute("aria-hidden", "true");
    else {
      element.setAttribute("role", "group");
      if (label) element.setAttribute("aria-label", label);
    }
    return {
      element,
      select: (next) => mark(options.findIndex(([, own]) => own === next)),
      setDisabled: (next) => { for (const chip of chips) chip.setDisabled(next); },
      get value() { return options[index]?.[1]; },
    };
  }

  return { create, properties };
});
