import { createContext, use } from 'react'

export const QueueContext = createContext(null)
export const QueueDispatchContext = createContext(null)

export function useQueue() {
  const value = use(QueueContext)
  if (value === null)
    throw new Error('useQueue must be used within a QueueProvider')
  return value
}

export function useQueueDispatch() {
  const dispatch = use(QueueDispatchContext)
  if (dispatch === null) {
    throw new Error('useQueueDispatch must be used within a QueueProvider')
  }
  return dispatch
}
