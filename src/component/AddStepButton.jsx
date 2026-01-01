import { useState, useEffect, useRef } from "react";
import { Plus } from "lucide-react";
import { addNode } from "../utils/workflowHelpers";

export default function AddStepButton({ workflow, parentId, branch = "default", setWorkflow }) {
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);

  const parent = parentId ? workflow[parentId] : null;
  if (!parent || parent.type === "END") return null;

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setOpen(false);
      }
    };

    if (open) {
      document.addEventListener("mousedown", handleClickOutside);
      return () => document.removeEventListener("mousedown", handleClickOutside);
    }
  }, [open]);

  const addNodes = (type) => {
    setWorkflow((wf) => addNode(wf, parentId, type, branch));
    setOpen(false);
  };

  return (
    <div className="relative" ref={menuRef}>
      <button
        onClick={(e) => {
          e.stopPropagation();
          setOpen(!open);
        }}
        className="w-7 h-7 flex items-center justify-center bg-green-600 hover:bg-green-700 text-white rounded-full text-sm font-medium shadow-md hover:shadow-lg transition-all"
        title="Add new node"
      >
        <Plus size={18} />
      </button>

      {open && (
        <div className="absolute z-50 top-full left-1/2 -translate-x-1/2 mt-2 w-40 bg-white border-2 border-gray-300 rounded-lg shadow-xl">
          <button 
            onClick={(e) => {
              e.stopPropagation();
              addNodes("ACTION");
            }} 
            className="block w-full px-4 py-2 text-left hover:bg-blue-50 border-b border-gray-200 first:rounded-t-lg transition-colors"
          >
            <span className="font-medium">Action</span>
            <span className="block text-xs text-gray-500">Single step task</span>
          </button>
          <button 
            onClick={(e) => {
              e.stopPropagation();
              addNodes("BRANCH");
            }} 
            className="block w-full px-4 py-2 text-left hover:bg-yellow-50 border-b border-gray-200 transition-colors"
          >
            <span className="font-medium">Branch</span>
            <span className="block text-xs text-gray-500">Decision point</span>
          </button>
          <button 
            onClick={(e) => {
              e.stopPropagation();
              addNodes("END");
            }} 
            className="block w-full px-4 py-2 text-left hover:bg-gray-50 last:rounded-b-lg transition-colors"
          >
            <span className="font-medium">End</span>
            <span className="block text-xs text-gray-500">Final step</span>
          </button>
        </div>
      )}
    </div>
  );
}
