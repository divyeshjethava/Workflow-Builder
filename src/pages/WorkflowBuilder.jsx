import { useState } from "react";
import Node from "../component/Node";

export default function WorkflowBuilder() {
  const [workflow, setWorkflow] = useState({
    "node-1": { id: "node-1", type: "START", label: "Start", children: {} },
  });

  return (
    <div className="p-6">
      <Node node={workflow["node-1"]} workflow={workflow} setWorkflow={setWorkflow} />
    </div>
  );
}
