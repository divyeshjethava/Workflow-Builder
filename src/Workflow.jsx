import { useState } from "react";
import { initialWorkflow } from "./data/initialWorkflow";
import { useUndoRedo } from "./hooks/useUndoRedo";
import Node from "./component/Node";
import { Undo2, Redo2, Save, ZoomIn, ZoomOut, RefreshCcw } from "lucide-react";

export default function Workflow() {
  const { state, setState, undo, redo } = useUndoRedo(initialWorkflow);

  // 🔍 ZOOM STATE
  const [zoom, setZoom] = useState(1);

  const zoomIn = () => setZoom((z) => Math.min(z + 0.1, 2));
  const zoomOut = () => setZoom((z) => Math.max(z - 0.1, 0.5));
  const resetZoom = () => setZoom(1);

  const handleSave = () => {
    console.log("Workflow Data Structure:");
    console.log(JSON.stringify(state, null, 2));
    alert("Workflow saved! Check the console for the data structure.");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* FIXED HEADER */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur border-b">
        <div className="flex justify-between items-center p-4 max-w-7xl mx-auto">
          <div className="flex items-center gap-3">
            {/* LOGO */}
            <img
              src="/log.jpg"
              alt="Workflow Builder Logo"
              className="
      w-10 h-10 object-contain
      border border-gray-300
      rounded-md
      p-1
      bg-white
    "
            />

            {/* TITLE */}
            <h1 className="text-2xl font-bold text-gray-800">
              Workflow Builder
            </h1>
          </div>

          <div className="flex gap-3 items-center">
            {/* ZOOM CONTROLS */}
            <div className="flex gap-2 items-center mr-4">
              <button
                onClick={zoomOut}
                className="border border-gray-300 rounded-md p-2 text-gray-600 hover:border-gray-600 hover:text-gray-800 transition"
              >
                <ZoomOut size={18} />
              </button>

              <span className="text-sm text-gray-600 w-12 text-center">
                {Math.round(zoom * 100)}%
              </span>

              <button
                onClick={zoomIn}
                className="border border-gray-300 rounded-md p-2 text-gray-600 hover:border-gray-600 hover:text-gray-800 transition"
              >
                <ZoomIn size={18} />
              </button>

              <button
                onClick={resetZoom}
                className="border border-gray-300 rounded-md p-2 text-gray-600 hover:border-gray-600 hover:text-gray-800 transition"
                title="Reset Zoom"
              >
                <RefreshCcw size={18} />
              </button>
            </div>

            {/* UNDO */}
            <button
              onClick={undo}
              disabled={!state || Object.keys(state).length === 0}
              className="
                flex items-center gap-2 px-4 py-2
                border border-gray-300 rounded-md
                text-gray-600 bg-transparent
                hover:border-gray-600 hover:text-gray-800
                transition-all
                disabled:opacity-40 disabled:cursor-not-allowed
              "
            >
              <Undo2 size={18} />
              Undo
            </button>

            {/* REDO */}
            <button
              onClick={redo}
              className="
                flex items-center gap-2 px-4 py-2
                border border-gray-300 rounded-md
                text-gray-600 bg-transparent
                hover:border-gray-600 hover:text-gray-800
                transition-all
              "
            >
              <Redo2 size={18} />
              Redo
            </button>

            {/* SAVE */}
            <button
              onClick={handleSave}
              className="
                flex items-center gap-2 px-4 py-2
                border border-blue-500 rounded-md
                text-blue-600 bg-transparent
                hover:border-blue-600 hover:text-blue-700
                transition-all
              "
            >
              <Save size={18} />
              Save
            </button>
          </div>
        </div>
      </header>

      {/* CONTENT */}
      <div className="pt-28 px-6">
        {/* SCROLLABLE CANVAS */}
        <div className="h-[calc(100vh-112px)] overflow-auto">
          <div className="flex justify-center pb-10 min-w-max">
            <div
              className="origin-top transition-transform duration-200 ease-out"
              style={{ transform: `scale(${zoom})` }}
            >
              {state["start"] ? (
                <Node
                  node={state["start"]}
                  workflow={state}
                  setWorkflow={setState}
                />
              ) : (
                <div className="text-gray-500">No workflow nodes found</div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
