/**
 * Converts single newlines inside Markdown paragraphs into <br /> elements,
 * matching Notion/iPhone typing behaviour for emoji bullet lists without
 * affecting Markdown tables, code blocks, or frontmatter.
 */
export default function remarkSoftBreaks() {
  function transformNode(node) {
    if (!node || !Array.isArray(node.children)) return;
    if (node.type === 'paragraph') {
      const next = [];
      for (const child of node.children) {
        if (child.type === 'text' && child.value.includes('\n')) {
          const parts = child.value.split(/\r?\n/);
          parts.forEach((part, idx) => {
            if (part) next.push({ type: 'text', value: part });
            if (idx < parts.length - 1) next.push({ type: 'break' });
          });
        } else {
          transformNode(child);
          next.push(child);
        }
      }
      node.children = next;
      return;
    }
    for (const child of node.children) {
      transformNode(child);
    }
  }

  return (tree) => {
    transformNode(tree);
  };
}
