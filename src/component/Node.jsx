import ActionNode from "./ActionNode";
import BranchNode from "./BranchNode";
import EndNode from "./EndNode";

export default function Node({ node, workflow, setWorkflow }) {
  if (!node) return null;

  switch (node.type) {
    case "ACTION":
      return <ActionNode node={node} workflow={workflow} setWorkflow={setWorkflow} />;
    case "BRANCH":
      return <BranchNode node={node} workflow={workflow} setWorkflow={setWorkflow} />;
    case "END":
      return <EndNode node={node} workflow={workflow} setWorkflow={setWorkflow} />;
    case "START":
      return <ActionNode node={node} workflow={workflow} setWorkflow={setWorkflow} />; // Treat start as ActionNode
    default:
      return null;
  }
}
