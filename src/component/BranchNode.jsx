import { useState, useEffect } from "react";
import Connector from "./Connector";
import Node from "./Node";
import AddStepButton from "./AddStepButton";
import { deleteNode, updateLabel } from "../utils/workflowHelpers";
import { Pencil, Trash2 } from "lucide-react";

export default function BranchNode({ node, workflow, setWorkflow }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editLabel, setEditLabel] = useState(node.label);

  useEffect(() => {
    if (!isEditing) setEditLabel(node.label);
  }, [node.label, isEditing]);

  const trueChild = node.children?.true
    ? workflow[node.children.true]
    : null;

  const falseChild = node.children?.false
    ? workflow[node.children.false]
    : null;

  const handleSaveEdit = () => {
    setWorkflow((wf) => updateLabel(wf, node.id, editLabel));
    setIsEditing(false);
  };

  return (
    <div className="flex flex-col items-center">

      {/* BRANCH NODE */}
      <div className="relative bg-yellow-100 border-2 border-yellow-400 rounded-xl p-4 w-60 text-center shadow-md">

        <p className="text-xs text-gray-500 mb-1">BRANCH</p>

        {isEditing ? (
          <input
            value={editLabel}
            onChange={(e) => setEditLabel(e.target.value)}
            onBlur={handleSaveEdit}
            className="w-full text-center font-semibold border-2 border-yellow-400 rounded px-2 py-1 focus:outline-none"
            autoFocus
          />
        ) : (
          <h3
            onClick={() => setIsEditing(true)}
            className="font-semibold cursor-pointer select-none"
          >
            {node.label}
          </h3>
        )}

        {/* EDIT / DELETE BUTTONS */}
        <div className="flex justify-center gap-2 mt-3">
          <button
            onClick={() => setWorkflow((wf) => deleteNode(wf, node.id))}
            title="Delete"
            className="
              w-7 h-7 flex items-center justify-center
              border border-gray-300 rounded-full
              text-gray-500 bg-transparent
              hover:border-red-500 hover:text-red-600
              transition-all
            "
          >
            <Trash2 size={14} />
          </button>

          <button
            onClick={() => setIsEditing(true)}
            title="Edit"
            className="
              w-7 h-7 flex items-center justify-center
              border border-gray-300 rounded-full
              text-gray-500 bg-transparent
              hover:border-yellow-500 hover:text-yellow-600
              transition-all
            "
          >
            <Pencil size={14} />
          </button>
        </div>
      </div>

      {/* CONNECTOR */}
      {(trueChild || falseChild) && <Connector />}

      {/* TRUE / FALSE PATHS */}
      <div className="flex gap-16 mt-4">

        {/* TRUE PATH */}
        <div className="relative flex flex-col items-center">
          <span className="text-green-700 mb-2 font-medium">True</span>

          {trueChild ? (
            <Node
              node={trueChild}
              workflow={workflow}
              setWorkflow={setWorkflow}
            />
          ) : (
            <AddStepButton
              workflow={workflow}
              parentId={node.id}
              branch="true"
              setWorkflow={setWorkflow}
            />
          )}
        </div>

        {/* FALSE PATH */}
        <div className="relative flex flex-col items-center">
          <span className="text-red-700 mb-2 font-medium">False</span>

          {falseChild ? (
            <Node
              node={falseChild}
              workflow={workflow}
              setWorkflow={setWorkflow}
            />
          ) : (
            <AddStepButton
              workflow={workflow}
              parentId={node.id}
              branch="false"
              setWorkflow={setWorkflow}
            />
          )}
        </div>
      </div>
    </div>
  );
}
