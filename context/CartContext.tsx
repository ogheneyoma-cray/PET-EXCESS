'use client'

import {
  createContext,
  useContext,
  useReducer,
  useEffect,
  useCallback,
  ReactNode,
} from 'react'
import { Product } from '@/data/products'

export interface CartItem {
  product: Product
  quantity: number
  size: string
  color: string
}

interface CartState {
  items: CartItem[]
}

type CartAction =
  | { type: 'ADD_ITEM'; payload: CartItem }
  | { type: 'REMOVE_ITEM'; payload: { productId: string; size: string; color: string } }
  | { type: 'UPDATE_QUANTITY'; payload: { productId: string; size: string; color: string; quantity: number } }
  | { type: 'CLEAR_CART' }
  | { type: 'HYDRATE'; payload: CartItem[] }

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'HYDRATE':
      return { items: action.payload }

    case 'ADD_ITEM': {
      const existing = state.items.findIndex(
        (i) =>
          i.product.id === action.payload.product.id &&
          i.size === action.payload.size &&
          i.color === action.payload.color
      )
      if (existing >= 0) {
        const updated = [...state.items]
        updated[existing] = {
          ...updated[existing],
          quantity: updated[existing].quantity + action.payload.quantity,
        }
        return { items: updated }
      }
      return { items: [...state.items, action.payload] }
    }

    case 'REMOVE_ITEM':
      return {
        items: state.items.filter(
          (i) =>
            !(
              i.product.id === action.payload.productId &&
              i.size === action.payload.size &&
              i.color === action.payload.color
            )
        ),
      }

    case 'UPDATE_QUANTITY': {
      if (action.payload.quantity <= 0) {
        return {
          items: state.items.filter(
            (i) =>
              !(
                i.product.id === action.payload.productId &&
                i.size === action.payload.size &&
                i.color === action.payload.color
              )
          ),
        }
      }
      return {
        items: state.items.map((i) =>
          i.product.id === action.payload.productId &&
          i.size === action.payload.size &&
          i.color === action.payload.color
            ? { ...i, quantity: action.payload.quantity }
            : i
        ),
      }
    }

    case 'CLEAR_CART':
      return { items: [] }

    default:
      return state
  }
}

interface CartContextType {
  items: CartItem[]
  addToCart: (product: Product, quantity: number, size: string, color: string) => void
  removeFromCart: (productId: string, size: string, color: string) => void
  updateQuantity: (productId: string, size: string, color: string, quantity: number) => void
  clearCart: () => void
  cartTotal: number
  cartTotalUSD: number
  cartCount: number
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, { items: [] })

  useEffect(() => {
    try {
      const stored = localStorage.getItem('pet-excess-cart')
      if (stored) {
        const parsed = JSON.parse(stored) as CartItem[]
        dispatch({ type: 'HYDRATE', payload: parsed })
      }
    } catch {
      // ignore malformed storage
    }
  }, [])

  useEffect(() => {
    try {
      localStorage.setItem('pet-excess-cart', JSON.stringify(state.items))
    } catch {
      // ignore storage errors
    }
  }, [state.items])

  const addToCart = useCallback(
    (product: Product, quantity: number, size: string, color: string) => {
      dispatch({ type: 'ADD_ITEM', payload: { product, quantity, size, color } })
    },
    []
  )

  const removeFromCart = useCallback((productId: string, size: string, color: string) => {
    dispatch({ type: 'REMOVE_ITEM', payload: { productId, size, color } })
  }, [])

  const updateQuantity = useCallback(
    (productId: string, size: string, color: string, quantity: number) => {
      dispatch({ type: 'UPDATE_QUANTITY', payload: { productId, size, color, quantity } })
    },
    []
  )

  const clearCart = useCallback(() => {
    dispatch({ type: 'CLEAR_CART' })
  }, [])

  const cartTotal = state.items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  )

  const cartTotalUSD = state.items.reduce(
    (sum, item) => sum + item.product.priceUSD * item.quantity,
    0
  )

  const cartCount = state.items.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <CartContext.Provider
      value={{
        items: state.items,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartTotal,
        cartTotalUSD,
        cartCount,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart(): CartContextType {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
