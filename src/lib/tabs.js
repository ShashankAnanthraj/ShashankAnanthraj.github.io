/**
 * Props for an accessible tab list: one tab stop, arrow keys move between tabs.
 * `idBase` must be unique on the page.
 */
export function tabProps({ idBase, count, selected, onSelect }) {
  const move = (e, index) => {
    const target = {
      ArrowRight: (index + 1) % count,
      ArrowDown: (index + 1) % count,
      ArrowLeft: (index - 1 + count) % count,
      ArrowUp: (index - 1 + count) % count,
      Home: 0,
      End: count - 1,
    }[e.key];
    if (target === undefined) return;
    e.preventDefault();
    onSelect(target);
    document.getElementById(`${idBase}-tab-${target}`)?.focus();
  };

  return {
    tab: (index) => ({
      type: "button",
      role: "tab",
      id: `${idBase}-tab-${index}`,
      "aria-selected": selected === index,
      "aria-controls": `${idBase}-panel`,
      tabIndex: selected === index ? 0 : -1,
      onClick: () => onSelect(index),
      onKeyDown: (e) => move(e, index),
    }),
    panel: {
      role: "tabpanel",
      id: `${idBase}-panel`,
      "aria-labelledby": `${idBase}-tab-${selected}`,
      tabIndex: 0,
    },
  };
}
