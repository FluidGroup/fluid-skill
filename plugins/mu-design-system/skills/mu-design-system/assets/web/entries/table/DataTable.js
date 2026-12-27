// The table: a few columns of short text, told apart by lines and by how loud the words are.
// Needs tokens.js.
(function (root, factory) {
  const make = factory();
  if (typeof module === "object" && module.exports) module.exports = make;
  else root.DataTable = make;
})(typeof self === "undefined" ? this : self, function () {
  "use strict";

  const properties = (() => {
    const { define, list, other } = typeof Properties === "undefined" ? require("../../properties.js") : Properties;
    return define("DataTable", {
      quiet: other("Numbers of columns, from 0", [], "Columns that stay in the background", "look"),
      strong: { ...other("A function of a cell", () => false, "Picks out single cells", "look"), startsAs: "None" },
      heads: list("The words over the columns", "[word, ...]"),
      rows: list("The rows. The first cell of each names it. A cell is text, or an element such as a link", "[[cell, ...], ...]"),
    });
  })();

  /** The first cell of a row names it. `quiet` lists the columns, from 0, that stay in the background; `strong(cell)` picks out single cells. */
  function create(given) {
    const { heads, rows, quiet, strong } = properties.read(given);
    const element = document.createElement("table");
    element.className = "data-table";
    element.dataset.slot = "data-table";
    const row = (cells, tagOf, styled) => {
      const line = document.createElement("tr");
      cells.forEach((text, i) => {
        const cell = document.createElement(tagOf(i));
        cell.append(text ?? "");
        if (cell.tagName === "TH") cell.scope = styled ? "row" : "col";
        if (styled) cell.className = strong(text) ? "cell-strong" : quiet.includes(i) ? "cell-quiet" : "";
        line.append(cell);
      });
      return line;
    };
    const head = document.createElement("thead"), body = document.createElement("tbody");
    head.append(row(heads, () => "th", false));
    body.append(...rows.map((cells) => row(cells, (i) => (i ? "td" : "th"), true)));
    element.append(head, body);
    return { element };
  }

  return { create, properties };
});
