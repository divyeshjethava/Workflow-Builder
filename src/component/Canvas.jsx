import Node from "./Node"

export default function Canvas({ workflow, setWorkflow }) {
  return (
    <div className="flex justify-center p-10">
      <Node
        node={workflow.start}
        workflow={workflow}
        setWorkflow={setWorkflow}
      />
    </div>
  )
}
