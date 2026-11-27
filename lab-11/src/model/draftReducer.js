import { defaultMilk } from '../data/menu.js'

export const emptyDraft = Object.freeze({
  customerName: '',
  items: Object.freeze([]),
})

function updateItem(state, itemId, change) {
  return {
    ...state,
    items: state.items.map((item) =>
      item.id === itemId ? change(item) : item,
    ),
  }
}

export function draftReducer(state, action) {
  switch (action.type) {
    case 'customer_changed':
      return { ...state, customerName: action.name }
    case 'drink_added': {
      const { id, drink } = action
      const item = {
        id,
        drink,
        size: 'M',
        milk: defaultMilk(drink),
        syrups: [],
      }
      return { ...state, items: [...state.items, item] }
    }
    case 'size_chosen':
      return updateItem(state, action.itemId, (item) => ({
        ...item,
        size: action.size,
      }))
    case 'milk_chosen':
      return updateItem(state, action.itemId, (item) => ({
        ...item,
        milk: action.milk,
      }))
    case 'syrup_toggled':
      return updateItem(state, action.itemId, (item) => ({
        ...item,
        syrups: item.syrups.includes(action.syrup)
          ? item.syrups.filter((syrup) => syrup !== action.syrup)
          : [...item.syrups, action.syrup],
      }))
    case 'item_removed':
      return {
        ...state,
        items: state.items.filter((item) => item.id !== action.itemId),
      }
    case 'draft_cleared':
      return emptyDraft
    default:
      throw new Error(`Unknown action: ${action.type}`)
  }
}
