export const addNode = (workflow, parentId, type, branch = "default") => {
  const id = `node-${Date.now()}`;
  const newNode = { id, type, label: type, children: {} };

  const parent = workflow[parentId];

  if (!parent) {
    console.warn("Parent node not found:", parentId);
    return { ...workflow, [id]: newNode };
  }

  // Create a new workflow with the new node
  const updatedWorkflow = { ...workflow, [id]: newNode };

  // Update parent's children immutably
  if (parent.type === "BRANCH") {
    updatedWorkflow[parentId] = {
      ...parent,
      children: { ...parent.children, [branch]: id }
    };
  } else {
    updatedWorkflow[parentId] = {
      ...parent,
      children: { ...parent.children, default: id }
    };
  }

  return updatedWorkflow;
};

export const deleteNode = (workflow, nodeId) => {
  // Find the parent(s) and children of the node to be deleted
  const nodeToDelete = workflow[nodeId];
  if (!nodeToDelete) return workflow;

  const parents = [];
  const children = nodeToDelete.children || {};

  // Find all parents pointing to this node
  Object.keys(workflow).forEach((key) => {
    const node = workflow[key];
    if (node && node.children) {
      Object.entries(node.children).forEach(([branchKey, childId]) => {
        if (childId === nodeId) {
          parents.push({ id: key, branch: branchKey, node });
        }
      });
    }
  });

  // Create new workflow without the deleted node
  const updatedWorkflow = { ...workflow };
  delete updatedWorkflow[nodeId];

  // Reconnect parents to children
  parents.forEach(({ id: parentId, branch, node: parentNode }) => {
    // For Action nodes, reconnect to the first child (if exists)
    if (parentNode.type === "ACTION" || parentNode.type === "START") {
      const firstChildId = Object.values(children)[0];
      if (firstChildId && updatedWorkflow[firstChildId]) {
        updatedWorkflow[parentId] = {
          ...parentNode,
          children: { default: firstChildId }
        };
      } else {
        // No children, remove the connection
        updatedWorkflow[parentId] = {
          ...parentNode,
          children: {}
        };
      }
    } else if (parentNode.type === "BRANCH") {
      // For Branch nodes, reconnect the specific branch to its first child
      const firstChildId = Object.values(children)[0];
      const updatedChildren = { ...parentNode.children };
      if (firstChildId && updatedWorkflow[firstChildId]) {
        updatedChildren[branch] = firstChildId;
      } else {
        delete updatedChildren[branch];
      }
      updatedWorkflow[parentId] = {
        ...parentNode,
        children: updatedChildren
      };
    }
  });

  return updatedWorkflow;
};

export const updateLabel = (workflow, id, label) => {
  if (!workflow[id]) return workflow;
  return { ...workflow, [id]: { ...workflow[id], label } };
};
