import { useReducer } from 'react'
import { loadOrders } from '../data/orders.js'
import { QueueContext, QueueDispatchContext } from './queueContext.js'
import { createInitialState, queueReducer } from './queueReducer.js'
import { createHistory, withUndo } from './withUndo.js'

const undoableQueue = withUndo(queueReducer)

export default function QueueProvider({ children }) {
  const [history, dispatch] = useReducer(undoableQueue, null, () =>
    createHistory(createInitialState(loadOrders())),
  )
  const value = {
    queue: history.present,
    canUndo: history.past.length > 0,
    canRedo: history.future.length > 0,
  }

  return (
    <QueueContext value={value}>
      <QueueDispatchContext value={dispatch}>{children}</QueueDispatchContext>
    </QueueContext>
  )
}
