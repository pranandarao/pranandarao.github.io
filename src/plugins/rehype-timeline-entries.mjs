// Turns src/content/timeline.md into one block per entry, so the timeline
// can lay each entry out with its date beside it.
//
// The Markdown is a flat list of elements; every `##` starts a new entry:
//
//   <h2>October 2025</h2><h3>Title</h3><p>…</p><h2>…
//
// becomes
//
//   <section class="tl-entry" data-year="2025" id="timeline-2025">
//     <span class="tl-entry__marker"></span>
//     <p class="tl-entry__date">October 2025</p>
//     <div class="tl-entry__body"><h3>Title</h3><p>…</p></div>
//   </section>
//
// The date becomes a label rather than a heading, so each entry's `###`
// title is what sits under the page's "Timeline" heading.
// Only applies to the timeline file; other Markdown is left alone.

const element = (tagName, className, children = [], properties = {}) => ({
  type: "element",
  tagName,
  properties: { className: [className], ...properties },
  children,
});

const textOf = (node) =>
  node.type === "text" ? node.value : (node.children ?? []).map(textOf).join("");

export default function rehypeTimelineEntries() {
  return (tree, file) => {
    const path = String(file.path ?? file.history?.[0] ?? "");
    if (!/content[\\/]timeline\.md$/.test(path)) return;

    const children = [];
    const seenYears = new Set();
    let body = null;

    for (const node of tree.children) {
      if (node.type === "element" && node.tagName === "h2") {
        body = element("div", "tl-entry__body");
        // The year (the last 4-digit number in the date) drives the year
        // index beside the timeline; the first entry of each year gets the
        // id the index links to.
        const year = textOf(node).match(/\d{4}(?!.*\d{4})/)?.[0];
        const props = year ? { dataYear: year } : {};
        if (year && !seenYears.has(year)) {
          seenYears.add(year);
          props.id = `timeline-${year}`;
        }
        children.push(
          element(
            "section",
            "tl-entry",
            [
              element("span", "tl-entry__marker", [], { ariaHidden: "true" }),
              element("p", "tl-entry__date", node.children),
              body,
            ],
            props
          )
        );
      } else if (body) {
        body.children.push(node);
      } else {
        children.push(node); // anything before the first entry
      }
    }

    tree.children = children;
  };
}
