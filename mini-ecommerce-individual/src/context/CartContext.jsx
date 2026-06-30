import { createContext, useContext, useMemo, useState } from 'react'

const CartContext = createContext()

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([])

  function addToCart(product) {
    setCartItems((currentItems) => {
      const itemExists = currentItems.find((item) => item.id === product.id)

      if (itemExists) {
        return currentItems.map((item) =>
          item.id === product.id
            ? { ...item, quantidade: item.quantidade + 1 }
            : item
        )
      }

      return [...currentItems, { ...product, quantidade: 1 }]
    })
  }

  function increaseQuantity(id) {
    setCartItems((currentItems) =>
      currentItems.map((item) =>
        item.id === id ? { ...item, quantidade: item.quantidade + 1 } : item
      )
    )
  }

  function decreaseQuantity(id) {
    setCartItems((currentItems) =>
      currentItems.map((item) =>
        item.id === id && item.quantidade > 1
          ? { ...item, quantidade: item.quantidade - 1 }
          : item
      )
    )
  }

  function removeFromCart(id) {
    setCartItems((currentItems) => currentItems.filter((item) => item.id !== id))
  }

  function clearCart() {
    setCartItems([])
  }

  const total = useMemo(() => {
    return cartItems.reduce((sum, item) => sum + item.preco * item.quantidade, 0)
  }, [cartItems])

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        increaseQuantity,
        decreaseQuantity,
        removeFromCart,
        clearCart,
        total,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)

  if (!context) {
    throw new Error('useCart deve ser usado dentro de CartProvider')
  }

  return context
}
