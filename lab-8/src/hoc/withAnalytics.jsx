import { track } from '../analytics.js'

export function withAnalytics(Component, event) {
  function TrackedComponent({ analyticsData, onClick, ...props }) {
    function handleClick(clickEvent) {
      track(event, analyticsData)
      onClick?.(clickEvent)
    }

    return <Component {...props} onClick={handleClick} />
  }

  TrackedComponent.displayName = `withAnalytics(${Component.displayName || Component.name || 'Component'})`
  return TrackedComponent
}
