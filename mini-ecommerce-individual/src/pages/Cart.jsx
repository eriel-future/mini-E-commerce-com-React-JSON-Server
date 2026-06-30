import { Link } from 'react-router-dom'
import CartItem from '../components/CartItem'
import { useCart } from '../context/CartContext'

export default function Cart() {
  const { cartItems, total, clearCart } = useCart()

  return (
    <main className="max-w-5xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-slate-900 mb-6">Carrinho</h1>

      {cartItems.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 text-center">
          <p className="text-slate-600 mb-4">Seu carrinho está vazio.</p>
          <Link to="/" className="text-blue-700 hover:underline">Ver produtos</Link>
        </div>
      ) : (
        <>
          <section className="flex flex-col gap-4">
            {cartItems.map((item) => (
              <CartItem key={item.id} item={item} />
            ))}
          </section>

          <section className="mt-6 bg-white border border-slate-200 rounded-2xl p-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-2xl font-bold text-slate-900">
              Total: R$ {total.toFixed(2)}
            </p>
            <button
              onClick={clearCart}
              className="border border-red-300 text-red-700 px-4 py-2 rounded-lg hover:bg-red-50"
            >
              Limpar Carrinho
            </button>
          </section>
        </>
      )}
    </main>
  )
}
