import { useState, useEffect } from "react";
import AddStepButton from "./AddStepButton";
import Node from "./Node";
import Connector from "./Connector";
import { deleteNode, updateLabel } from "../utils/workflowHelpers";
import { Pencil, Trash2 } from "lucide-react";

export default function ActionNode({ node, workflow, setWorkflow }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editLabel, setEditLabel] = useState(node.label);

  useEffect(() => {
    if (!isEditing) {
      setEditLabel(node.label);
    }
  }, [node.label, isEditing]);

  const childrenNodes = Object.values(node.children || {})
    .map((id) => workflow[id])
    .filter(Boolean);

  const handleDelete = () => {
    if (node.id !== "start") {
      setWorkflow((wf) => deleteNode(wf, node.id));
    }
  };

  const handleSaveEdit = () => {
    setWorkflow((wf) => updateLabel(wf, node.id, editLabel));
    setIsEditing(false);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") handleSaveEdit();
    if (e.key === "Escape") {
      setEditLabel(node.label);
      setIsEditing(false);
    }
  };

  const hasChild = Object.keys(node.children || {}).length > 0;

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative bg-blue-100 border-2 border-blue-300 rounded-xl p-4 pb-10 w-60 text-center shadow-md">

        <p className="text-xs text-gray-500 mb-1">
          {node.id === "start" ? "START" : "ACTION"}
        </p>

        {isEditing ? (
          <input
            value={editLabel}
            onChange={(e) => setEditLabel(e.target.value)}
            onBlur={handleSaveEdit}
            onKeyDown={handleKeyPress}
            className="w-full text-center font-semibold border-2 border-blue-400 rounded px-2 py-1 focus:outline-none"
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

        {/* EDIT / DELETE BUTTONS (ALWAYS VISIBLE) */}
        <div className="flex justify-center gap-2 mt-3 transition">
          {node.id !== "start" && (
            <button
              onClick={handleDelete}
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
          )}

          <button
            onClick={() => setIsEditing(true)}
            title="Edit"
            className="
              w-7 h-7 flex items-center justify-center
              border border-gray-300 rounded-full
              text-gray-500 bg-transparent
              hover:border-blue-500 hover:text-blue-600
              transition-all
            "
          >
            <Pencil size={14} />
          </button>
        </div>

        {!hasChild && node.type !== "END" && (
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2">
            <AddStepButton
              workflow={workflow}
              parentId={node.id}
              setWorkflow={setWorkflow}
            />
          </div>
        )}
      </div>

      {childrenNodes.length > 0 && <Connector />}

      {childrenNodes.map((child) => (
        <Node
          key={child.id}
          node={child}
          workflow={workflow}
          setWorkflow={setWorkflow}
        />
      ))}
    </div>
  );
}
