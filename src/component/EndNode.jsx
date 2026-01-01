import { useState, useEffect } from "react";
import { deleteNode, updateLabel } from "../utils/workflowHelpers";
import { Pencil, Trash2 } from "lucide-react";

export default function EndNode({ node, workflow, setWorkflow }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editLabel, setEditLabel] = useState(node.label);

  // Sync editLabel when node.label changes (undo / redo)
  useEffect(() => {
    if (!isEditing) {
      setEditLabel(node.label);
    }
  }, [node.label, isEditing]);

  const handleDelete = () => {
    setWorkflow((wf) => deleteNode(wf, node.id));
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

  return (
    <div className="bg-gray-200 border-2 border-gray-400 rounded-xl p-4 w-60 text-center shadow-md hover:shadow-lg transition-shadow">

      <p className="text-xs text-gray-500 mb-1">END</p>

      {/* LABEL */}
      {isEditing ? (
        <input
          type="text"
          value={editLabel}
          onChange={(e) => setEditLabel(e.target.value)}
          onBlur={handleSaveEdit}
          onKeyDown={handleKeyPress}
          className="w-full text-center font-semibold border-2 border-gray-400 rounded px-2 py-1 outline-none"
          autoFocus
        />
      ) : (
        <h3
          className="font-semibold cursor-pointer select-none"
          onClick={() => setIsEditing(true)}
          title="Click to edit"
        >
          {node.label}
        </h3>
      )}

      {/* EDIT / DELETE BUTTONS */}
      <div className="flex justify-center gap-2 mt-3">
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

        <button
          onClick={() => setIsEditing(true)}
          title="Edit"
          className="
            w-7 h-7 flex items-center justify-center
            border border-gray-300 rounded-full
            text-gray-500 bg-transparent
            hover:border-gray-500 hover:text-gray-700
            transition-all
          "
        >
          <Pencil size={14} />
        </button>
      </div>
    </div>
  );
}
