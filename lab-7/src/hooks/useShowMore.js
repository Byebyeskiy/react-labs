import { useState } from 'react'

export function useShowMore(items, step) {
  const [pageCount, setPageCount] = useState(1)
  const visibleItems = items.slice(0, pageCount * step)
  const hiddenCount = items.length - visibleItems.length

  function showMore() {
    const lastPage = Math.max(1, Math.ceil(items.length / step))
    setPageCount((current) => Math.min(current + 1, lastPage))
  }

  function collapse() {
    setPageCount(1)
  }

  return { visibleItems, hiddenCount, showMore, collapse }
}
