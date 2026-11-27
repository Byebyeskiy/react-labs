export function createHistory(present) {
  return { past: [], present, future: [] }
}

export function withUndo(reducer, limit = 20) {
  return function reduceHistory(history, action) {
    const { past, present, future } = history
    switch (action.type) {
      case 'undo': {
        if (!past.length) return history
        return {
          past: past.slice(0, -1),
          present: past.at(-1),
          future: [present, ...future],
        }
      }
      case 'redo': {
        if (!future.length) return history
        const [next, ...remaining] = future
        return { past: [...past, present], present: next, future: remaining }
      }
      default: {
        const next = reducer(present, action)
        if (Object.is(present, next)) return history
        const steps = [...past, present]
        return {
          past: steps.slice(Math.max(0, steps.length - limit)),
          present: next,
          future: [],
        }
      }
    }
  }
}
