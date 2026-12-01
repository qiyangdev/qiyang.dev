/**
 * Make rendered Markdown tables scrollable and keyboard focusable.
 * ResponsiveTable already provides its own scroll container in MDX.
 */
export const rehypeTableWrapper = () => tree => {
  const wrapTables = node => {
    if (!node.children) return;
    if (node.type === "mdxJsxFlowElement" && node.name === "ResponsiveTable") {
      return;
    }

    node.children = node.children.map(child => {
      if (child.type === "element" && child.tagName === "table") {
        return {
          type: "element",
          tagName: "div",
          properties: { className: ["table-wrapper"], tabIndex: 0 },
          children: [child],
        };
      }

      wrapTables(child);
      return child;
    });
  };

  wrapTables(tree);
};
