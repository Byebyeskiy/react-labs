const nextStatus = { new: 'brewing', brewing: 'ready', ready: 'served' }

export function createInitialState(initialOrders) {
  const orders = { byId: {}, ids: [] }
  const customers = { byId: {}, ids: [] }
  let lastNumber = 0

  for (const { customer, ...order } of initialOrders) {
    orders.byId[order.id] = { ...order, customerId: customer.id }
    orders.ids.push(order.id)
    if (!Object.hasOwn(customers.byId, customer.id)) {
      customers.byId[customer.id] = customer
      customers.ids.push(customer.id)
    }
    lastNumber = Math.max(lastNumber, order.number)
  }

  return { orders, customers, lastNumber }
}

function replaceOrder(state, order) {
  return {
    ...state,
    orders: {
      ...state.orders,
      byId: { ...state.orders.byId, [order.id]: order },
    },
  }
}

export function queueReducer(state, action) {
  const { orders, customers } = state

  switch (action.type) {
    case 'order_placed': {
      const { id, customer, items } = action.order
      if (Object.hasOwn(orders.byId, id)) return state
      const number = state.lastNumber + 1
      const order = {
        id,
        number,
        status: 'new',
        customerId: customer.id,
        items: items.map((item) => ({ ...item, done: false })),
      }
      return {
        lastNumber: number,
        orders: {
          byId: { ...orders.byId, [id]: order },
          ids: [...orders.ids, id],
        },
        customers: Object.hasOwn(customers.byId, customer.id)
          ? customers
          : {
              byId: { ...customers.byId, [customer.id]: customer },
              ids: [...customers.ids, customer.id],
            },
      }
    }
    case 'item_toggled': {
      const order = orders.byId[action.orderId]
      if (!order?.items.some((item) => item.id === action.itemId)) return state
      const items = order.items.map((item) =>
        item.id === action.itemId ? { ...item, done: !item.done } : item,
      )
      return replaceOrder(state, { ...order, items })
    }
    case 'order_advanced': {
      const order = orders.byId[action.orderId]
      const status = nextStatus[order?.status]
      return status ? replaceOrder(state, { ...order, status }) : state
    }
    case 'order_cancelled': {
      if (!Object.hasOwn(orders.byId, action.orderId)) return state
      const byId = { ...orders.byId }
      delete byId[action.orderId]
      const ids = orders.ids.filter((id) => id !== action.orderId)
      return { ...state, orders: { byId, ids } }
    }
    case 'customer_renamed': {
      const customer = customers.byId[action.customerId]
      if (!customer || customer.name === action.name) return state
      return {
        ...state,
        customers: {
          ...customers,
          byId: {
            ...customers.byId,
            [customer.id]: { ...customer, name: action.name },
          },
        },
      }
    }
    default:
      throw new Error(`Unknown action: ${action.type}`)
  }
}

export function selectOrder(state, id) {
  const order = state.orders.byId[id]
  if (order)
    return { ...order, customer: state.customers.byId[order.customerId] }
}

export function selectColumn(state, status) {
  return state.orders.ids
    .filter((id) => state.orders.byId[id].status === status)
    .map((id) => selectOrder(state, id))
}
