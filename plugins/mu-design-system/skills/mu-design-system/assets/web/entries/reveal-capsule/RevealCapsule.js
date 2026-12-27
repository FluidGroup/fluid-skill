// A capsule that shows an icon and an arrow, and opens its label between them on hover.
// Needs tokens.js and DesignPlayground.js (springs, continuous corners). Every position on screen is a function
// of one number, the width, so the shape, the label and the arrow cannot drift apart.
// Behaviour: UI SDK ships nothing like it, so it is a primitive of our own, defined with its definePrimitive.
(function (root, factory) {
  const node = typeof module === "object";
  const make = factory(node ? require("../../DesignPlayground.js") : root.DesignPlayground, node ? require("../../tokens.js") : root.Tokens, root.UISDK);
  if (typeof module === "object" && module.exports) module.exports = make;
  else root.RevealCapsule = make;
})(typeof self === "undefined" ? this : self, function (kit, Tokens, UISDK) {
  "use strict";

  // Points. `system` is this design system's version; `source` is the original as it was measured.
  const fade = { fadeEnd: 5.2, fadeMax: 20, fadeRate: 0.63 }; // the label's soft edge, by the arrow
  const looks = {
    system: {
      height: Tokens.height.compact[0], closed: 52,
      icon: 16, iconX: 12, iconY: 6, iconRadius: Tokens.corner.mark[0],
      labelX: 36, labelToArrow: 10, arrowInset: 14, ...fade, // the arrow is placed by its centre line
    },
    source: {
      height: 27, closed: 50, // the lit rim's outer edge; the dark hairline adds 0.5 around it
      icon: 16, iconX: 10.5, iconY: 5.5, iconRadius: 4,
      labelX: 36.5, labelToArrow: 10.3, arrowInset: 13.2, ...fade,
    },
  };
  const { motion } = Tokens; // the system's springs were fitted to the recording of this component

  const px = (value) => `${(Math.round(value * 1000) / 1000) || 0}px`;
  const openWidth = (labelWidth, size = looks.system) => Math.round(size.labelX + labelWidth + size.labelToArrow + size.arrowInset);

  /** Everything that is drawn at `width`, in points from the capsule's left edge. */
  function layout(width, labelWidth, size = looks.system) {
    const hidden = Math.max(0, openWidth(labelWidth, size) - width);
    const arrowX = width - size.arrowInset;
    return {
      arrowX,
      labelShown: Math.max(0, arrowX - size.fadeEnd - size.labelX),
      fade: Math.min(size.fadeMax, size.fadeRate * hidden),
    };
  }

  /** The hairline, the rim and the fill are insets of one curve, so the rim is even all the way round. */
  function outlines(width, size = looks.system) {
    const at = (inset) => kit.continuousPath(width, size.height, Infinity, { inset });
    return { hairline: at(-0.5), rim: at(0), fill: at(1), focus: at(-4.5) + at(-2.5) };
  }

  // MARK: What it does, without any looks

  /** Open while a mouse, the keyboard focus or a finger holds it. `delay` is the mouse's wait before it opens. */
  const primitive = UISDK?.definePrimitive({
    name: "reveal-capsule",
    options: { delay: "value", linger: "number", onOpenChange: "callback", onPressChange: "callback" },
    state: () => ({ open: false }),
    api: (context) => {
      const change = UISDK.createChange(context);
      const held = { mouse: false, focus: false, touch: false };
      let timer = null;
      const update = (reason, event) => change("open", held.mouse || held.focus || held.touch, { reason, event });
      const hold = (by, on, reason, event) => { clearTimeout(timer); held[by] = on; update(reason, event); };
      const later = (ms, ...rest) => { clearTimeout(timer); timer = setTimeout(() => hold(...rest), ms); };
      context.onDestroy(() => clearTimeout(timer));
      return { hold, later, options: () => context.options() };
    },
    slots: (slot) => ({
      root: slot({ attrs: (state) => UISDK.openAttrs(state.open) }),
      trigger: slot({
        attrs: () => ({ type: "button" }),
        on: {
          pointerenter: (event, { api }) => {
            if (event.pointerType === "touch") return;
            const wait = api.options().delay?.() ?? 0;
            if (wait) api.later(wait, "mouse", true, "trigger-hover", event); else api.hold("mouse", true, "trigger-hover", event);
          },
          pointerleave: (event, { api }) => {
            if (event.pointerType === "touch") return;
            api.options().onPressChange?.(false);
            api.hold("mouse", false, "trigger-hover", event);
          },
          pointerdown: (event, { api }) => {
            if (event.button > 0) return;
            api.options().onPressChange?.(true);
            api.hold(event.pointerType === "touch" ? "touch" : "mouse", true, "trigger-press", event);
          },
          pointerup: (event, { api }) => lift(event, api),
          pointercancel: (event, { api }) => lift(event, api),
          focus: (event, { api, el }) => api.hold("focus", el.matches(":focus-visible"), "trigger-focus", event),
          blur: (event, { api }) => api.hold("focus", false, "trigger-focus", event),
        },
      }),
    }),
  });
  function lift(event, api) {
    api.options().onPressChange?.(false);
    if (event.pointerType === "touch") api.later(api.options().linger, "touch", false, "trigger-press", event);
  }
  if (primitive) UISDK.createParts(primitive, {
    root: { tag: "mu-reveal-capsule", display: "block" },
    trigger: { tag: "mu-reveal-capsule-trigger", target: UISDK.wrappedButton, display: "contents" },
  });

  // MARK: How it looks and moves

  const properties = (() => {
    const { define, text, event, other, NEEDED } = typeof Properties === "undefined" ? require("../../properties.js") : Properties;
    return define("RevealCapsule", {
      label: text("The words that open"),
      icon: other("The inside of a 16 \u00d7 16 SVG", NEEDED, "What is always seen"),
      onPress: event("Runs when it is pressed"),
    }, { speed: () => 1, still: null, look: "system" });
  })();

  /**
   * `icon` is the inner markup of a 16 × 16 SVG. `speed()` slows time down for inspection.
   * `still` ("open" or "closed") draws one state with no interaction. `look` is "system" or "source".
   */
  function create(given) {
    const { label, icon, onPress, speed, still, look } = properties.read(given);
    const base = looks[look];
    let size = base, text = null;
    /** Everything is drawn, so the drawing is made larger with the reader's text. True when it changed. */
    function rescale() {
      const k = look === "system" ? (parseFloat(getComputedStyle(document.documentElement).fontSize) || 16) / 16 : 1;
      if (text === k) return false;
      text = k;
      size = Object.fromEntries(Object.entries(base).map(([name, value]) => [name, name === "fadeRate" ? value : value * k]));
      for (const [name, value] of [["--rc-height", size.height], ["--rc-icon-x", size.iconX], ["--rc-icon-y", size.iconY], ["--rc-icon", size.icon], ["--rc-label-x", size.labelX], ["--rc-arrow", 12 * k]]) element.style.setProperty(name, px(value));
      return true;
    }
    const element = document.createElement(still ? "div" : "mu-reveal-capsule");
    element.className = `reveal-capsule rc-${look}`;
    rescale();
    const middle = (base.height - 27) / 2;
    element.innerHTML = `
      <${still ? 'span class="rc-hit" aria-hidden="true"' : 'mu-reveal-capsule-trigger><button type="button" class="rc-hit"'}>
        <span class="rc-face">
          <svg class="rc-shape" aria-hidden="true"><path class="rc-focus" fill-rule="evenodd"/><path class="rc-hairline"/><path class="rc-rim"/><path class="rc-fill"/></svg>
          <svg class="rc-icon" viewBox="0 0 16 16" aria-hidden="true"><path class="rc-plate" d="${kit.continuousPath(base.icon, base.icon, base.iconRadius)}"/>${icon}</svg>
          <span class="rc-label"><span></span></span>
          <svg class="rc-arrow" viewBox="-6 ${-middle} 12 ${base.height}" aria-hidden="true"><path d="M0 9.4V17.5M-3 14.4L0 17.5L3 14.4"/></svg>
        </span>
      </${still ? "span" : "button></mu-reveal-capsule-trigger"}>`;
    const part = (name) => element.querySelector(`.rc-${name}`);
    const [hit, face, labelBox, arrow] = ["hit", "face", "label", "arrow"].map(part);
    const words = labelBox.firstElementChild;
    words.textContent = label;

    let labelWidth = 70 * text;
    const shape = new kit.SpringGroup({ width: still === "open" ? openWidth(labelWidth, size) : size.closed }, motion.open);
    const press = new kit.SpringGroup({ amount: 0 }, motion.press);
    let open = still === "open";

    function draw() {
      const width = shape.value.width;
      const at = layout(width, labelWidth, size);
      const paths = outlines(width, size);
      for (const name in paths) part(name).setAttribute("d", paths[name]);
      // While it is open the target reaches past the overshoot, so the edge never slips off the pointer.
      hit.style.width = px(open ? Math.max(width, openWidth(labelWidth, size) + 4) : width);
      face.style.width = px(width);
      face.style.transform = `translateX(-50%) scale(${(1 - 0.03 * press.value.amount).toFixed(4)})`;
      labelBox.style.width = px(at.labelShown);
      labelBox.style.setProperty("--fade", px(at.fade));
      arrow.style.transform = `translate(${px(at.arrowX - 6 * text)}, ${px(press.value.amount)})`;
    }

    const loop = kit.createLoop((dt) => {
      shape.step(dt);
      press.step(dt);
      const done = shape.settled() && press.settled(0.005);
      if (done) {
        shape.jump(shape.target); // rests on whole points, where the text is sharpest
        press.jump(press.target);
      }
      draw();
      return !done;
    }, { speed });

    const reduced = () => Boolean(globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches);

    function setOpen(next) {
      if (next === open) return;
      open = next;
      const target = open ? openWidth(labelWidth, size) : size.closed;
      if (reduced()) {
        shape.jump({ width: target });
        draw();
        return;
      }
      // Starts from the width and the speed it has now. The push shrinks with the distance left.
      const { push, use, ...spring } = open ? motion.open : motion.close;
      const velocity = shape.velocity.width + push * (target - shape.value.width);
      shape.to({ width: target }, spring, { width: velocity });
      loop.start();
    }

    function pressed(amount) {
      press.to({ amount });
      if (reduced()) press.jump({ amount });
      loop.start();
    }
    if (!still) {
      // Coming back while it is still closing needs no second wait.
      element.delay = () => (shape.settled() ? motion.openDelay : 0);
      element.setAttribute("linger", String(motion.touchLinger));
      element.addEventListener("openchange", (event) => setOpen(event.detail.value));
      element.addEventListener("presschange", (event) => pressed(event.detail.value ? 1 : 0));
      hit.addEventListener("click", onPress);
    }

    /** The label's width depends on the font that loaded, so it is read, not assumed. */
    function measure() {
      const measured = words.offsetWidth, changed = rescale();
      if (!measured || (measured === labelWidth && !changed)) return;
      labelWidth = measured;
      element.style.width = `${openWidth(labelWidth, size)}px`;
      if (open) shape.jump({ width: openWidth(labelWidth, size) });
      else if (changed) shape.jump({ width: size.closed });
      draw();
    }
    element.style.width = `${openWidth(labelWidth, size)}px`;
    draw();
    if (typeof ResizeObserver !== "undefined") new ResizeObserver(measure).observe(words);

    return { element, setOpen, get open() { return open; }, get width() { return shape.value.width; } };
  }

  return { create, layout, outlines, openWidth, looks, motion, properties };
});
