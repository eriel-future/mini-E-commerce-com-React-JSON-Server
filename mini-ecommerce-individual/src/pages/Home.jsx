import { useEffect, useState } from 'react'
import ProductCard from '../components/ProductCard'
import { buscarProdutos, deletarProduto } from '../services/api'

export default function Home() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  async function loadProducts() {
    try {
      setLoading(true)
      setError('')
      const data = await buscarProdutos()
      setProducts(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadProducts()
  }, [])

  async function handleDelete(id) {
    const confirmDelete = window.confirm('Deseja realmente deletar este produto?')
    if (!confirmDelete) return

    try {
      await deletarProduto(id)
      setProducts((currentProducts) => currentProducts.filter((product) => product.id !== id))
    } catch (err) {
      alert(err.message)
    }
  }

  if (loading) {
    return <p className="text-center mt-10 text-slate-600">Carregando produtos...</p>
  }

  if (error) {
    return <p className="text-center mt-10 text-red-700">{error}</p>
  }

  return (
    <main className="max-w-6xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Produtos</h1>
        <p className="text-slate-600 mt-2">Lista de produtos consumidos do JSON Server.</p>
      </div>

      {products.length === 0 ? (
        <p className="text-slate-600">Nenhum produto cadastrado.</p>
      ) : (
        <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} onDelete={handleDelete} />
          ))}
        </section>
      )}
    </main>
  )
}
