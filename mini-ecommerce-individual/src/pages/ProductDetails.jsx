import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { buscarProdutoPorId } from '../services/api'
import { useCart } from '../context/CartContext'

export default function ProductDetails() {
  const { id } = useParams()
  const { addToCart } = useCart()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  useEffect(() => {
    async function loadProduct() {
      try {
        setLoading(true)
        setError('')
        const data = await buscarProdutoPorId(id)
        setProduct(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    loadProduct()
  }, [id])

  function handleAddToCart() {
    addToCart(product)
    setMessage('Produto adicionado ao carrinho!')
  }

  if (loading) {
    return <p className="text-center mt-10 text-slate-600">Carregando produto...</p>
  }

  if (error) {
    return <p className="text-center mt-10 text-red-700">{error}</p>
  }

  return (
    <main className="max-w-5xl mx-auto px-4 py-8">
      <Link to="/" className="text-blue-700 hover:underline">← Voltar para Home</Link>

      <section className="mt-6 bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden grid md:grid-cols-2">
        <img src={product.imagem} alt={product.nome} className="w-full h-80 object-cover" />

        <div className="p-6 flex flex-col gap-4">
          <h1 className="text-3xl font-bold text-slate-900">{product.nome}</h1>
          <p className="text-slate-700">{product.descricao}</p>
          <p className="text-2xl font-bold text-blue-700">R$ {Number(product.preco).toFixed(2)}</p>

          <button
            onClick={handleAddToCart}
            className="bg-blue-700 text-white px-5 py-3 rounded-lg hover:bg-blue-800 transition"
          >
            Adicionar ao Carrinho
          </button>

          {message && <p className="text-green-700 font-medium">{message}</p>}
        </div>
      </section>
    </main>
  )
}
