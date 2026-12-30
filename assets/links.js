/* links.js — the names in the printed codes, in wall order: LABELS[0] is chair 1.
   These are on paper (index.html#klismos). Add to them, never rename or reorder them.
   The label maker reads this list: tools/labels/labels.py */
export const LABELS = [
  "tutankhamun", "klismos", "curule", "renaissance", "ottoman", "chippendale", "robert-adam",
  "napoleon", "biedermeier", "standard", "morris", "argyle", "casa-calvet", "red-blue",
  "wassily", "bibendum", "barcelona", "wishbone", "eames", "first-chair", "naseem",
];
/* a chair's number from whatever a link carries: "klismos", "Klismos", "8", "chair-8", "klismos?x=1" */
export const chairIn = (s) => {
  const k = String(s).toLowerCase().replace(/[?&/].*$/, "").trim(), n = LABELS.indexOf(k) + 1;
  return n || +(/^(?:chair-?)?0?(\d{1,2})$/.exec(k)?.[1] || 0);
};
