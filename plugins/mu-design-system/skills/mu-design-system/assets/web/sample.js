// A whole landing page made of the parts in entries/. The app on it, Loaf, does not exist: its words and
// screens are made up for this page. The parts' own entries use the same pieces.
(function () {
  "use strict";
  const kit = DesignPlayground;
  const el = (tag, className, ...children) => { const node = document.createElement(tag); if (className) node.className = className; if (/^lf-row/.test(className)) node.dataset.corner = "14"; node.append(...children.filter((child) => child != null && child !== false)); return node; };
  // Blue as Apple's Human Interface Guidelines list it, light and dark: what an iPhone app starts with.
  const TINT = "light-dark(#0088ff, #0091ff)";

  // MARK: The app's mark and screens, all drawn

  function mark(size = 28) {
    const node = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    node.setAttribute("viewBox", "0 0 28 28");
    node.setAttribute("width", size);
    node.setAttribute("height", size);
    node.setAttribute("aria-hidden", "true");
    node.classList.add("lf-mark");
    node.innerHTML = `<path d="${kit.continuousPath(28, 28, 6.4)}"/><path d="M5.5 18.5C5.5 12.5 9 9 14 9S22.5 12.5 22.5 18.5C22.5 19.6 21.8 20.2 20.8 20.2H7.2C6.2 20.2 5.5 19.6 5.5 18.5ZM10.2 11.6L11.6 14.8M14 11L15.4 14.2M17.8 11.6L19.2 14.8"/>`;
    return node;
  }

  const PLANS = {
    warm: [["10:00", "Mix", "10 min"], ["10:10", "First rise", "4 h"], ["14:10", "Shape", "15 min"], ["14:25", "Second rise", "2 h 45"], ["17:10", "Bake", "50 min"]],
    cold: [["7:15", "Mix", "10 min"], ["7:25", "First rise", "6 h"], ["13:25", "Shape", "15 min"], ["13:40", "Second rise", "3 h 30"], ["17:10", "Bake", "50 min"]],
  };
  const row = ([time, step, length], next) => el("div", `lf-row${next ? " lf-next" : ""}`, el("span", "lf-time", time), el("b", "", step), el("span", "lf-length", length));
  const screens = {
    today: () => el("div", "lf-screen lf-centre", el("p", "lf-over", "Sunday"), el("p", "lf-big", "Bread at 18:00"), el("div", "lf-loaf", mark(132)),
      el("div", "lf-list", row(PLANS.warm[2], true)), el("p", "lf-foot", "3 h 50 to go")),
    plan: (kind = "warm") => el("div", "lf-screen",
      el("p", "lf-over", kind === "warm" ? "Kitchen at 24\u00b0" : "Kitchen at 18\u00b0"), el("p", "lf-big", "Bread at 18:00"),
      el("div", "lf-list", ...PLANS[kind].map((step, i) => row(step, i === 2))),
      el("p", "lf-foot", "18:00  On the table")),
    timer: () => {
      const ring = el("div", "lf-ring");
      ring.innerHTML = '<svg viewBox="0 0 200 200"><circle cx="100" cy="100" r="92"/><circle class="lf-done" cx="100" cy="100" r="92" pathLength="100" stroke-dasharray="64 100" transform="rotate(-90 100 100)"/></svg>';
      ring.append(el("p", "lf-clock", "5:24"));
      return el("div", "lf-screen lf-centre", el("p", "lf-over", "Now"), el("p", "lf-big", "Shape the loaf"), ring, el("p", "lf-foot", "Tap anywhere when it is done"));
    },
    starter: () => {
      const chart = el("div", "lf-chart");
      chart.innerHTML = '<svg viewBox="0 0 228 150"><path class="lf-line" d="M0 149H228M0 40H228"/><path d="M0 138C44 134 62 116 86 82S132 30 154 34S204 70 228 92"/><circle cx="154" cy="34" r="5"/></svg>';
      return el("div", "lf-screen", el("p", "lf-over", "Starter"), el("p", "lf-big", "At its best now"), chart, el("p", "lf-foot", "Next meal at 21:00"));
    },
    scale: () => el("div", "lf-screen", el("p", "lf-over", "For one loaf"), el("p", "lf-big", "By weight"),
      el("div", "lf-list", ...[["Flour", "500 g"], ["Water", "350 g"], ["Starter", "100 g"], ["Salt", "10 g"]].map(([name, grams], i) => el("div", `lf-row${i === 1 ? " lf-next" : ""}`, el("b", "", name), el("span", "lf-length", grams))))),
    log: () => el("div", "lf-screen", el("p", "lf-over", "Loaves"), el("p", "lf-big", "Twelve so far"),
      el("div", "lf-list", ...[["Sunday", "Best crust yet"], ["Thursday", "Rose too long"], ["Last week", "First with rye"]].map(([day, note]) => el("div", "lf-row", mark(24), el("b", "", day), el("span", "lf-length", note))))),
  };
  const say = {
    today: "A phone with a loaf of bread, ready at 18:00, and the next step: shape it at 14:10",
    plan: "A phone with a baking plan: five steps from mixing to baking, counted back from bread at 18:00",
    cold: "The same plan in a cold kitchen: it starts at 7:15 instead of 10:00, because both rises take longer",
    starter: "A phone with a curve of a starter that has just reached its height",
    scale: "A phone with four amounts by weight, from 500 grams of flour to 10 grams of salt",
    log: "A phone with notes on three loaves",
    timer: "A phone with one step in large letters, Shape the loaf, and 5:24 left on a ring",
  };
  const phone = (name, kind) => PhoneFrame.create({ screen: screens[name](kind), label: say[kind === "cold" ? "cold" : name] ?? name }).element;

  // MARK: What the page says

  const words = {
    hero: { size: "hero", lead: "Bread, on your schedule.", rest: "Say when you want to eat. Loaf works out the rest." },
    plan: { eyebrow: "Plan", lead: "Start from the end.", rest: "Pick the hour it should be on the table, and every step falls into place.",
      points: [["Slept in?", "Move one step and the ones after it follow."], ["Cold kitchen?", "Say so, and both rises get the time they need."]] },
    figures: { eyebrow: "By the clock", size: "aside", lead: "Eight hours, mostly not yours.", rest: "Nearly all of it is waiting. Loaf only calls when it needs your hands." },
    timer: { eyebrow: "Bake", lead: "Made for floury hands.", rest: "One step at a time, large enough to read from across the kitchen.", points: [["Phone out of reach?", "The next step is on your Lock Screen too."]] },
    small: { lead: "The small things.", rest: "Learned from a lot of flat bread." },
    system: { eyebrow: "Made for iPhone", lead: "Nothing new to learn.", rest: "Built from the system\u2019s own parts, so it works the way your phone does." },
    questions: { lead: "Questions?", rest: "Answers." },
    closing: { lead: "Try Loaf.", rest: "Free on iPhone." },
  };
  const rows = [["Your hands", 25, "25 min"], ["Baking", 50, "50 min"], ["Rising", 405, "6 h 45"]];
  const features = () => [
    { picture: phone("starter"), title: "A starter that is fed on time", text: "It tells you when to feed it, and when it is ready to bake with." },
    { picture: phone("scale"), title: "Everything by weight", text: "Change the size of the loaf and every amount changes with it." },
    { picture: phone("log"), title: "A note for every loaf", text: "What went well, what did not, and what to try next Sunday." },
  ];
  const tiles = [
    { title: "Live Activities", icon: "M10 3.5A6.5 6.5 0 1 0 16.5 10M10 6V10L12.6 11.6" }, { title: "Widgets", icon: "M4 4H9V9H4ZM11 4H16V9H11ZM4 11H9V16H4ZM11 11H16V16H11Z" },
    { title: "Shortcuts", icon: "M10 3L17 7L10 11L3 7ZM3 11L10 15L17 11" }, { title: "iCloud sync", icon: "M6 15.5A3.5 3.5 0 0 1 5.6 8.6A4.6 4.6 0 0 1 14.4 8.4A3.6 3.6 0 0 1 14 15.5Z" },
    { title: "Larger text", icon: "M3 15L7 5L11 15M4.4 12H9.6M12.5 15L15 9L17.5 15M13.3 13H16.7" }, { title: "Dark Mode", icon: "M15.8 12.2A6.5 6.5 0 1 1 7.8 4.2A5.4 5.4 0 0 0 15.8 12.2Z" },
  ];
  const answers = [
    ["What does it cost?", "Nothing. There is one app, all of it is free, and there is no account to make."],
    ["Do I need a starter?", "No. Yeast works too: the plan is shorter, and the steps are the same."],
    ["What if I miss a step?", "The plan waits. Say when you are back, and the times after it move."],
    ["Does it work without a connection?", "Yes. Plans, notes and timers are on your phone."],
  ];
  const sentence = "Flour, water, salt and time. The first three are easy, and the last one is what we do for you.";
  const get = (place = "page") => ActionButton.create({ ...Semantics.button("primary", place), label: "Get Loaf" }).element;
  const footer = { name: "Loaf", line: "Made by people who eat a lot of toast.", groups: [["App", [["What\u2019s new", "#sample"], ["Privacy", "#sample"]]], ["Help", [["Support", "#sample"], ["Press", "#sample"]]]], legal: "A sample page. Loaf is not a real app, and nothing here can be downloaded." };

  // MARK: The page

  function page() {
    const go = (name) => (href, event) => { event.preventDefault(); root.querySelector(`[data-part="${name}"]`)?.scrollIntoView({ behavior: PageMotion.reduced() ? "auto" : "smooth", block: "start" }); };
    const part = (name, ...children) => { const node = el("div", "lp-part", ...children); node.dataset.part = name; return node; };
    const bar = SiteBar.create({ name: "Loaf", href: "#top", mark: mark(), links: [["Plan", "#plan"], ["Bake", "#bake"], ["Questions", "#questions"]], action: get("row"), follow: true,
      onSelect: (href, event) => go(href.slice(1))(href, event) });
    const back = ActionButton.create({ ...Semantics.button("secondary", "over"), href: "#pages", label: "Back to MuDesignSystem", icon: "M12.75 4.5L7.25 10L12.75 15.5" }).element;
    back.classList.add("lp-back");
    const root = el("div", "lp", bar.element,
      part("top", SplitSection.create({ statement: words.hero, actions: [get()], meta: "Free \u00b7 iPhone and Apple Watch \u00b7 No account", picture: phone("today"), panel: "picture" }).element),
      part("plan", SplitSection.create({ statement: words.plan, side: "start", views: [["Warm kitchen", phone("plan")], ["Cold kitchen", phone("plan", "cold")]] }).element),
      part("clock", SplitSection.create({ statement: words.figures, picture: BarFigures.create({ title: "One loaf, eight hours", rows, source: "The plan above, in a warm kitchen." }).element }).element),
      part("bake", SplitSection.create({ statement: words.timer, picture: phone("timer") }).element),
      part("details", Statement.create(words.small).element, FeatureGrid.create({ items: features() }).element),
      part("system", SplitSection.create({ statement: words.system, panel: "whole", picture: FeatureGrid.create({ kind: "tiles", items: tiles }).element }).element),
      part("questions", Questions.create({ statement: words.questions, items: answers }).element),
      part("end", ClosingSection.create({ sentence, statement: words.closing, mark: mark(96), actions: [get()] }).element),
      el("div", "lp-end", SiteFooter.create({ ...footer, mark: mark(), onSelect: (href, event) => event.preventDefault() }).element), back);
    root.style.setProperty("--tint-color", TINT);
    root.querySelector("h1").tabIndex = -1;
    return root;
  }

  window.Sample = { TINT, mark, screens, phone, words, rows, features, tiles, answers, sentence, footer, get, page };
})();
