import { createContext, use, useId, useState } from 'react'

const TabsContext = createContext(null)

function useTabs() {
  const tabs = use(TabsContext)
  if (tabs === null)
    throw new Error('Використовуйте цю частину всередині <Tabs>.')
  return tabs
}

export default function Tabs({ defaultValue, children }) {
  const id = useId()
  const [selected, setSelected] = useState(defaultValue)

  return (
    <TabsContext value={{ id, selected, setSelected }}>
      <div className="tabs">{children}</div>
    </TabsContext>
  )
}

function TabList({ children, ...props }) {
  function handleKeyDown(event) {
    const list = event.currentTarget
    if (event.target.closest('[role="tablist"]') !== list) return

    const tabs = Array.from(list.querySelectorAll('[role="tab"]')).filter(
      (tab) => tab.closest('[role="tablist"]') === list,
    )
    const current = tabs.indexOf(event.target.closest('[role="tab"]'))
    if (current < 0) return

    let next
    switch (event.key) {
      case 'ArrowRight':
        next = (current + 1) % tabs.length
        break
      case 'ArrowLeft':
        next = (current - 1 + tabs.length) % tabs.length
        break
      case 'Home':
        next = 0
        break
      case 'End':
        next = tabs.length - 1
        break
      default:
        return
    }

    event.preventDefault()
    tabs[next].focus()
    tabs[next].click()
  }

  return (
    <div
      {...props}
      className="tab-list"
      role="tablist"
      onKeyDown={handleKeyDown}
    >
      {children}
    </div>
  )
}

function Tab({ value, children }) {
  const { id, selected, setSelected } = useTabs()
  const active = selected === value

  return (
    <button
      type="button"
      role="tab"
      id={`${id}-tab-${value}`}
      aria-controls={`${id}-panel-${value}`}
      aria-selected={active}
      tabIndex={active ? 0 : -1}
      onClick={() => setSelected(value)}
    >
      {children}
    </button>
  )
}

function TabPanel({ value, children }) {
  const { id, selected } = useTabs()

  return (
    <div
      role="tabpanel"
      id={`${id}-panel-${value}`}
      aria-labelledby={`${id}-tab-${value}`}
      tabIndex={0}
      hidden={selected !== value}
    >
      {children}
    </div>
  )
}

Tabs.List = TabList
Tabs.Tab = Tab
Tabs.Panel = TabPanel
