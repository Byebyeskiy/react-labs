import { createContext } from 'react'

export const QueueContext = createContext(null)
export const QueueDispatchContext = createContext(null)

export function useQueue() {
  throw new Error('Not implemented: useQueue')
}

export function useQueueDispatch() {
  throw new Error('Not implemented: useQueueDispatch')
}
