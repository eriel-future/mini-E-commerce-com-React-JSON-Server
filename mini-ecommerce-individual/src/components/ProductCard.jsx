import { Link } from 'react-router-dom'

export default function ProductCard({ product, onDelete }) {
  return (
    <article className="bg-white rounded-2xl shadow-sm overflow-hidden border border-slate-200 flex flex-col">
      <img
        src={product.imagem}
        alt={product.nome}
        className="h-48 w-full object-cover"
      />

      <div className="p-4 flex flex-col flex-1">
        <h2 className="text-lg font-semibold text-slate-900">{product.nome}</h2>
        <p className="text-blue-700 font-bold mt-2">
          R$ {Number(product.preco).toFixed(2)}
        </p>

        <div className="mt-5 flex flex-col gap-2">
          <Link
            to={`/produto/${product.id}`}
            className="text-center bg-blue-700 text-white px-4 py-2 rounded-lg hover:bg-blue-800 transition"
          >
            Ver Detalhes
          </Link>

          <button
            onClick={() => onDelete(product.id)}
            className="border border-red-300 text-red-700 px-4 py-2 rounded-lg hover:bg-red-50 transition"
          >
            Deletar Produto
          </button>
        </div>
      </div>
    </article>
  )
}
