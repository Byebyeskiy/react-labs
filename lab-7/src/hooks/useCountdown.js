import { useEffect, useState } from 'react'

export function useCountdown(totalSeconds) {
  const [countdown, setCountdown] = useState({
    secondsLeft: totalSeconds,
    isRunning: false,
  })
  const { secondsLeft, isRunning } = countdown

  useEffect(() => {
    if (!isRunning) return

    const interval = setInterval(() => {
      setCountdown((previous) => {
        const remaining = Math.max(0, previous.secondsLeft - 1)
        return { secondsLeft: remaining, isRunning: remaining > 0 }
      })
    }, 1000)

    return () => clearInterval(interval)
  }, [isRunning])

  function start() {
    setCountdown((previous) => ({
      ...previous,
      isRunning: previous.secondsLeft > 0,
    }))
  }

  function pause() {
    setCountdown((previous) => ({ ...previous, isRunning: false }))
  }

  function reset() {
    setCountdown({ secondsLeft: totalSeconds, isRunning: false })
  }

  return { secondsLeft, isRunning, start, pause, reset }
}
