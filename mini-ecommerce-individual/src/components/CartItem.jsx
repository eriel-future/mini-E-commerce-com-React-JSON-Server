import { useCart } from '../context/CartContext'

export default function CartItem({ item }) {
  const { increaseQuantity, decreaseQuantity, removeFromCart } = useCart()
  const subtotal = item.preco * item.quantidade

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 className="text-lg font-semibold text-slate-900">{item.nome}</h2>
        <p className="text-slate-600">Preço unitário: R$ {Number(item.preco).toFixed(2)}</p>
        <p className="text-slate-800 font-semibold">Subtotal: R$ {subtotal.toFixed(2)}</p>
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={() => decreaseQuantity(item.id)}
          disabled={item.quantidade === 1}
          className="w-9 h-9 rounded-lg border border-slate-300 disabled:opacity-40 hover:bg-slate-100"
        >
          -
        </button>
        <span className="font-bold min-w-8 text-center">{item.quantidade}</span>
        <button
          onClick={() => increaseQuantity(item.id)}
          className="w-9 h-9 rounded-lg border border-slate-300 hover:bg-slate-100"
        >
          +
        </button>
        <button
          onClick={() => removeFromCart(item.id)}
          className="ml-2 text-red-700 border border-red-300 px-3 py-2 rounded-lg hover:bg-red-50"
        >
          Remover
        </button>
      </div>
    </div>
  )
}
