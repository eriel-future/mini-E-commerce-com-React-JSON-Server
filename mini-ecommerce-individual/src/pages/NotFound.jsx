import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <main className="max-w-3xl mx-auto px-4 py-16 text-center">
      <div className="bg-white border border-slate-200 rounded-2xl p-10 shadow-sm">
        <h1 className="text-6xl font-bold text-blue-700">404</h1>
        <p className="text-xl font-semibold text-slate-900 mt-4">Página não encontrada</p>
        <p className="text-slate-600 mt-2">A rota acessada não existe na aplicação.</p>
        <Link to="/" className="inline-block mt-6 bg-blue-700 text-white px-5 py-3 rounded-lg hover:bg-blue-800">
          Voltar para Home
        </Link>
      </div>
    </main>
  )
}
