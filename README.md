# Workflow Builder UI

A single-page React application for building visual workflows with an intuitive drag-and-drop-like interface.

## Features

### Core Requirements ✅

1. **Workflow Canvas**
   - Starts with a single root "Start" node
   - Vertical tree layout displaying workflow flow
   - Visual connection lines between nodes
   - Clear, readable node representation

2. **Node Types**
   - **Action**: Single step/task with one outgoing connection
   - **Branch**: Decision point (if/else logic) with multiple outgoing connections (True/False)
   - **End**: Final step with zero outgoing connections
   - **Start**: Initial root node (treated as Action type)

3. **Workflow Actions**
   - ✅ **Add New Node**: Add Action, Branch, or End nodes after any existing non-End node
   - ✅ **Delete Node**: Delete any node except the initial "Start" node (with automatic parent-child reconnection)
   - ✅ **Edit Node Properties**: Click on any node label to edit it inline

### Bonus Features ✅

- ✅ **Save/Load**: Save button logs the entire workflow data structure to console
- ✅ **Undo/Redo**: Full undo/redo functionality for all structural changes
- ✅ **Interactive Node Creation**: Context-sensitive menu appears when clicking "+ Add Step" button

## Technology Stack

- **React** 19.2.0 (functional components with Hooks)
- **JavaScript** (no TypeScript)
- **Tailwind CSS** (utility-first CSS framework - no component libraries)
- **Vite** (build tool and dev server)
- **No specialized workflow/diagramming libraries** (React Flow, GoJS, joint.js, etc.)

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd workflow_builder
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173` (or the URL shown in terminal)

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## Usage

### Adding Nodes

1. Click the **"+ Add Step"** button below any non-End node
2. Select the node type from the menu:
   - **Action**: Single sequential step
   - **Branch**: Decision point with True/False branches
   - **End**: Terminal node

### Editing Node Labels

1. Click on any node's label text
2. Type the new label
3. Press **Enter** to save or **Escape** to cancel
4. Alternatively, click the **"Edit"** button on the node

### Deleting Nodes

1. Click the **"Delete"** button on any node (Start node cannot be deleted)
2. The parent will automatically reconnect to the deleted node's children (if any)

### Undo/Redo

- Click **"↶ Undo"** to undo the last action
- Click **"↷ Redo"** to redo an undone action

### Saving Workflow

- Click the **"💾 Save"** button to log the current workflow data structure to the browser console
- Open Developer Tools (F12) to view the JSON structure

## Project Structure

```
workflow_builder/
├── src/
│   ├── component/          # React components
│   │   ├── ActionNode.jsx  # Action/Start node component
│   │   ├── BranchNode.jsx  # Branch node component
│   │   ├── EndNode.jsx     # End node component
│   │   ├── Node.jsx        # Node router component
│   │   ├── AddStepButton.jsx # Add node button with menu
│   │   └── Connector.jsx   # Visual connector between nodes
│   ├── data/
│   │   └── initialWorkflow.js # Initial workflow state
│   ├── hooks/
│   │   └── useUndoRedo.js  # Undo/redo functionality
│   ├── utils/
│   │   └── workflowHelpers.js # Workflow manipulation functions
│   ├── Workflow.jsx        # Main workflow component
│   ├── App.jsx             # App root component
│   └── main.jsx            # Entry point
├── public/                 # Static assets
├── package.json
└── README.md
```

## Data Structure

The workflow is represented as a flat object where each key is a node ID and the value is a node object:

```javascript
{
  "start": {
    id: "start",
    type: "START",
    label: "Start",
    children: {
      default: "node-123" // For Action/Start nodes
      // OR
      true: "node-456",   // For Branch nodes
      false: "node-789"
    }
  },
  "node-123": {
    id: "node-123",
    type: "ACTION",
    label: "Execute Code",
    children: {}
  },
  // ... more nodes
}
```

## Key Implementation Details

### Node Deletion with Reconnection

When a node is deleted:
- The node is removed from the workflow
- If the deleted node had children, the parent automatically reconnects to the first child
- For Branch nodes, each branch is reconnected independently

### Immutable State Updates

All state updates use immutable patterns to ensure proper React re-rendering and undo/redo functionality.

### Responsive Design

The UI uses Tailwind CSS for a clean, modern interface with:
- Hover effects and transitions
- Clear visual hierarchy
- Intuitive color coding (blue for Action, yellow for Branch, gray for End)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is created as a take-home assignment.
