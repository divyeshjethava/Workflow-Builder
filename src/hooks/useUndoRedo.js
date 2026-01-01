import { useState } from "react"

export const useUndoRedo = (initialState) => {
  const [history, setHistory] = useState([initialState])
  const [index, setIndex] = useState(0)

  return {
    state: history[index] || initialState,
    setState: (newStateOrUpdater) => {
      const currentState = history[index]
      const newState = typeof newStateOrUpdater === 'function' 
        ? newStateOrUpdater(currentState)
        : newStateOrUpdater
      
      const updatedHistory = history.slice(0, index + 1)
      setHistory([...updatedHistory, newState])
      setIndex(index + 1)
    },
    undo: () => setIndex((prevIndex) => Math.max(0, prevIndex - 1)),
    redo: () => setIndex((prevIndex) => Math.min(history.length - 1, prevIndex + 1)),
  }
}
